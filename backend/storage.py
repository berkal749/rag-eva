import json, os
from pathlib import Path
from models import EvaluationRecord

EVALUATIONS_FILE = os.getenv("EVALUATIONS_FILE", "evaluations.json")
SAMPLES_FILE = os.getenv("SAMPLES_FILE", "samples.json")


# ─── Evaluations ────────────────────────────────────────────────────────

def _load_evaluations() -> list:
    p = Path(EVALUATIONS_FILE)
    if not p.exists():
        return []
    with open(p, "r", encoding="utf-8") as f:
        return json.load(f)


def _write_evaluations(data: list):
    with open(EVALUATIONS_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def save_evaluation(record: EvaluationRecord):
    data = _load_evaluations()
    replaced = False
    for i, e in enumerate(data):
        if e.get("id") == record.id:
            data[i] = record.model_dump()
            replaced = True
            break
    if not replaced:
        data.append(record.model_dump())
    _write_evaluations(data)


def load_all_evaluations() -> list:
    return _load_evaluations()


# ─── Q&A Samples ────────────────────────────────────────────────────────

def _load_samples() -> list:
    p = Path(SAMPLES_FILE)
    if not p.exists():
        return []
    with open(p, "r", encoding="utf-8") as f:
        return json.load(f)


def _write_samples(data: list):
    with open(SAMPLES_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def load_all_samples() -> list:
    return _load_samples()


def save_sample(sample: dict):
    data = _load_samples()
    data.append(sample)
    _write_samples(data)


def update_sample(sample_id: str, updated: dict) -> bool:
    data = _load_samples()
    for i, s in enumerate(data):
        if s.get("id") == sample_id:
            data[i] = updated
            _write_samples(data)
            return True
    return False


def delete_sample(sample_id: str) -> bool:
    data = _load_samples()
    new_data = [s for s in data if s.get("id") != sample_id]
    if len(new_data) == len(data):
        return False
    _write_samples(new_data)
    return True
