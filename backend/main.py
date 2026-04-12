"""
RAG Evaluation Platform — FastAPI Backend
"""
from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from contextlib import asynccontextmanager
import os, csv, io, hashlib, uuid
from dotenv import load_dotenv
from typing import List, Optional

from models import EvaluationPayload, EvaluationRecord, SampleItem, SampleCreate
from storage import (
    save_evaluation,
    load_all_evaluations,
    load_all_samples,
    save_sample,
    delete_sample,
    update_sample,
)
from email_service import send_evaluation_email

load_dotenv()

CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "changeme")


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("RAG Evaluation API started")
    yield


app = FastAPI(title="RAG Evaluation API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok", "version": "1.0.0"}


# ─── Evaluation endpoints ──────────────────────────────────────────────

@app.post("/api/submit-evaluation")
async def submit_evaluation(payload: EvaluationPayload):
    """Receive, persist, and email a completed evaluation."""
    record = EvaluationRecord(
        id=_make_id(payload.evaluator.email, payload.item_id),
        **payload.model_dump(),
    )
    save_evaluation(record)

    # Email is fire-and-forget — do not block the response
    import asyncio
    asyncio.create_task(_notify(record))

    return {"success": True, "id": record.id}


async def _notify(record: EvaluationRecord):
    try:
        await send_evaluation_email(record)
    except Exception as e:
        print(f"[EMAIL ERROR] {e}")


@app.get("/api/evaluations")
def get_evaluations(password: str = ""):
    """Admin endpoint — returns all evaluations."""
    if password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return {"evaluations": load_all_evaluations()}


@app.get("/api/evaluations/{email}/{item_id}")
def get_user_evaluation(email: str, item_id: str):
    """Fetch an evaluator's existing evaluation for a specific item."""
    evals = load_all_evaluations()
    target_id = _make_id(email, item_id)
    for e in evals:
        if e.get("id") == target_id:
            return {"evaluation": e}
    raise HTTPException(status_code=404, detail="Not found")


@app.get("/api/evaluations/export")
def export_evaluations(password: str = ""):
    """Admin CSV export."""
    if password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")

    records = load_all_evaluations()
    if not records:
        raise HTTPException(status_code=404, detail="No evaluations yet")

    output = io.StringIO()
    all_score_keys = sorted(
        set(k for r in records for k in r.get("scores", {}).keys())
    )
    fieldnames = (
        ["id", "submitted_at", "domain", "item_id",
         "evaluator_name", "evaluator_email", "evaluator_institution",
         "evaluator_role", "evaluator_language"]
        + all_score_keys
        + ["notes"]
    )
    writer = csv.DictWriter(output, fieldnames=fieldnames, extrasaction="ignore")
    writer.writeheader()
    for r in records:
        row = {
            "id": r.get("id"),
            "submitted_at": r.get("submitted_at"),
            "domain": r.get("domain"),
            "item_id": r.get("item_id"),
            "evaluator_name": r.get("evaluator", {}).get("name"),
            "evaluator_email": r.get("evaluator", {}).get("email"),
            "evaluator_institution": r.get("evaluator", {}).get("institution"),
            "evaluator_role": r.get("evaluator", {}).get("role"),
            "evaluator_language": r.get("evaluator", {}).get("language"),
            "notes": r.get("notes", ""),
        }
        for k in all_score_keys:
            row[k] = r.get("scores", {}).get(k, "")
        writer.writerow(row)

    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=evaluations.csv"},
    )


# ─── Admin Q&A Sample Management ───────────────────────────────────────

@app.get("/api/samples/{domain}")
def get_public_samples(domain: str):
    """Public endpoint to fetch samples for evaluation."""
    samples = load_all_samples()
    filtered = [s for s in samples if s.get("domain") == domain]
    return {"samples": filtered}

@app.get("/api/admin/samples")
def list_samples(password: str = ""):
    """List all Q&A samples (admin only)."""
    if password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return {"samples": load_all_samples()}


@app.post("/api/admin/samples")
def create_sample(password: str = "", sample: SampleCreate = Body(...)):
    """Create a new Q&A sample."""
    if password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    new_sample = SampleItem(
        id=sample.id or f"{sample.domain}_{uuid.uuid4().hex[:6]}",
        domain=sample.domain,
        lang=sample.lang,
        query=sample.query,
        sources=[s.model_dump() for s in sample.sources],
        answer=sample.answer,
    )
    save_sample(new_sample.model_dump())
    return {"success": True, "sample": new_sample.model_dump()}


@app.put("/api/admin/samples/{sample_id}")
def update_sample_endpoint(sample_id: str, password: str = "", sample: SampleCreate = Body(...)):
    """Update an existing Q&A sample."""
    if password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    updated = SampleItem(
        id=sample_id,
        domain=sample.domain,
        lang=sample.lang,
        query=sample.query,
        sources=[s.model_dump() for s in sample.sources],
        answer=sample.answer,
    )
    success = update_sample(sample_id, updated.model_dump())
    if not success:
        raise HTTPException(status_code=404, detail=f"Sample {sample_id} not found")
    return {"success": True, "sample": updated.model_dump()}


@app.delete("/api/admin/samples/{sample_id}")
def delete_sample_endpoint(sample_id: str, password: str = ""):
    """Delete a Q&A sample by ID."""
    if password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    success = delete_sample(sample_id)
    if not success:
        raise HTTPException(status_code=404, detail=f"Sample {sample_id} not found")
    return {"success": True, "deleted": sample_id}


@app.get("/api/admin/evaluations")
def list_evaluations(password: str = ""):
    """List all submitted evaluations (admin only)."""
    if password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return {"evaluations": load_all_evaluations()}

def _make_id(email: str, item_id: str) -> str:
    raw = f"{email}:{item_id}"
    return hashlib.sha256(raw.encode()).hexdigest()[:16]
