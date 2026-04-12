"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { DOMAIN_LABELS, Domain } from "@/lib/criteria";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface Source {
  label: string;
  score: number;
}

interface SampleData {
  id: string;
  domain: string;
  lang: string;
  query: string;
  sources: Source[];
  answer: string;
}

const DOMAIN_ICONS: Record<string, string> = {
  legal: "⚖",
  nlp_ai: "🧠",
  web_fallback: "🌐",
};

const ACCENT_COLORS: Record<string, string> = {
  legal: "#F59E0B",
  nlp_ai: "#00D4FF",
  web_fallback: "#A78BFA",
};

export default function AdminPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [samples, setSamples] = useState<SampleData[]>([]);
  const [evaluations, setEvaluations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterDomain, setFilterDomain] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"samples" | "evaluations">("samples");
  const [viewingEvaluation, setViewingEvaluation] = useState<any | null>(null);

  // Form state
  const [formData, setFormData] = useState<{
    id: string;
    domain: string;
    lang: string;
    query: string;
    answer: string;
    sourcesRaw: string;
  }>({
    id: "",
    domain: "legal",
    lang: "en",
    query: "",
    answer: "",
    sourcesRaw: "",
  });

  const fetchSamples = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_URL}/api/admin/samples?password=${encodeURIComponent(password)}`
      );
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setSamples(data.samples || []);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [password]);

  const fetchEvaluations = useCallback(async () => {
    try {
      const res = await fetch(
        `${API_URL}/api/admin/evaluations?password=${encodeURIComponent(password)}`
      );
      if (!res.ok) throw new Error("Failed to fetch evaluations");
      const data = await res.json();
      setEvaluations(data.evaluations || []);
    } catch (e: any) {
      console.error(e.message);
    }
  }, [password]);

  async function handleLogin() {
    setError("");
    try {
      const res = await fetch(
        `${API_URL}/api/admin/samples?password=${encodeURIComponent(password)}`
      );
      if (res.status === 401) {
        setError("Invalid password");
        return;
      }
      if (!res.ok) throw new Error("Connection failed");
      const data = await res.json();
      setSamples(data.samples || []);
      setAuthed(true);
      fetchEvaluations();
    } catch (e: any) {
      setError(e.message || "Could not connect to backend");
    }
  }

  function resetForm() {
    setFormData({
      id: "",
      domain: "legal",
      lang: "en",
      query: "",
      answer: "",
      sourcesRaw: "",
    });
    setEditingId(null);
    setShowAdd(false);
  }

  function startEdit(sample: SampleData) {
    setFormData({
      id: sample.id,
      domain: sample.domain,
      lang: sample.lang,
      query: sample.query,
      answer: sample.answer,
      sourcesRaw: sample.sources
        .map((s) => `${s.label} ${s.score}%`)
        .join("\n"),
    });
    setEditingId(sample.id);
    setShowAdd(true);
  }

  function parseSources(raw: string): Source[] {
    return raw
      .split("\n")
      .filter((l) => l.trim())
      .map((line) => {
        const match = line.match(/^(.+?)\s+(\d+)%?$/);
        if (match) {
          return { label: match[1].trim(), score: parseInt(match[2]) };
        }
        return { label: line.trim(), score: 50 };
      });
  }

  async function handleSave() {
    setError("");
    const sources = parseSources(formData.sourcesRaw);
    const payload = {
      id: formData.id || undefined,
      domain: formData.domain,
      lang: formData.lang,
      query: formData.query,
      sources,
      answer: formData.answer,
    };

    try {
      const url = editingId
        ? `${API_URL}/api/admin/samples/${editingId}?password=${encodeURIComponent(password)}`
        : `${API_URL}/api/admin/samples?password=${encodeURIComponent(password)}`;
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.text();
        throw new Error(err);
      }
      resetForm();
      fetchSamples();
    } catch (e: any) {
      setError(e.message || "Save failed");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm(`Delete sample "${id}"?`)) return;
    try {
      const res = await fetch(
        `${API_URL}/api/admin/samples/${id}?password=${encodeURIComponent(password)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Delete failed");
      fetchSamples();
    } catch (e: any) {
      setError(e.message);
    }
  }

  const filteredSamples =
    filterDomain === "all"
      ? samples
      : samples.filter((s) => s.domain === filterDomain);

  // ─── Login Screen ──────────────────────────────────────────────
  if (!authed) {
    return (
      <main className="min-h-screen bg-[#0A0E1A] text-white flex items-center justify-center px-4">
        <div className="fixed inset-0 bg-[linear-gradient(rgba(0,212,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
        <div className="relative z-10 w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-[#00D4FF]/10 border border-[#00D4FF]/20 rounded-full px-4 py-1.5 text-[#00D4FF] text-xs font-mono tracking-widest uppercase mb-4">
              Admin Panel
            </div>
            <h1 className="font-serif text-3xl font-bold mb-2">
              Q&A Management
            </h1>
            <p className="text-white/40 text-sm font-sans">
              Add, edit, or remove evaluation samples
            </p>
          </div>
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
            <label className="block text-xs font-mono tracking-widest text-white/40 uppercase mb-2">
              Admin Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              placeholder="Enter admin password"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 transition-all font-sans mb-4"
            />
            {error && (
              <p className="text-red-400 text-xs mb-3 font-sans">{error}</p>
            )}
            <button
              onClick={handleLogin}
              className="w-full bg-[#00D4FF] hover:bg-[#00B8E0] text-[#0A0E1A] font-bold py-3 rounded-xl transition-all text-sm font-sans"
            >
              Login →
            </button>
          </div>
          <button
            onClick={() => router.push("/")}
            className="block mx-auto mt-6 text-white/30 hover:text-white/60 text-sm font-mono transition-colors"
          >
            ← Back to Home
          </button>
        </div>
      </main>
    );
  }

  // ─── Admin Dashboard ───────────────────────────────────────────
  return (
    <main className="min-h-screen bg-[#0A0E1A] text-white">
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,212,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <button
                onClick={() => router.push("/")}
                className="text-white/30 hover:text-white/60 text-sm font-mono transition-colors"
              >
                ← Home
              </button>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-[#00D4FF]/40 bg-[#00D4FF]/10 text-[#00D4FF]">
                Admin
              </span>
            </div>
            <h1 className="font-serif text-3xl font-bold">
              Q&A Sample Manager
            </h1>
            <p className="text-white/40 text-sm font-sans mt-1">
              {samples.length} samples across 3 domains
            </p>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowAdd(true);
            }}
            className="bg-[#00D4FF] hover:bg-[#00B8E0] text-[#0A0E1A] font-bold px-6 py-3 rounded-xl text-sm font-sans transition-colors flex items-center gap-2"
          >
            <span className="text-lg">+</span> Add Sample
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10 mb-8">
          <button
            onClick={() => setActiveTab("samples")}
            className={`px-6 py-3 text-sm font-mono tracking-widest transition-colors border-b-2 ${
              activeTab === "samples"
                ? "border-[#00D4FF] text-[#00D4FF]"
                : "border-transparent text-white/40 hover:text-white/80"
            }`}
          >
            SAMPLES MANAGER
          </button>
          <button
            onClick={() => setActiveTab("evaluations")}
            className={`px-6 py-3 text-sm font-mono tracking-widest transition-colors border-b-2 ${
              activeTab === "evaluations"
                ? "border-[#00D4FF] text-[#00D4FF]"
                : "border-transparent text-white/40 hover:text-white/80"
            }`}
          >
            EVALUATIONS DASHBOARD
          </button>
        </div>

        {activeTab === "samples" && (
          <>
            {/* Domain filter */}
        <div className="flex gap-3 mb-6">
          {["all", "legal", "nlp_ai", "web_fallback"].map((d) => (
            <button
              key={d}
              onClick={() => setFilterDomain(d)}
              className={`px-4 py-2 rounded-lg text-xs font-mono transition-all border ${
                filterDomain === d
                  ? "border-[#00D4FF]/40 bg-[#00D4FF]/10 text-[#00D4FF]"
                  : "border-white/10 text-white/40 hover:text-white/60 hover:border-white/20"
              }`}
            >
              {d === "all" ? "All" : `${DOMAIN_ICONS[d]} ${d === "nlp_ai" ? "NLP/AI" : d === "web_fallback" ? "Web" : "Legal"}`}
            </button>
          ))}
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-red-400 text-sm font-sans mb-6">
            {error}
          </div>
        )}

        {/* Add/Edit Modal */}
        {showAdd && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
            <div className="bg-[#0D1117] border border-white/10 rounded-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-xl font-bold">
                  {editingId ? `Edit: ${editingId}` : "Add New Sample"}
                </h2>
                <button
                  onClick={resetForm}
                  className="text-white/30 hover:text-white/60 text-lg transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-5">
                {/* ID & Domain & Lang row */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-mono tracking-widest text-white/40 uppercase mb-2">
                      ID
                    </label>
                    <input
                      value={formData.id}
                      onChange={(e) =>
                        setFormData({ ...formData, id: e.target.value })
                      }
                      placeholder="auto"
                      disabled={!!editingId}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 transition-all font-mono disabled:opacity-50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono tracking-widest text-white/40 uppercase mb-2">
                      Domain
                    </label>
                    <select
                      value={formData.domain}
                      onChange={(e) =>
                        setFormData({ ...formData, domain: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#00D4FF]/50 transition-all font-sans"
                    >
                      <option value="legal">⚖ Legal</option>
                      <option value="nlp_ai">🧠 NLP/AI</option>
                      <option value="web_fallback">🌐 Web Fallback</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono tracking-widest text-white/40 uppercase mb-2">
                      Language
                    </label>
                    <select
                      value={formData.lang}
                      onChange={(e) =>
                        setFormData({ ...formData, lang: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#00D4FF]/50 transition-all font-sans"
                    >
                      <option value="en">English</option>
                      <option value="fr">Français</option>
                      <option value="ar">العربية</option>
                    </select>
                  </div>
                </div>

                {/* Query */}
                <div>
                  <label className="block text-xs font-mono tracking-widest text-white/40 uppercase mb-2">
                    Query
                  </label>
                  <textarea
                    value={formData.query}
                    onChange={(e) =>
                      setFormData({ ...formData, query: e.target.value })
                    }
                    rows={3}
                    placeholder="The question asked to the chatbot..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/80 text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 transition-all font-sans resize-none"
                  />
                </div>

                {/* Sources */}
                <div>
                  <label className="block text-xs font-mono tracking-widest text-white/40 uppercase mb-2">
                    Sources{" "}
                    <span className="normal-case text-white/20 font-sans">
                      (one per line: label score%)
                    </span>
                  </label>
                  <textarea
                    value={formData.sourcesRaw}
                    onChange={(e) =>
                      setFormData({ ...formData, sourcesRaw: e.target.value })
                    }
                    rows={4}
                    placeholder={`document name (Part 1) 66%\nother doc (Part 2) 59%`}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/80 text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 transition-all font-mono resize-none"
                  />
                </div>

                {/* Answer */}
                <div>
                  <label className="block text-xs font-mono tracking-widest text-white/40 uppercase mb-2">
                    Answer{" "}
                    <span className="normal-case text-white/20 font-sans">
                      (supports ```lang code blocks```)
                    </span>
                  </label>
                  <textarea
                    value={formData.answer}
                    onChange={(e) =>
                      setFormData({ ...formData, answer: e.target.value })
                    }
                    rows={8}
                    placeholder="The chatbot's answer..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/80 text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 transition-all font-mono resize-none"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleSave}
                    className="flex-1 bg-[#00D4FF] hover:bg-[#00B8E0] text-[#0A0E1A] font-bold py-3 rounded-xl transition-all text-sm font-sans"
                  >
                    {editingId ? "Update Sample" : "Create Sample"}
                  </button>
                  <button
                    onClick={resetForm}
                    className="px-6 py-3 bg-white/5 border border-white/10 text-white/60 rounded-xl text-sm font-sans hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Samples list */}
        {loading ? (
          <div className="text-center py-20 text-white/40 font-mono text-sm">
            Loading...
          </div>
        ) : filteredSamples.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">📭</div>
            <p className="text-white/40 font-sans text-sm">
              No samples found{filterDomain !== "all" ? ` in ${filterDomain}` : ""}.
              Backend samples are stored separately from frontend defaults.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredSamples.map((s) => {
              const accent = ACCENT_COLORS[s.domain] || "#00D4FF";
              return (
                <div
                  key={s.id}
                  className="bg-white/[0.03] border border-white/10 rounded-xl p-5 group hover:border-white/20 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="text-xs font-mono px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: `${accent}15`,
                            color: accent,
                          }}
                        >
                          {DOMAIN_ICONS[s.domain]} {s.id}
                        </span>
                        <span className="text-white/20 text-xs font-mono">
                          {s.lang.toUpperCase()}
                        </span>
                        <span className="text-white/20 text-xs font-mono">
                          {s.sources.length} sources
                        </span>
                      </div>
                      <p className="text-white/70 text-sm font-sans truncate mb-1">
                        <span className="text-white/30 text-xs mr-2">Q:</span>
                        {s.query}
                      </p>
                      <p className="text-white/40 text-xs font-sans truncate">
                        <span className="text-white/20 text-xs mr-2">A:</span>
                        {s.answer.slice(0, 120)}...
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => startEdit(s)}
                        className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-mono text-white/50 hover:text-white/80 hover:border-white/20 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-lg text-xs font-mono text-red-400 hover:bg-red-500/20 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
          </>
        )}

        {activeTab === "evaluations" && (
          <div className="overflow-x-auto bg-white/[0.03] border border-white/10 rounded-xl">
            <table className="w-full text-left text-sm font-sans">
              <thead className="bg-white/5 border-b border-white/10 text-xs font-mono tracking-widest text-white/50">
                <tr>
                  <th className="px-6 py-4">ID / Domain</th>
                  <th className="px-6 py-4">Evaluator</th>
                  <th className="px-6 py-4">Scores</th>
                  <th className="px-6 py-4">Notes</th>
                  <th className="px-6 py-4 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {evaluations.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-white/40">
                      No evaluations collected yet.
                    </td>
                  </tr>
                ) : (
                  evaluations.map((ev, i) => (
                    <tr 
                      key={i} 
                      onClick={() => setViewingEvaluation(ev)}
                      className="hover:bg-white/[0.05] transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4 break-all min-w-[150px]">
                        <div className="font-mono text-[#00D4FF] mb-1">{ev.item_id}</div>
                        <div className="text-xs text-white/40 uppercase">{ev.domain}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-white/90 font-medium">{ev.evaluator?.name || "Unknown"}</div>
                        <div className="text-xs text-white/40 mb-1">{ev.evaluator?.role}</div>
                        <div className="text-xs text-white/40 hidden md:block">{ev.evaluator?.institution}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2 max-w-[200px]">
                          {Object.entries(ev.scores || {}).map(([key, score]) => (
                            <span key={key} className="text-xs font-mono bg-white/5 px-2 py-1 rounded">
                              {key}: <strong className="text-white">{score as number}/5</strong>
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-white/50 max-w-[250px] truncate">
                        {ev.notes || "-"}
                      </td>
                      <td className="px-6 py-4 text-right text-white/40 font-mono text-xs whitespace-nowrap">
                        {new Date(ev.submitted_at).toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* View Evaluation Full Result Modal */}
      {viewingEvaluation && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-[#0D1117] border border-white/10 rounded-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
              <div>
                <p className="text-[#00D4FF] text-xs font-mono tracking-widest uppercase mb-1">RAG Evaluation Platform</p>
                <h2 className="font-serif text-2xl font-bold">Evaluation Details</h2>
              </div>
              <button
                onClick={() => setViewingEvaluation(null)}
                className="text-white/30 hover:text-white/60 text-2xl transition-colors p-2"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#00D4FF]"></div>
                <p className="text-xs font-mono text-white/40 tracking-widest uppercase mb-3">Evaluator</p>
                <p className="text-white font-medium text-lg mb-1">{viewingEvaluation.evaluator?.name || "Unknown"} <span className="text-white/40 text-sm font-normal">— {viewingEvaluation.evaluator?.role}</span></p>
                <p className="text-white/60 text-sm mb-1">{viewingEvaluation.evaluator?.institution}</p>
                <p className="text-[#00D4FF] text-sm font-mono mt-2">{viewingEvaluation.evaluator?.email} <span className="text-white/30 mx-2">|</span> LANG: {viewingEvaluation.evaluator?.language?.toUpperCase()}</p>
              </div>

              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5">
                <p className="text-xs font-mono text-white/40 tracking-widest uppercase mb-3">Item context</p>
                <p className="text-white font-mono text-lg mb-2">{viewingEvaluation.item_id} <span className="text-[#F59E0B] text-sm font-sans ml-2">{viewingEvaluation.domain?.toUpperCase()}</span></p>
                <p className="text-white/40 text-sm font-mono">{new Date(viewingEvaluation.submitted_at).toLocaleString()}</p>
              </div>

              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5">
                <p className="text-xs font-mono text-white/40 tracking-widest uppercase mb-3">
                  Overall Scores — AVG {
                    viewingEvaluation.scores && Object.keys(viewingEvaluation.scores).length > 0
                      ? (Object.values(viewingEvaluation.scores).reduce((a: any, b: any) => a + b, 0) as number / Object.keys(viewingEvaluation.scores).length).toFixed(1)
                      : "0.0"
                  }/5
                </p>
                <div className="space-y-2 mt-4">
                  {Object.entries(viewingEvaluation.scores || {}).map(([key, score]) => (
                    <div key={key} className="flex justify-between items-center py-2.5 border-b border-white/5 last:border-0">
                      <span className="text-white/80 font-mono text-sm capitalize">{key.replace(/_/g, ' ')}</span>
                      <span className="bg-[#00D4FF]/10 text-[#00D4FF] px-3 py-1 rounded-full font-mono text-xs font-bold">
                        {score as number} / 5
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {viewingEvaluation.notes && (
                <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5">
                  <p className="text-xs font-mono text-white/40 tracking-widest uppercase mb-3">Feedback Notes</p>
                  <p className="text-white/80 text-sm leading-relaxed whitespace-pre-wrap">{viewingEvaluation.notes}</p>
                </div>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setViewingEvaluation(null)}
                className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-lg font-sans text-sm transition-colors"
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
