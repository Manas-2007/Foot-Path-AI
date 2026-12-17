"""Create compact in-memory segmentation visualizations."""
from __future__ import annotations

import base64
import cv2
import numpy as np


def create_segmentation_visuals(
    rgb_image: np.ndarray,
    mask: np.ndarray,
    max_side: int = 1400,
) -> dict:
    """Return PNG data URLs for a binary mask and red overlay, without saving files."""
    height, width = mask.shape[:2]
    scale = min(1.0, float(max_side) / max(height, width))

    if scale < 1.0:
        output_size = (max(1, int(round(width * scale))), max(1, int(round(height * scale))))
        rgb_small = cv2.resize(rgb_image, output_size, interpolation=cv2.INTER_AREA)
        mask_small = cv2.resize(mask, output_size, interpolation=cv2.INTER_NEAREST)
    else:
        rgb_small = rgb_image.copy()
        mask_small = mask.copy()

    mask_png = (mask_small.astype(np.uint8) * 255)
    overlay = rgb_small.astype(np.float32).copy()
    selected = mask_small.astype(bool)
    red = np.array([255.0, 35.0, 35.0], dtype=np.float32)
    overlay[selected] = 0.55 * overlay[selected] + 0.45 * red
    overlay = np.clip(overlay, 0, 255).astype(np.uint8)

    ok_mask, encoded_mask = cv2.imencode(".png", mask_png)
    ok_overlay, encoded_overlay = cv2.imencode(".png", cv2.cvtColor(overlay, cv2.COLOR_RGB2BGR))
    if not ok_mask or not ok_overlay:
        raise RuntimeError("Could not encode segmentation preview images.")

    mask_bytes = encoded_mask.tobytes()
    overlay_bytes = encoded_overlay.tobytes()

    return {
        "mask_data_url": "data:image/png;base64," + base64.b64encode(mask_bytes).decode("ascii"),
        "overlay_data_url": "data:image/png;base64," + base64.b64encode(overlay_bytes).decode("ascii"),
        "mask_png_bytes": mask_bytes,
        "overlay_png_bytes": overlay_bytes,
        "preview_width": int(mask_small.shape[1]),
        "preview_height": int(mask_small.shape[0]),
    }
