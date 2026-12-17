"""U-Net + ResNet34 checkpoint loader and image-level damage inference."""
from __future__ import annotations

import os
from pathlib import Path

import cv2
import numpy as np
import torch
import torch.nn as nn
import segmentation_models_pytorch as smp

from app.preprocessing import prepare_unet_tensor


class UNetDamageSegmenter:
    """Loads the trained one-channel U-Net/ResNet34 checkpoint and predicts damage masks."""

    def __init__(
        self,
        checkpoint_path: str | Path,
        input_size: int = 512,
        probability_threshold: float = 0.50,
        device: str = "auto",
    ) -> None:
        self.checkpoint_path = Path(checkpoint_path).resolve()
        if not self.checkpoint_path.is_file():
            raise FileNotFoundError(
                f"U-Net checkpoint not found: {self.checkpoint_path}"
            )

        if device == "auto":
            device = "cuda" if torch.cuda.is_available() else "cpu"
        if device.startswith("cuda") and not torch.cuda.is_available():
            raise RuntimeError(
                "FOOTPATHAI_DEVICE requests CUDA, but this PyTorch installation "
                "does not have CUDA available. Set FOOTPATHAI_DEVICE=cpu or install "
                "a CUDA-enabled PyTorch build."
            )

        self.device = torch.device(device)
        self.input_size = int(input_size)
        self.probability_threshold = float(probability_threshold)

        # Same architecture as src/unet_segmenter.py: SMP U-Net, ResNet34, RGB, one logit.
        self.model: nn.Module = smp.Unet(
            encoder_name="resnet34",
            encoder_weights=None,
            in_channels=3,
            classes=1,
        ).to(self.device)

        # Only load tensor/primitive checkpoint data; do not fall back to unsafe pickle loading.
        checkpoint = torch.load(
            str(self.checkpoint_path),
            map_location=self.device,
            weights_only=True,
        )

        if isinstance(checkpoint, dict) and "model_state_dict" in checkpoint:
            state_dict = checkpoint["model_state_dict"]
        elif isinstance(checkpoint, dict) and "state_dict" in checkpoint:
            state_dict = checkpoint["state_dict"]
        else:
            state_dict = checkpoint

        if not isinstance(state_dict, dict) or not state_dict:
            raise RuntimeError("Checkpoint does not contain a valid model state dictionary.")

        self.model.load_state_dict(state_dict, strict=True)
        self.model.eval()

    @torch.inference_mode()
    def predict_rgb(self, rgb_image: np.ndarray) -> dict:
        if not isinstance(rgb_image, np.ndarray) or rgb_image.ndim != 3:
            raise ValueError("Expected a decoded RGB image.")
        original_height, original_width = rgb_image.shape[:2]
        if original_height < 1 or original_width < 1:
            raise ValueError("Image has invalid dimensions.")

        tensor = prepare_unet_tensor(rgb_image, self.input_size, self.device)
        logits = self.model(tensor)
        probabilities_512 = torch.sigmoid(logits)[0, 0].detach().cpu().numpy()

        # Match the original project inference: resize probabilities back to source dimensions,
        # then threshold at 0.50.
        probabilities_original = cv2.resize(
            probabilities_512,
            (original_width, original_height),
            interpolation=cv2.INTER_LINEAR,
        )
        mask = (probabilities_original >= self.probability_threshold).astype(np.uint8)

        damaged_pixels = int(mask.sum())
        total_pixels = int(original_height * original_width)
        damaged_pct = round(100.0 * damaged_pixels / max(1, total_pixels), 3)
        mean_confidence = (
            round(float(probabilities_original[mask == 1].mean()), 4)
            if damaged_pixels > 0
            else round(float(1.0 - probabilities_original.mean()), 4)
        )

        return {
            "probability_map": probabilities_original,
            "mask": mask,
            "damaged_pixel_count": damaged_pixels,
            "total_pixels": total_pixels,
            "damaged_region_pct": damaged_pct,
            "mean_confidence": mean_confidence,
        }
