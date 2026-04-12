"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loadProfile } from "@/lib/api";
import { SAMPLES_BY_DOMAIN } from "@/lib/samples";

const DOMAINS = [
  {
    key: "legal",
    icon: "⚖",
    title: "Legal Evaluation",
    subtitle: "Algerian Law & Regulations",
    desc: "Assess answers about Algerian legislation, decrees, digital law, and data protection frameworks.",
    criteria: 5,
    samples: SAMPLES_BY_DOMAIN.legal.length,
    accentColor: "#F59E0B",
  },
  {
    key: "nlp_ai",
    icon: "🧠",
    title: "NLP / AI Evaluation",
    subtitle: "Arabic NLP & Large Language Models",
    desc: "Evaluate answers on transformer architectures, Arabic LLMs, RAG systems, and NLP research.",
    criteria: 5,
    samples: SAMPLES_BY_DOMAIN.nlp_ai.length,
    accentColor: "#00D4FF",
  },
  {
    key: "web_fallback",
    icon: "🌐",
    title: "Web Fallback Evaluation",
    subtitle: "Exa AI & Web Search Results",
    desc: "Judge answers retrieved via web search fallback — source credibility, justification, and technical validity.",
    criteria: 3,
    samples: SAMPLES_BY_DOMAIN.web_fallback.length,
    accentColor: "#A78BFA",
  },
];

export default function EvaluatePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<{ name: string } | null>(null);

  useEffect(() => {
    const p = loadProfile();
    if (!p) router.replace("/");
    else setProfile(p);
  }, [router]);

  if (!profile) return null;

  return (
    <main className="min-h-screen bg-[#0A0E1A] text-white px-4 py-16">
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,212,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <button
            onClick={() => router.push("/")}
            className="text-white/30 hover:text-white/60 text-sm font-mono mb-6 inline-flex items-center gap-2 transition-colors"
          >
            ← Back
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-[#00D4FF]/20 flex items-center justify-center text-[#00D4FF] text-xs font-mono">
              2
            </div>
            <span className="text-white/30 text-xs font-mono tracking-widest uppercase">
              Step 2 of 3
            </span>
          </div>
          <h1 className="font-serif text-4xl font-bold mb-2">
            Choose a Domain
          </h1>
          <p className="text-white/40 font-sans text-sm">
            Welcome, <span className="text-white/70">{profile.name}</span>. Select the evaluation domain to begin.
          </p>
        </div>

        {/* Domain cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DOMAINS.map((d) => (
            <div
              key={d.key}
              onClick={() => router.push(`/evaluate/${d.key}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && router.push(`/evaluate/${d.key}`)}
              className="group cursor-pointer text-left bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-white/20 rounded-2xl p-6 transition-all duration-200"
            >
              <div
                className="text-3xl mb-4 w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${d.accentColor}15` }}
              >
                {d.icon}
              </div>
              <h2 className="font-serif text-lg font-bold mb-1 group-hover:text-white transition-colors">
                {d.title}
              </h2>
              <p
                className="text-xs font-mono mb-3"
                style={{ color: d.accentColor }}
              >
                {d.subtitle}
              </p>
              <p className="text-white/40 text-xs leading-relaxed font-sans mb-5">
                {d.desc}
              </p>
              <div className="flex gap-4">
                <div className="text-center">
                  <div
                    className="text-lg font-mono font-bold"
                    style={{ color: d.accentColor }}
                  >
                    {d.criteria}
                  </div>
                  <div className="text-white/30 text-xs font-sans">criteria</div>
                </div>
                <div className="text-center">
                  <div
                    className="text-lg font-mono font-bold"
                    style={{ color: d.accentColor }}
                  >
                    {d.samples}
                  </div>
                  <div className="text-white/30 text-xs font-sans">samples</div>
                </div>
              </div>
              <div
                className="mt-5 text-xs font-mono flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: d.accentColor }}
              >
                Start evaluating →
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
