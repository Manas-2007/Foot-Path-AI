"""Inference preprocessing matching the trained U-Net pipeline."""
from __future__ import annotations

import cv2
import numpy as np
import torch

IMAGENET_MEAN = np.array([0.485, 0.456, 0.406], dtype=np.float32)
IMAGENET_STD = np.array([0.229, 0.224, 0.225], dtype=np.float32)


def prepare_unet_tensor(
    rgb_image: np.ndarray,
    input_size: int,
    device: torch.device,
) -> torch.Tensor:
    """Resize RGB input and apply the exact ImageNet normalization used in training."""
    if not isinstance(rgb_image, np.ndarray):
        raise TypeError("rgb_image must be a NumPy array.")
    if rgb_image.ndim != 3 or rgb_image.shape[2] != 3:
        raise ValueError("Expected an HxWx3 RGB image.")
    if rgb_image.dtype != np.uint8:
        rgb_image = np.clip(rgb_image, 0, 255).astype(np.uint8)

    resized = cv2.resize(
        rgb_image,
        (input_size, input_size),
        interpolation=cv2.INTER_LINEAR,
    ).astype(np.float32) / 255.0

    normalized = (resized - IMAGENET_MEAN) / IMAGENET_STD
    chw = np.ascontiguousarray(normalized.transpose(2, 0, 1))
    return torch.from_numpy(chw).unsqueeze(0).to(device)
