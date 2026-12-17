"""Project scoring logic, retaining the supplied configurable prototype weights."""
from __future__ import annotations

ACCESSIBILITY_WEIGHTS = {
    "obstruction": 60.0,
    "damage": 25.0,
    "severity": 15.0,
}
VISUAL_SAFETY_WEIGHTS = {
    "damage": 40.0,
    "severity": 35.0,
    "obstruction": 25.0,
}

DISCLAIMER = (
    "Image-based visual prototype only. Scores are not accident probabilities, "
    "engineering measurements, or legal accessibility certification."
)


def estimate_provisional_severity(damaged_region_pct: float | None, confidence: float | None) -> dict:
    """Use the supplied project's provisional damage-extent thresholds; never imply trained RF."""
    if damaged_region_pct is None:
        return {
            "severity": "Not assessable",
            "source": "Unavailable (no U-Net damage mask)",
            "is_provisional": True,
            "confidence": None,
        }

    if damaged_region_pct >= 12.0:
        label = "High"
    elif damaged_region_pct >= 3.0:
        label = "Medium"
    else:
        label = "Low"

    return {
        "severity": label,
        "source": (
            "Provisional rule-based damage-extent indicator from the supplied project "
            "(not a trained severity classifier and not calibrated physical crack width)."
        ),
        "is_provisional": True,
        "confidence": confidence,
    }


def _score_from_factors(base_weights: dict, factor_penalties: dict) -> dict:
    """Compute 100 - weighted penalties; unavailable factors are excluded and weights rescaled."""
    available = {
        key: value
        for key, value in factor_penalties.items()
        if value is not None and key in base_weights
    }
    missing = [key for key in base_weights if key not in available]
    total_base = sum(base_weights.values())

    if not available:
        return {
            "score": None,
            "status": "Not assessable (no valid model factors available)",
            "coverage_pct": 0.0,
            "breakdown": [],
            "warnings": ["All scoring factors unavailable; score withheld."],
        }

    available_weight_sum = sum(base_weights[key] for key in available)
    breakdown = []
    total_lost = 0.0

    for factor, base_weight in base_weights.items():
        if factor in available:
            normalized_weight = (base_weight / available_weight_sum) * 100.0
            penalty = float(max(0.0, min(1.0, available[factor])))
            lost = normalized_weight * penalty
            total_lost += lost
            breakdown.append({
                "factor": factor,
                "status": "Assessed",
                "normalized_penalty": round(penalty, 4),
                "configured_weight": base_weight,
                "effective_weight": round(normalized_weight, 2),
                "points_lost": round(lost, 2),
            })
        else:
            breakdown.append({
                "factor": factor,
                "status": "Not assessable (excluded & weight rescaled)",
                "normalized_penalty": None,
                "configured_weight": base_weight,
                "effective_weight": 0.0,
                "points_lost": 0.0,
            })

    final_score = round(max(0.0, min(100.0, 100.0 - total_lost)), 2)
    coverage_pct = round(100.0 * (available_weight_sum / max(1e-6, total_base)), 1)
    warnings = []
    if missing:
        warnings.append(
            f"Excluded unassessable factor(s): {', '.join(missing)}; "
            "remaining weights rescaled to 100%."
        )
    warnings.append(DISCLAIMER)

    return {
        "starting_score": 100.0,
        "score": final_score,
        "status": "Computed",
        "coverage_pct": coverage_pct,
        "points_lost_total": round(total_lost, 2),
        "breakdown": breakdown,
        "warnings": warnings,
    }


def compute_accessibility_and_safety_scores(
    damaged_region_pct: float,
    severity_info: dict,
    unet_confidence: float | None,
) -> dict:
    """Apply the existing project formula with non-U-Net factors explicitly unavailable."""
    damage_penalty = min(1.0, max(0.0, float(damaged_region_pct)) / 25.0)

    severity_penalties = {"Low": 0.20, "Medium": 0.60, "High": 1.00}
    severity_penalty = severity_penalties.get(severity_info.get("severity"))

    penalties = {
        "obstruction": None,  # YOLO26n excluded; no obstruction inference is run.
        "damage": damage_penalty,
        "severity": severity_penalty,
    }

    accessibility = _score_from_factors(ACCESSIBILITY_WEIGHTS, penalties)
    visual_safety = _score_from_factors(VISUAL_SAFETY_WEIGHTS, penalties)

    severity_label = severity_info.get("severity")
    if severity_label == "High" or damage_penalty >= 0.65:
        hazard_priority = "High priority"
    elif severity_label == "Medium" or damage_penalty >= 0.25:
        hazard_priority = "Moderate priority"
    elif severity_label == "Not assessable":
        hazard_priority = "Not assessable"
    else:
        hazard_priority = "Low priority"

    return {
        "accessibility": accessibility,
        "visual_safety": visual_safety,
        "hazard_priority": hazard_priority,
        "spatial_uncertainty_flag": True,
        "confidence_indicators": {
            "yolo_mean_confidence": None,
            "unet_mean_confidence": unet_confidence,
            "severity_confidence": severity_info.get("confidence"),
            "sidewalk_provisional_note": "Not assessable (no verified sidewalk segmentation model is enabled).",
        },
    }
