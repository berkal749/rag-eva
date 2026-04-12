from pydantic import BaseModel
from typing import Literal, Dict, Optional, List


class EvaluatorProfile(BaseModel):
    name: str
    institution: str
    email: str
    role: str
    language: Literal["ar", "fr", "en"]


class EvaluationPayload(BaseModel):
    evaluator: EvaluatorProfile
    item_id: str
    domain: Literal["legal", "nlp_ai", "web_fallback"]
    scores: Dict[str, int]          # criterion_key → 1-5
    notes: Optional[str] = ""
    submitted_at: str               # ISO 8601


class EvaluationRecord(EvaluationPayload):
    id: str


# ─── Q&A Sample models ─────────────────────────────────────────────────

class SourceItem(BaseModel):
    label: str
    score: int


class SampleItem(BaseModel):
    id: str
    domain: Literal["legal", "nlp_ai", "web_fallback"]
    lang: Literal["ar", "fr", "en"]
    query: str
    sources: list
    answer: str


class SampleCreate(BaseModel):
    id: Optional[str] = None
    domain: Literal["legal", "nlp_ai", "web_fallback"]
    lang: Literal["ar", "fr", "en"]
    query: str
    sources: List[SourceItem]
    answer: str
