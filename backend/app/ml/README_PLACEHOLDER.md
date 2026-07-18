# ml/

ML INFERENCE code only (loading a trained model and running
predictions). This is NOT where the model is trained — training
happens in the separate top-level `ml_training/` folder.

Planned files (Phase 2-3):
- model_loader.py   -> loads the trained PyTorch model once at startup
- inference.py       -> runs a prediction given a landmark sequence
- preprocessing.py   -> normalizes/prepares landmark input for the model

Not implemented yet — Phase 0 scaffolding only.
