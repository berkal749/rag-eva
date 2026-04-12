const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface EvaluatorProfile {
  name: string;
  institution: string;
  email: string;
  role: string;
  language: "ar" | "fr" | "en";
}

export interface EvaluationPayload {
  evaluator: EvaluatorProfile;
  item_id: string;
  domain: string;
  scores: Record<string, number>;
  notes: string;
  submitted_at: string;
}

export async function submitEvaluation(payload: EvaluationPayload) {
  const res = await fetch(`${API_URL}/api/submit-evaluation`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || "Submission failed");
  }
  return res.json();
}

export function saveProfile(profile: EvaluatorProfile) {
  if (typeof window !== "undefined") {
    localStorage.setItem("rag_eval_profile", JSON.stringify(profile));
  }
}

export function loadProfile(): EvaluatorProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("rag_eval_profile");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error("Error accessing localStorage:", e);
    return null;
  }
}

export function markSubmitted(evaluatorEmail: string, itemId: string) {
  if (typeof window === "undefined") return;
  const key = `submitted_${evaluatorEmail}_${itemId}`;
  localStorage.setItem(key, "1");
}

export function isSubmitted(evaluatorEmail: string, itemId: string): boolean {
  if (typeof window === "undefined") return false;
  const key = `submitted_${evaluatorEmail}_${itemId}`;
  return localStorage.getItem(key) === "1";
}

export async function getPublicSamples(domain: string) {
  try {
    const res = await fetch(`${API_URL}/api/samples/${domain}`);
    if (!res.ok) throw new Error("Failed to load samples");
    const data = await res.json();
    return data.samples;
  } catch (err) {
    console.error(err);
    return [];
  }
}

export async function getUserEvaluation(email: string, item_id: string) {
  try {
    const res = await fetch(`${API_URL}/api/evaluations/${email}/${item_id}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Failed to fetch existing eval");
    const data = await res.json();
    return data.evaluation;
  } catch (err) {
    console.error(err);
    return null;
  }
}
