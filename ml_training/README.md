# DeAIf — ML Training Module

This folder contains everything needed to **train** the ISL sign
recognition model. It is intentionally kept separate from
`backend/app/ml/`, which only *runs* an already-trained model in
production.

No training code is implemented yet — this is Phase 0 scaffolding only.
Real implementation begins in Phase 1 (Data Pipeline) and Phase 2
(Model Training).

## Folder Purpose Guide

| Folder | Purpose |
|---|---|
| `data/raw/` | Original, untouched dataset files (e.g. downloaded INCLUDE dataset videos). Never edited directly. |
| `data/processed/` | Extracted landmark sequences derived from `data/raw/`, ready for training. |
| `notebooks/` | Jupyter notebooks for exploration and experimentation. |
| `scripts/` | Reusable Python scripts for the training pipeline (see below). |
| `saved_models/` | Trained model files output by the training scripts. The best one gets copied into `backend/app/ml/` for production use. |

## Planned Scripts (Phase 1-2)

| Script | Purpose |
|---|---|
| `extract_landmarks.py` | Runs MediaPipe over raw videos/images to produce landmark sequences |
| `train_model.py` | Trains the LSTM/Transformer classifier on processed landmark data |
| `evaluate_model.py` | Measures accuracy per sign, generates a confusion matrix |

## Why datasets and trained models aren't committed to Git

Datasets and model weight files can be large and change frequently.
They're excluded via `.gitignore` (see `data/raw/.gitkeep`,
`data/processed/.gitkeep`, `saved_models/.gitkeep` — placeholders that
keep the empty folders in Git without committing their contents).
