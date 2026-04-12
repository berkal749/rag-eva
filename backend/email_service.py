"""
Email notification via Resend API.
Falls back to console log if RESEND_API_KEY is not set.
"""
import os, httpx
from models import EvaluationRecord

ADMIN_EMAIL = os.getenv("ADMIN_EMAIL", "admin@example.com")
RESEND_API_KEY = os.getenv("RESEND_API_KEY", "")
FROM_EMAIL = os.getenv("FROM_EMAIL", "noreply@rag-eval.resend.dev")

SCORE_LABELS = {1: "Very Poor", 2: "Poor", 3: "Acceptable", 4: "Good", 5: "Excellent"}

DOMAIN_LABELS = {"legal": "⚖ Legal", "nlp_ai": "🧠 NLP/AI", "web_fallback": "🌐 Web Fallback"}


def _build_html(record: EvaluationRecord) -> str:
    ev = record.evaluator
    scores_rows = "".join(
        f"""<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #1e2535;color:#94a3b8;font-family:monospace;font-size:12px;">
            {k.replace('_',' ').title()}
          </td>
          <td style="padding:8px 12px;border-bottom:1px solid #1e2535;text-align:center;">
            <span style="background:#00D4FF20;color:#00D4FF;padding:2px 10px;border-radius:20px;font-size:12px;font-family:monospace;">
              {v} / 5 — {SCORE_LABELS.get(v, '')}
            </span>
          </td>
        </tr>"""
        for k, v in record.scores.items()
    )

    avg = sum(record.scores.values()) / len(record.scores) if record.scores else 0

    return f"""
    <div style="background:#0A0E1A;padding:40px;font-family:'DM Sans',sans-serif;max-width:600px;margin:auto;border-radius:16px;">
      <div style="border-bottom:1px solid #1e2535;padding-bottom:24px;margin-bottom:24px;">
        <p style="color:#00D4FF;font-size:11px;font-family:monospace;letter-spacing:3px;margin:0 0 8px;">RAG EVALUATION PLATFORM</p>
        <h1 style="color:white;font-size:24px;margin:0;">New Evaluation Submitted</h1>
      </div>

      <div style="background:#ffffff08;border:1px solid #ffffff15;border-radius:12px;padding:20px;margin-bottom:20px;">
        <p style="color:#94a3b8;font-size:11px;font-family:monospace;letter-spacing:2px;margin:0 0 12px;">EVALUATOR</p>
        <p style="color:white;margin:4px 0;font-size:14px;"><strong>{ev.name}</strong> — {ev.role}</p>
        <p style="color:#94a3b8;margin:4px 0;font-size:13px;">{ev.institution}</p>
        <p style="color:#94a3b8;margin:4px 0;font-size:13px;">{ev.email} · {ev.language.upper()}</p>
      </div>

      <div style="background:#ffffff08;border:1px solid #ffffff15;border-radius:12px;padding:20px;margin-bottom:20px;">
        <p style="color:#94a3b8;font-size:11px;font-family:monospace;letter-spacing:2px;margin:0 0 12px;">ITEM</p>
        <p style="color:white;font-size:14px;margin:4px 0;">
          <strong>{record.item_id}</strong> &nbsp;·&nbsp;
          <span style="color:#F59E0B;">{DOMAIN_LABELS.get(record.domain, record.domain)}</span>
        </p>
        <p style="color:#94a3b8;font-size:12px;font-family:monospace;margin:4px 0;">{record.submitted_at}</p>
      </div>

      <div style="background:#ffffff08;border:1px solid #ffffff15;border-radius:12px;padding:20px;margin-bottom:20px;">
        <p style="color:#94a3b8;font-size:11px;font-family:monospace;letter-spacing:2px;margin:0 0 12px;">SCORES — AVG {avg:.1f}/5</p>
        <table style="width:100%;border-collapse:collapse;">{scores_rows}</table>
      </div>

      {"" if not record.notes else f'''
      <div style="background:#ffffff08;border:1px solid #ffffff15;border-radius:12px;padding:20px;margin-bottom:20px;">
        <p style="color:#94a3b8;font-size:11px;font-family:monospace;letter-spacing:2px;margin:0 0 12px;">NOTES</p>
        <p style="color:#cbd5e1;font-size:13px;line-height:1.6;margin:0;">{record.notes}</p>
      </div>'''}

      <p style="color:#334155;font-size:11px;text-align:center;margin-top:24px;">
        RAG Evaluation Platform · {record.id}
      </p>
    </div>
    """


async def send_evaluation_email(record: EvaluationRecord):
    html = _build_html(record)
    subject = (
        f"[RAG Eval] {DOMAIN_LABELS.get(record.domain, record.domain)} — "
        f"{record.item_id} — {record.evaluator.name}"
    )

    if not RESEND_API_KEY:
        print(f"\n[EMAIL — no key set]\nTo: {ADMIN_EMAIL}\nSubject: {subject}\n")
        return

    async with httpx.AsyncClient() as client:
        resp = await client.post(
            "https://api.resend.com/emails",
            headers={
                "Authorization": f"Bearer {RESEND_API_KEY}",
                "Content-Type": "application/json",
            },
            json={
                "from": FROM_EMAIL,
                "to": [ADMIN_EMAIL],
                "subject": subject,
                "html": html,
            },
            timeout=10,
        )
        if resp.status_code not in (200, 201):
            raise RuntimeError(f"Resend error {resp.status_code}: {resp.text}")
