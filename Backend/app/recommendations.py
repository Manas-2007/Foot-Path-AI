"""Recommendations limited to evidence produced by the U-Net damage segmentation."""
from __future__ import annotations


def generate_recommendations(damaged_region_pct: float, severity_info: dict, scores: dict, confidence: float | None) -> list[dict]:
    severity = severity_info.get("severity", "Not assessable")
    recommendations: list[dict] = []

    if damaged_region_pct >= 1.0:
        priority = "High priority" if severity == "High" else "Moderate priority"
        recommendations.append({
            "priority": priority,
            "detected_reason": (
                f"U-Net segmented {damaged_region_pct:.2f}% of the visible image as damaged surface."
            ),
            "confidence": confidence,
            "recommendation": (
                "Arrange an on-site inspection of the visibly damaged surface and assess whether "
                "localized repair or resurfacing is required."
            ),
        })
    else:
        recommendations.append({
            "priority": "Low priority",
            "detected_reason": (
                "No damage area at or above the project's 1.0% recommendation threshold "
                "was segmented in this image."
            ),
            "confidence": confidence,
            "recommendation": (
                "Continue routine visual monitoring. A low detected damage area does not establish "
                "that the footpath is free of other hazards."
            ),
        })

    recommendations.append({
        "priority": "Assessment limitation",
        "detected_reason": "Obstructions, footpath boundary, ramps, tactile paving, width and slope were not assessed.",
        "confidence": None,
        "recommendation": (
            "Check these accessibility factors separately during an on-site assessment; this "
            "single-image U-Net model does not measure or detect them."
        ),
    })
    return recommendations
