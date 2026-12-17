"""Generate a downloadable PDF report entirely in memory (no server-side record storage)."""
from __future__ import annotations

from io import BytesIO
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas


DISCLAIMER = (
    "This is an image-based visual prototype assessment only. It is not an accident probability, "
    "engineering measurement, physical site inspection, or legal accessibility certification."
)


def generate_pdf_report(
    filename: str,
    image_metadata: dict,
    damaged_region_pct: float,
    severity: dict,
    scores: dict,
    recommendations: list[dict],
    overlay_png_bytes: bytes,
) -> bytes:
    buffer = BytesIO()
    pdf = canvas.Canvas(buffer, pagesize=A4)
    page_width, page_height = A4
    left = 42
    y = page_height - 48

    pdf.setTitle("FootPathAI Visual Assessment Report")
    pdf.setFont("Helvetica-Bold", 16)
    pdf.drawString(left, y, "FootPathAI — Visual Assessment Report")
    y -= 26

    pdf.setFont("Helvetica", 9)
    pdf.setFillColor(colors.darkgrey)
    pdf.drawString(left, y, DISCLAIMER)
    pdf.setFillColor(colors.black)
    y -= 28

    pdf.setFont("Helvetica-Bold", 11)
    pdf.drawString(left, y, "Image and model")
    y -= 17
    pdf.setFont("Helvetica", 9)
    lines = [
        f"Image: {filename}",
        f"Dimensions: {image_metadata.get('width')} x {image_metadata.get('height')} pixels",
        "Model: U-Net with ResNet34 encoder",
        "Input size: 512 x 512 | Damage probability threshold: 0.50",
        f"Segmented damaged surface: {damaged_region_pct:.3f}% of the image",
        f"Damage severity indicator: {severity.get('severity')} (provisional)",
        f"Severity method: {severity.get('source')}",
    ]
    for line in lines:
        pdf.drawString(left, y, line[:115])
        y -= 14

    y -= 8
    pdf.setFont("Helvetica-Bold", 11)
    pdf.drawString(left, y, "Prototype scores")
    y -= 17
    pdf.setFont("Helvetica", 9)
    for label, key in [
        ("Accessibility score", "accessibility"),
        ("Visual safety score", "visual_safety"),
    ]:
        result = scores.get(key, {})
        score_value = result.get("score")
        score_text = f"{score_value} / 100" if score_value is not None else "Not assessable"
        coverage = result.get("coverage_pct", 0)
        pdf.drawString(left, y, f"{label}: {score_text} (factor coverage: {coverage}%)")
        y -= 14

    pdf.drawString(left, y, f"Hazard priority indicator: {scores.get('hazard_priority', 'Not assessable')}")
    y -= 22

    pdf.setFont("Helvetica-Bold", 11)
    pdf.drawString(left, y, "Recommendations")
    y -= 17
    pdf.setFont("Helvetica", 9)
    for item in recommendations[:5]:
        text = f"- [{item.get('priority')}] {item.get('recommendation')}"
        # Wrap long lines to fit the page.
        while text:
            pdf.drawString(left + 4, y, text[:112])
            text = text[112:]
            y -= 12
            if y < 190:
                pdf.showPage()
                y = page_height - 48
                pdf.setFont("Helvetica", 9)

    if overlay_png_bytes and y > 80:
        y -= 8
        pdf.setFont("Helvetica-Bold", 11)
        pdf.drawString(left, y, "Damage segmentation overlay (red = model-predicted damage)")
        y -= 10
        available_width = page_width - 2 * left
        available_height = max(75, min(180, y - 45))
        image_reader = ImageReader(BytesIO(overlay_png_bytes))
        pdf.drawImage(
            image_reader,
            left,
            max(35, y - available_height),
            width=available_width,
            height=available_height,
            preserveAspectRatio=True,
            anchor="c",
            mask="auto",
        )

    pdf.save()
    return buffer.getvalue()
