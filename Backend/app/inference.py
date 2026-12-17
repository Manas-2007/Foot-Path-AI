"""Stateless analysis pipeline combining the verified U-Net with project scoring."""
from __future__ import annotations

import base64
from pathlib import Path
import numpy as np

from app.model import UNetDamageSegmenter
from app.scoring import (
    DISCLAIMER,
    compute_accessibility_and_safety_scores,
    estimate_provisional_severity,
)
from app.recommendations import generate_recommendations
from app.visualization import create_segmentation_visuals
from app.report_generator import generate_pdf_report


TRAINING_METRICS = {
    "test_samples": 86,
    "damage_iou": 0.5876,
    "damage_dice": 0.7402,
    "damage_precision": 0.7552,
    "damage_recall": 0.7258,
    "mean_iou_2class": 0.7477,
    "pixel_accuracy_caveat_bg_dominant": 0.9185,
}


class InferenceService:
    def __init__(
        self,
        checkpoint_path: str | Path,
        input_size: int = 512,
        probability_threshold: float = 0.50,
        device: str = "auto",
    ) -> None:
        self.segmenter = UNetDamageSegmenter(
            checkpoint_path=checkpoint_path,
            input_size=input_size,
            probability_threshold=probability_threshold,
            device=device,
        )
        self.checkpoint_path = str(Path(checkpoint_path).resolve())
        self.device = str(self.segmenter.device)
        self.input_size = input_size
        self.probability_threshold = probability_threshold

    def analyze(self, rgb_image: np.ndarray, image_metadata: dict) -> dict:
        prediction = self.segmenter.predict_rgb(rgb_image)
        damaged_pct = prediction["damaged_region_pct"]
        confidence = prediction["mean_confidence"]

        severity = estimate_provisional_severity(damaged_pct, confidence)
        scores = compute_accessibility_and_safety_scores(
            damaged_region_pct=damaged_pct,
            severity_info=severity,
            unet_confidence=confidence,
        )
        recommendations = generate_recommendations(
            damaged_region_pct=damaged_pct,
            severity_info=severity,
            scores=scores,
            confidence=confidence,
        )
        visuals = create_segmentation_visuals(rgb_image, prediction["mask"])
        pdf_bytes = generate_pdf_report(
            filename=image_metadata.get("filename", "uploaded-image"),
            image_metadata=image_metadata,
            damaged_region_pct=damaged_pct,
            severity=severity,
            scores=scores,
            recommendations=recommendations,
            overlay_png_bytes=visuals["overlay_png_bytes"],
        )

        return {
            "success": True,
            "message": "Footpath image analysis completed.",
            "image": image_metadata,
            "model": {
                "name": "U-Net + ResNet34",
                "checkpoint": Path(self.checkpoint_path).name,
                "device": self.device,
                "input_size": self.input_size,
                "probability_threshold": self.probability_threshold,
                "training_test_metrics": TRAINING_METRICS,
            },
            "segmentation": {
                "class": "Damaged surface",
                "damaged_pixel_count": prediction["damaged_pixel_count"],
                "total_pixels": prediction["total_pixels"],
                "damaged_region_pct": damaged_pct,
                "mean_confidence": confidence,
                "mask_data_url": visuals["mask_data_url"],
                "overlay_data_url": visuals["overlay_data_url"],
                "preview_width": visuals["preview_width"],
                "preview_height": visuals["preview_height"],
            },
            "features": {
                "damaged_region_pct": damaged_pct,
                "obstructions": "Not assessable (YOLO26n is excluded).",
                "footpath_boundary": "Not assessable",
                "walkable_region_pct": None,
                "ramp_status": "Not assessable",
                "tactile_paving_status": "Not assessable",
                "physical_width": "Not assessable from a single RGB image",
                "slope": "Not assessable from a single RGB image",
            },
            "severity": severity,
            "scores": scores,
            "recommendations": recommendations,
            "disclaimer": DISCLAIMER,
            "report": {
                "filename": f"{Path(image_metadata.get('filename', 'footpath')).stem}_footpathai_report.pdf",
                "media_type": "application/pdf",
                "data_base64": base64.b64encode(pdf_bytes).decode("ascii"),
            },
        }
