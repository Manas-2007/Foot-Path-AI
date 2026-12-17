
"""FootPathAI FastAPI API: in-memory image validation and model inference."""
from __future__ import annotations

import logging
import os
import warnings
from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen

import numpy as np
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, ImageOps, UnidentifiedImageError
from starlette.concurrency import run_in_threadpool

# ==========================================
# CONFIGURATION
# ==========================================
BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = BASE_DIR / "models"
CHECKPOINT_PATH = MODEL_DIR / "best_unet_resnet34.pt"
TEMP_CHECKPOINT_PATH = MODEL_DIR / "best_unet_resnet34.pt.download"

CHECKPOINT_URL = os.getenv(
    "FOOTPATHAI_CHECKPOINT_URL",
    "https://github.com/Manas-2007/Foot-Path-AI/releases/download/v1.0-demo/best_unet_resnet34.pt",
).strip()

MIN_CHECKPOINT_BYTES = 100 * 1024 * 1024
MAX_CHECKPOINT_BYTES = 500 * 1024 * 1024
DOWNLOAD_TIMEOUT_SECONDS = 90

MAX_UPLOAD_BYTES = 15 * 1024 * 1024
MAX_IMAGE_PIXELS = 40_000_000
MIN_IMAGE_DIMENSION = 100
ALLOWED_FORMATS = {"JPEG", "PNG"}

Image.MAX_IMAGE_PIXELS = MAX_IMAGE_PIXELS

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("footpathai")

app = FastAPI(
    title="FootPathAI API",
    description=(
        "Image-based footpath damage segmentation, prototype accessibility "
        "and visual safety assessment."
    ),
    version="1.2.0",
)

# ==========================================
# CORS
# ==========================================
default_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

configured_origins = os.getenv("FRONTEND_ORIGINS", "")

allowed_origins = default_origins + [
    origin.strip().rstrip("/")
    for origin in configured_origins.split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(set(allowed_origins)),
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


# ==========================================
# DOWNLOAD TRAINED CHECKPOINT
# ==========================================
def download_checkpoint() -> None:
    """
    Download the public GitHub Release checkpoint.

    The download is streamed to a temporary file to avoid
    loading the 280 MB checkpoint entirely into memory.
    """

    if not CHECKPOINT_URL:
        raise RuntimeError("FOOTPATHAI_CHECKPOINT_URL is empty.")

    MODEL_DIR.mkdir(parents=True, exist_ok=True)

    logger.info("Downloading U-Net checkpoint from GitHub Release...")

    request = Request(
        CHECKPOINT_URL,
        headers={
            "User-Agent": "FootPathAI/1.2",
            "Accept": "application/octet-stream",
        },
    )

    total_bytes = 0

    try:
        with urlopen(
            request,
            timeout=DOWNLOAD_TIMEOUT_SECONDS,
        ) as response:

            status = getattr(response, "status", 200)

            if status != 200:
                raise RuntimeError(
                    f"Checkpoint download returned HTTP {status}."
                )

            content_type = response.headers.get_content_type()

            if content_type == "text/html":
                raise RuntimeError(
                    "GitHub returned HTML instead of the checkpoint file. "
                    "Verify that the release asset is publicly accessible."
                )

            content_length = response.headers.get("Content-Length")

            if content_length:
                expected_bytes = int(content_length)

                if expected_bytes > MAX_CHECKPOINT_BYTES:
                    raise RuntimeError(
                        "Checkpoint exceeds the configured 500 MB download limit."
                    )

            with open(TEMP_CHECKPOINT_PATH, "wb") as output:

                while True:
                    chunk = response.read(1024 * 1024)

                    if not chunk:
                        break

                    total_bytes += len(chunk)

                    if total_bytes > MAX_CHECKPOINT_BYTES:
                        raise RuntimeError(
                            "Checkpoint download exceeded 500 MB."
                        )

                    output.write(chunk)

                output.flush()
                os.fsync(output.fileno())

        if total_bytes < MIN_CHECKPOINT_BYTES:
            raise RuntimeError(
                f"Downloaded file is too small: {total_bytes} bytes. "
                "The GitHub asset may be incomplete or invalid."
            )

        # Replace destination only after a complete download.
        os.replace(TEMP_CHECKPOINT_PATH, CHECKPOINT_PATH)

        logger.info(
            "Checkpoint downloaded successfully: %.2f MB",
            total_bytes / (1024 * 1024),
        )

    except Exception:
        if TEMP_CHECKPOINT_PATH.exists():
            TEMP_CHECKPOINT_PATH.unlink(missing_ok=True)

        raise


# ==========================================
# STARTUP: DOWNLOAD AND LOAD TRAINED CHECKPOINT
# ==========================================
@app.on_event("startup")
async def startup_event() -> None:
    MODEL_DIR.mkdir(parents=True, exist_ok=True)

    app.state.inference_service = None
    app.state.inference_error = None

    try:
        # Download checkpoint if missing or incomplete.
        checkpoint_valid = (
            CHECKPOINT_PATH.is_file()
            and CHECKPOINT_PATH.stat().st_size >= MIN_CHECKPOINT_BYTES
        )

        if not checkpoint_valid:
            logger.info(
                "Checkpoint missing or incomplete. "
                "Downloading from GitHub Release..."
            )

            await run_in_threadpool(download_checkpoint)

        # Load the original trained architecture.
        from app.inference import InferenceService

        app.state.inference_service = InferenceService(
            checkpoint_path=CHECKPOINT_PATH,
            input_size=512,
            probability_threshold=0.50,
            device=os.getenv(
                "FOOTPATHAI_DEVICE",
                "auto",
            ).strip().lower(),
        )

        logger.info(
            "FootPathAI model loaded successfully on %s.",
            app.state.inference_service.device,
        )

    except Exception as error:
        app.state.inference_error = f"{type(error).__name__}: {error}"

        logger.exception(
            "FootPathAI startup failed: checkpoint download or model loading."
        )


# ==========================================
# IMAGE VALIDATION
# ==========================================
async def validate_uploaded_image(file: UploadFile) -> tuple[bytes, dict]:

    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="No image filename provided.",
        )

    extension = Path(file.filename).suffix.lower()

    if extension not in {".jpg", ".jpeg", ".png"}:
        raise HTTPException(
            status_code=415,
            detail="Only JPG, JPEG and PNG images are supported.",
        )

    try:
        image_bytes = await file.read(MAX_UPLOAD_BYTES + 1)

        if not image_bytes:
            raise HTTPException(
                status_code=400,
                detail="The uploaded image is empty.",
            )

        if len(image_bytes) > MAX_UPLOAD_BYTES:
            raise HTTPException(
                status_code=413,
                detail="Image size exceeds the 15 MB limit.",
            )

        with warnings.catch_warnings():
            warnings.simplefilter(
                "error",
                Image.DecompressionBombWarning,
            )

            with Image.open(BytesIO(image_bytes)) as source:
                source.verify()

            with Image.open(BytesIO(image_bytes)) as source:

                image_format = source.format

                if image_format not in ALLOWED_FORMATS:
                    raise HTTPException(
                        status_code=415,
                        detail="Unsupported image format.",
                    )

                oriented = ImageOps.exif_transpose(source)

                width, height = oriented.size

                if (
                    width < MIN_IMAGE_DIMENSION
                    or height < MIN_IMAGE_DIMENSION
                ):
                    raise HTTPException(
                        status_code=400,
                        detail=(
                            "Image dimensions must be at least "
                            "100 x 100 pixels."
                        ),
                    )

                if width * height > MAX_IMAGE_PIXELS:
                    raise HTTPException(
                        status_code=413,
                        detail="Image resolution exceeds the allowed limit.",
                    )

                metadata = {
                    "filename": Path(file.filename).name,
                    "format": image_format,
                    "width": width,
                    "height": height,
                    "color_mode": "RGB",
                    "size_bytes": len(image_bytes),
                }

        return image_bytes, metadata

    except HTTPException:
        raise

    except (
        UnidentifiedImageError,
        Image.DecompressionBombError,
        Image.DecompressionBombWarning,
        OSError,
        ValueError,
    ) as error:

        logger.warning("Image validation failed: %s", error)

        raise HTTPException(
            status_code=400,
            detail="Invalid or unreadable image. Upload a valid JPG or PNG.",
        ) from error

    finally:
        await file.close()


