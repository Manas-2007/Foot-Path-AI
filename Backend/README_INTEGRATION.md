# FootPathAI Backend Integration

This package replaces the backend skeleton with a stateless FastAPI inference pipeline.

## Expected existing project layout

```text
Backend/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── model.py
│   ├── preprocessing.py
│   ├── inference.py
│   ├── scoring.py
│   ├── recommendations.py
│   ├── visualization.py
│   └── report_generator.py
├── models/
│   └── best_unet_resnet34.pt
└── requirements.txt
```

The trained checkpoint is intentionally not included in this package. Keep the checkpoint already extracted to `Backend/models/best_unet_resnet34.pt`.

## Install

Run from the `Backend` directory:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

PyTorch installation depends on whether the local environment should use CPU or CUDA. The requirements install a compatible PyTorch package; the API automatically selects CUDA only when the installed PyTorch build reports CUDA as available. To force CPU:

```powershell
$env:FOOTPATHAI_DEVICE = "cpu"
```

To let the API auto-select the device, remove that variable or set it to `auto`.

## Start

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Check `http://127.0.0.1:8000/api/health`, then open `http://127.0.0.1:8000/docs`.

## Analysis response

`POST /api/analyze` accepts multipart form-data field `file` with a JPG, JPEG or PNG image. The response includes:

- Original image metadata.
- U-Net damage percentage and confidence indicator.
- Damage mask and red overlay as PNG data URLs.
- Accessibility and visual-safety prototype scores with factor coverage and warnings.
- Provisional rule-based severity label.
- Evidence-limited recommendations.
- In-memory PDF report encoded as base64.

No uploaded image or report is written to disk. No database is configured.

## What is and is not assessed

- Enabled: U-Net + ResNet34 footpath surface-damage segmentation.
- Excluded: YOLO26n obstacle/object detection.
- Not enabled: SegFormer / footpath-area segmentation.
- Not assessable from this one RGB image model: physical footpath width, slope, ramp compliance, tactile paving and obstruction status.
- Severity remains a clearly labeled provisional rule-based indicator; no trained severity classifier checkpoint was supplied.

The existing scoring weights and rescaling formula from the project configuration are retained. Unavailable factors are excluded from the score and the response reports factor coverage.

## Training metrics supplied with the model package

The provided test report states 86 test samples, damage IoU 0.5876, damage Dice 0.7402, damage precision 0.7552 and damage recall 0.7258. These are training-package metrics, not a new evaluation performed by this API.
