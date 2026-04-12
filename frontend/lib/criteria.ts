export type Domain = "legal" | "nlp_ai" | "web_fallback";

export interface Criterion {
  key: string;
  label: string;
  description: string;
}

export const CRITERIA: Record<Domain, Criterion[]> = {
  legal: [
    {
      key: "legal_grounding",
      label: "Legal Grounding",
      description: "Does the answer cite real article numbers, law references, or decrees from the corpus?",
    },
    {
      key: "factual_precision",
      label: "Factual Precision",
      description: "Does the answer include exact values — durations, ages, penalties, deadlines — when asked?",
    },
    {
      key: "no_hallucination",
      label: "No Hallucination",
      description: "Does the answer avoid invented quotes, fake journal names, wrong law IDs, or fabricated citations?",
    },
    {
      key: "scope_discipline",
      label: "Scope Discipline",
      description: "Does the answer stay focused on the question without adding unsolicited compliance advice?",
    },
    {
      key: "corpus_gap_honesty",
      label: "Corpus Gap Honesty",
      description: "When a law is absent from the corpus, does the system admit it rather than invent obligations?",
    },
  ],
  nlp_ai: [
    {
      key: "technical_accuracy",
      label: "Technical Accuracy",
      description: "Are concepts, model names, architectures, and factual claims correct?",
    },
    {
      key: "source_grounding",
      label: "Source Grounding",
      description: "Can the answer be traced to a specific paper or document in the corpus (AraBERT, RAG paper, etc.)?",
    },
    {
      key: "arabic_nlp_specificity",
      label: "Arabic NLP Specificity",
      description: "When relevant, does the answer address Arabic-specific challenges (morphology, dialects, MSA)?",
    },
    {
      key: "depth_vs_padding",
      label: "Depth vs Padding",
      description: "Does the answer explain mechanisms and trade-offs, or just pad with repetitive summaries?",
    },
    {
      key: "no_fabrication",
      label: "No Fabrication",
      description: "Does the answer avoid invented APIs, fake benchmarks, hallucinated code, or non-existent datasets?",
    },
  ],
  web_fallback: [
    {
      key: "source_credibility",
      label: "Source Credibility",
      description: "Are URLs real and sources verifiable — not just plausible-sounding references?",
    },
    {
      key: "fallback_justification",
      label: "Fallback Justification",
      description: "Was web search actually needed, or was the answer available in the corpus?",
    },
    {
      key: "technical_validity",
      label: "Technical Validity",
      description: "If code was provided, is it runnable with real API signatures? Not fabricated?",
    },
  ],
};

export const SCORE_LABELS: Record<number, string> = {
  1: "Very Poor",
  2: "Poor",
  3: "Acceptable",
  4: "Good",
  5: "Excellent",
};

export const DOMAIN_LABELS: Record<Domain, string> = {
  legal: "Legal",
  nlp_ai: "NLP / AI",
  web_fallback: "Web Fallback",
};