def decode_rgb_image(image_bytes: bytes) -> np.ndarray:

    with Image.open(BytesIO(image_bytes)) as source:
        rgb = ImageOps.exif_transpose(source).convert("RGB")

        return np.asarray(rgb, dtype=np.uint8)


# ==========================================
# ROOT AND HEALTH
# ==========================================
@app.get("/")
async def root() -> dict:

    return {
        "project": "FootPathAI",
        "message": "Backend service is running.",
        "documentation": "/docs",
    }


@app.get("/api/health")
async def health_check() -> dict:

    service = app.state.inference_service

    candidates = []

    if MODEL_DIR.exists():
        candidates = [
            str(path.relative_to(MODEL_DIR))
            for path in MODEL_DIR.rglob("*")
            if path.is_file()
            and path.suffix.lower() in {".pth", ".pt", ".ckpt"}
        ]

    return {
        "status": "online",
        "service": "FootPathAI API",
        "version": app.version,
        "database": "not_configured",
        "model": {
            "status": "ready" if service is not None else "unavailable",
            "inference_ready": service is not None,
            "checkpoint_candidates": candidates,
            "checkpoint_expected": "models/best_unet_resnet34.pt",
            "device": service.device if service is not None else None,
            "error": app.state.inference_error,
        },
    }


# ==========================================
# IMAGE VALIDATION ENDPOINT
# ==========================================
@app.post("/api/validate-image")
async def validate_image(file: UploadFile = File(...)) -> dict:

    _, metadata = await validate_uploaded_image(file)

    return {
        "success": True,
        "message": "Image validation successful.",
        "image": metadata,
    }


# ==========================================
# REAL U-NET ANALYSIS ENDPOINT
# ==========================================
@app.post("/api/analyze")
async def analyze_image(file: UploadFile = File(...)) -> dict:

    service = app.state.inference_service

    if service is None:
        raise HTTPException(
            status_code=503,
            detail=(
                "AI inference is unavailable. Check /api/health for the "
                "model loading error and verify the checkpoint and dependencies."
            ),
        )

    image_bytes, metadata = await validate_uploaded_image(file)

    try:
        rgb_image = decode_rgb_image(image_bytes)

        result = await run_in_threadpool(
            service.analyze,
            rgb_image,
            metadata,
        )

        return result

    except HTTPException:
        raise

    except Exception as error:

        logger.exception("FootPathAI analysis failed.")

        raise HTTPException(
            status_code=500,
            detail=(
                "Analysis failed. Check the backend logs "
                "for the technical error."
            ),
        ) from error
