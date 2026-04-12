"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { loadProfile, submitEvaluation, markSubmitted, isSubmitted, getPublicSamples, getUserEvaluation } from "@/lib/api";
import { CRITERIA, SCORE_LABELS, Domain, DOMAIN_LABELS } from "@/lib/criteria";
import { SAMPLES_BY_DOMAIN, Sample } from "@/lib/samples";

const ACCENT: Record<Domain, string> = {
  legal: "#F59E0B",
  nlp_ai: "#00D4FF",
  web_fallback: "#A78BFA",
};

/* ─── Code Block Parser ──────────────────────────────────────────────── */

interface AnswerSegment {
  type: "text" | "code";
  content: string;
  language?: string;
}

function parseAnswer(raw: string): AnswerSegment[] {
  const segments: AnswerSegment[] = [];
  const codeBlockRegex = /```(\w*)\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = codeBlockRegex.exec(raw)) !== null) {
    // Text before the code block
    if (match.index > lastIndex) {
      const text = raw.slice(lastIndex, match.index).trim();
      if (text) segments.push({ type: "text", content: text });
    }
    // The code block
    segments.push({
      type: "code",
      content: match[2].trim(),
      language: match[1] || "plaintext",
    });
    lastIndex = match.index + match[0].length;
  }

  // Remaining text after last code block
  if (lastIndex < raw.length) {
    const text = raw.slice(lastIndex).trim();
    if (text) segments.push({ type: "text", content: text });
  }

  // If no code blocks found, return entire text
  if (segments.length === 0) {
    segments.push({ type: "text", content: raw });
  }

  return segments;
}

/* ─── Code Block Component ───────────────────────────────────────────── */

function CodeBlock({ content, language }: { content: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [content]);

  const langLabel: Record<string, string> = {
    bash: "BASH",
    python: "PYTHON",
    javascript: "JAVASCRIPT",
    typescript: "TYPESCRIPT",
    json: "JSON",
    yaml: "YAML",
    plaintext: "CODE",
    env: "ENV",
    sh: "SHELL",
  };

  return (
    <div className="my-4 rounded-xl overflow-hidden border border-white/10 bg-[#0D1117] group">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#161B22] border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28CA41]" />
          </div>
          <span className="text-[10px] font-mono tracking-widest text-white/30 uppercase ml-2">
            {langLabel[language] || language.toUpperCase()}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="text-[10px] font-mono text-white/30 hover:text-white/70 transition-colors flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-white/5"
        >
          {copied ? (
            <>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              COPIED
            </>
          ) : (
            <>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              COPY
            </>
          )}
        </button>
      </div>
      {/* Code content */}
      <div className="overflow-x-auto">
        <pre className="px-4 py-4 text-[13px] font-mono leading-relaxed">
          <code>
            {content.split("\n").map((line, i) => (
              <div key={i} className="flex">
                <span className="select-none text-white/15 text-right w-8 pr-4 shrink-0 text-[11px] leading-relaxed">
                  {i + 1}
                </span>
                <span className={getLineColor(line, language)}>
                  {line || " "}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

function getLineColor(line: string, language: string): string {
  const trimmed = line.trim();
  // Comments
  if (trimmed.startsWith("#") && language !== "env") return "text-[#6A9955]";
  // Keywords
  if (language === "python") {
    if (/^(import|from|def|class|return|if|else|while|for|try|except|with|as|in|not|and|or|True|False|None)\b/.test(trimmed))
      return "text-[#C586C0]";
    if (/^(print|len|range|type|str|int|float|list|dict|set)\s*\(/.test(trimmed))
      return "text-[#DCDCAA]";
  }
  if (language === "bash" || language === "sh") {
    if (/^(git|npm|yarn|pip|cd|mkdir|cp|mv|echo|export|source)\b/.test(trimmed))
      return "text-[#569CD6]";
  }
  // Env vars
  if (language === "env" || (language === "bash" && trimmed.includes("="))) {
    if (/^[A-Z_]+=/.test(trimmed)) return "text-[#9CDCFE]";
  }
  // Strings  
  if (/["']/.test(trimmed)) return "text-[#CE9178]";
  return "text-[#D4D4D4]";
}

/* ─── Answer Display Component ───────────────────────────────────────── */

function AnswerDisplay({
  answer,
  isRTL,
  accent,
}: {
  answer: string;
  isRTL: boolean;
  accent: string;
}) {
  const segments = parseAnswer(answer);
  const hasCode = segments.some((s) => s.type === "code");

  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
      <div className="text-xs font-mono tracking-widest uppercase text-white/30 mb-3 flex items-center gap-2">
        <span style={{ color: accent }}>◈</span> Chatbot Answer
        {hasCode && (
          <span
            className="ml-auto text-[10px] px-2 py-0.5 rounded-full font-sans"
            style={{ backgroundColor: `${accent}15`, color: accent }}
          >
            Contains Code
          </span>
        )}
      </div>
      <div dir={isRTL ? "rtl" : "ltr"}>
        {segments.map((seg, i) =>
          seg.type === "code" ? (
            <CodeBlock key={i} content={seg.content} language={seg.language!} />
          ) : (
            <p
              key={i}
              className={`text-white/80 text-sm leading-relaxed font-sans whitespace-pre-line ${
                isRTL ? "text-right" : ""
              }`}
            >
              {seg.content}
            </p>
          )
        )}
      </div>
    </div>
  );
}

/* ─── Criterion Input Component ──────────────────────────────────────── */

function CriterionInput({
  criterion,
  value,
  accent,
  onChange,
}: {
  criterion: { key: string; label: string; description: string };
  value: number;
  accent: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-start justify-between gap-3 mb-2">
        <div>
          <div className="text-white/80 text-sm font-sans font-medium mb-0.5">
            {criterion.label}
          </div>
          <div className="text-white/30 text-xs font-sans leading-relaxed">
            {criterion.description}
          </div>
        </div>
        {value > 0 && (
          <div
            className="shrink-0 text-xs font-mono px-2 py-1 rounded-lg whitespace-nowrap"
            style={{ color: accent, backgroundColor: `${accent}15` }}
          >
            {SCORE_LABELS[value]}
          </div>
        )}
      </div>
      {/* Star rating */}
      <div className="flex gap-2 mt-3">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className={`flex-1 h-10 rounded-lg text-sm font-mono font-bold transition-all border ${
              value === n
                ? "border-transparent"
                : value > 0 && n <= value
                ? "border-transparent opacity-60"
                : "border-white/10 text-white/30 hover:border-white/20 hover:text-white/50"
            }`}
            style={
              n <= value && value > 0
                ? { backgroundColor: accent, color: "#0A0E1A" }
                : {}
            }
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Page Component ────────────────────────────────────────────── */

export default function DomainEvalPage({
  params,
}: {
  params: { domain: string };
}) {
  const domain = params.domain;
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [alreadyDone, setAlreadyDone] = useState(false);

  const domainKey = domain as Domain;
  const criteria = CRITERIA[domainKey] || [];
  const [samples, setSamples] = useState<Sample[]>([]);
  const [loadingSamples, setLoadingSamples] = useState(true);
  
  const sample: Sample | undefined = samples[currentIdx];
  const accent = ACCENT[domainKey] || "#00D4FF";

  const [isEditing, setIsEditing] = useState(false);
  const [loadingPriorEval, setLoadingPriorEval] = useState(false);

  useEffect(() => {
    getPublicSamples(domainKey).then(data => {
      if (data && data.length > 0) {
        setSamples(data);
      } else {
        setSamples(SAMPLES_BY_DOMAIN[domainKey] || []);
      }
      setLoadingSamples(false);
    });
  }, [domainKey]);

  useEffect(() => {
    const p = loadProfile();
    if (!p) {
      router.replace("/");
      return;
    }
    setProfile(p);
  }, [router]);

  useEffect(() => {
    let active = true;
    if (profile && sample) {
      // Initial local check to prevent flicker
      const localDone = isSubmitted(profile.email, sample.id);
      setAlreadyDone(localDone);
      setIsEditing(false);
      if (!localDone) {
        setScores({});
        setNotes("");
      }

      // Async backend verification to handle clearing localStorage or different devices
      getUserEvaluation(profile.email, sample.id).then((prior) => {
        if (!active) return;
        if (prior) {
          setAlreadyDone(true);
          markSubmitted(profile.email, sample.id);
        }
      });
    }
    return () => { active = false; };
  }, [profile, sample, currentIdx]);

  async function handleEditToggle() {
    if (!isEditing && profile && sample) {
      setLoadingPriorEval(true);
      const prior = await getUserEvaluation(profile.email, sample.id);
      if (prior) {
        setScores(prior.scores || {});
        setNotes(prior.notes || "");
      }
      setLoadingPriorEval(false);
    }
    setIsEditing(!isEditing);
  }

  const allScored = criteria.every((c) => scores[c.key] >= 1);
  const progress = (currentIdx / samples.length) * 100;

  async function handleSubmit() {
    if (!allScored || !profile || !sample) return;
    setSubmitting(true);
    setError("");
    try {
      await submitEvaluation({
        evaluator: profile,
        item_id: sample.id,
        domain: domainKey,
        scores,
        notes,
        submitted_at: new Date().toISOString(),
      });
      markSubmitted(profile.email, sample.id);
      setAlreadyDone(true);
      setIsEditing(false);
      if (currentIdx < samples.length - 1) {
        setCurrentIdx((i) => i + 1);
      } else {
        router.push("/thank-you");
      }
    } catch (e: any) {
      setError(e.message || "Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!profile) return null;
  if (loadingSamples) {
    return (
      <main className="min-h-screen bg-[#0A0E1A] text-white flex items-center justify-center">
        <div className="text-white/40 font-mono tracking-widest text-sm animate-pulse">
          LOADING SAMPLES...
        </div>
      </main>
    );
  }
  if (!sample) return null;

  const isRTL = sample.lang === "ar";

  return (
    <main className="min-h-screen bg-[#0A0E1A] text-white">
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,212,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      {/* Top progress bar */}
      <div className="fixed top-0 left-0 right-0 h-0.5 bg-white/5 z-50">
        <div
          className="h-full transition-all duration-500"
          style={{ width: `${progress}%`, backgroundColor: accent }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12">
        {/* Nav */}
        <div className="flex items-center justify-between mb-10">
          <button
            onClick={() => router.push("/evaluate")}
            className="text-white/30 hover:text-white/60 text-sm font-mono transition-colors"
          >
            ← Domains
          </button>
          <div className="flex items-center gap-3">
            <span className="text-white/30 text-xs font-mono">
              {currentIdx + 1} / {samples.length}
            </span>
            <span
              className="text-xs font-mono px-3 py-1 rounded-full border"
              style={{
                color: accent,
                borderColor: `${accent}40`,
                backgroundColor: `${accent}10`,
              }}
            >
              {DOMAIN_LABELS[domainKey]}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT — Q&A display */}
          <div className="space-y-5">
            {/* Query */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
              <div className="text-xs font-mono tracking-widest uppercase text-white/30 mb-3 flex items-center gap-2">
                <span style={{ color: accent }}>◈</span> Query
                <span className="ml-auto text-white/20 text-[10px] bg-white/5 px-2 py-0.5 rounded-full font-sans">
                  {sample.id}
                </span>
              </div>
              <p
                className={`text-white/90 text-sm leading-relaxed font-sans ${
                  isRTL ? "text-right" : ""
                }`}
                dir={isRTL ? "rtl" : "ltr"}
              >
                {sample.query}
              </p>
            </div>

            {/* Sources */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
              <div className="text-xs font-mono tracking-widest uppercase text-white/30 mb-3 flex items-center gap-2">
                <span style={{ color: accent }}>◈</span> Retrieved Sources
              </div>
              <div className="space-y-2">
                {sample.sources.map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="text-xs font-mono font-bold w-10 text-right shrink-0"
                      style={{
                        color:
                          s.score >= 70
                            ? "#4ade80"
                            : s.score >= 60
                            ? accent
                            : "#94a3b8",
                      }}
                    >
                      {s.score}%
                    </div>
                    <div className="flex-1 bg-white/5 rounded-lg overflow-hidden h-1.5">
                      <div
                        className="h-full rounded-lg transition-all"
                        style={{
                          width: `${s.score}%`,
                          backgroundColor:
                            s.score >= 70
                              ? "#4ade80"
                              : s.score >= 60
                              ? accent
                              : "#94a3b8",
                        }}
                      />
                    </div>
                    <div className="text-white/40 text-xs font-mono truncate max-w-[180px]">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Answer — with code block rendering */}
            <AnswerDisplay answer={sample.answer} isRTL={isRTL} accent={accent} />
          </div>

          <div className="space-y-5">
            {alreadyDone && !isEditing ? (
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 text-center flex flex-col items-center">
                <div className="text-4xl mb-4">✓</div>
                <p className="text-white/60 font-sans text-sm mb-6">
                  You&apos;ve already submitted an evaluation for this item.
                </p>
                <div className="flex items-center justify-center gap-4">
                  {currentIdx < samples.length - 1 && (
                    <button
                      onClick={() => setCurrentIdx((i) => i + 1)}
                      className="text-sm font-mono px-4 py-2 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
                      style={{ color: accent }}
                    >
                      Next Sample →
                    </button>
                  )}
                  <button 
                    onClick={handleEditToggle}
                    disabled={loadingPriorEval}
                    className="text-sm font-mono px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 hover:text-white transition-colors text-white/50"
                  >
                    {loadingPriorEval ? "Loading..." : "Edit your submission"}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
                  <div className="text-xs font-mono tracking-widest uppercase text-white/30 mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <span style={{ color: accent }}>◈</span> Evaluation Criteria
                    </div>
                    {isEditing && (
                      <button onClick={handleEditToggle} className="text-white/40 hover:text-white transition-colors">
                        Cancel Edit
                      </button>
                    )}
                  </div>
                  <div className="space-y-6">
                    {criteria.map((c) => (
                      <CriterionInput
                        key={c.key}
                        criterion={c}
                        value={scores[c.key] || 0}
                        accent={accent}
                        onChange={(v) =>
                          setScores({ ...scores, [c.key]: v })
                        }
                      />
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
                  <div className="text-xs font-mono tracking-widest uppercase text-white/30 mb-3 flex items-center gap-2">
                    <span style={{ color: accent }}>◈</span> Notes{" "}
                    <span className="text-white/20 normal-case font-sans">
                      (optional)
                    </span>
                  </div>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add any observations about this answer — hallucinations detected, specific issues, strengths..."
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/80 text-sm placeholder-white/20 focus:outline-none focus:border-white/20 transition-all font-sans resize-none"
                  />
                </div>

                {/* Submit */}
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-red-400 text-sm font-sans">
                    {error}
                  </div>
                )}
                <button
                  onClick={handleSubmit}
                  disabled={!allScored || submitting}
                  className={`w-full py-4 rounded-xl font-bold text-sm font-sans transition-all ${
                    allScored && !submitting
                      ? "text-[#0A0E1A] cursor-pointer"
                      : "bg-white/10 text-white/30 cursor-not-allowed"
                  }`}
                  style={
                    allScored && !submitting
                      ? { backgroundColor: accent }
                      : {}
                  }
                >
                  {submitting
                    ? "Submitting…"
                    : !allScored
                    ? `Score all ${criteria.length} criteria to continue`
                    : isEditing
                    ? "Update submission"
                    : currentIdx < samples.length - 1
                    ? "Submit & Next Sample →"
                    : "Submit Final Evaluation"}
                </button>
              </>
            )}

            {/* Navigation dots */}
            <div className="flex gap-2 justify-center pt-2">
              {samples.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentIdx(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === currentIdx
                      ? "w-6"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                  style={
                    i === currentIdx ? { backgroundColor: accent } : {}
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
