# Phishing Detector

## Problem
Analysts need a lightweight classifier that can score suspicious emails and URLs before they reach users.

## Approach
The detector blends lexical heuristics and URL entropy, then ships a browser extension demo that can surface the score.

## Architecture
```mermaid
flowchart LR
    A[Demo data] --> B[Parser]
    B --> C[Heuristics and scoring]
    C --> D[HTML and JSON report]
    D --> E[Audit artifacts]
```

## How to Run
1. Create a virtual environment if desired.
2. Install dependencies with `pip install -r requirements.txt`.
3. Run `python app.py --html`.
4. Open the generated `output/phishing-detector-report.html` file.

## MITRE ATT&CK Mapping
T1566.001 (Spearphishing Attachment), T1566.002 (Spearphishing Link)

## Results
The demo classifies messages as phish or benign and generates a browser-extension-ready sample UI.

## Next Steps
Swap the heuristic model for a learned classifier, add domain age checks, and connect to mail gateway telemetry.
