"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { saveProfile, loadProfile, EvaluatorProfile } from "@/lib/api";
import { SAMPLES } from "@/lib/samples";

const ROLES = [
  "PhD Researcher",
  "Postdoctoral Researcher",
  "Professor",
  "Master's Student",
  "Research Engineer",
  "Data Scientist",
  "Legal Expert",
  "Other",
];

export default function Home() {
  const router = useRouter();
  const [form, setForm] = useState<EvaluatorProfile>({
    name: "",
    institution: "",
    email: "",
    role: "",
    language: "en",
  });
  const [errors, setErrors] = useState<Partial<EvaluatorProfile>>({});

  useEffect(() => {
    const saved = loadProfile();
    if (saved) setForm(saved);
  }, []);

  function validate() {
    const e: Partial<EvaluatorProfile> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.institution.trim()) e.institution = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Valid email required";
    if (!form.role) e.role = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    saveProfile(form);
    router.push("/evaluate");
  }

  return (
    <main className="min-h-screen bg-[#0A0E1A] text-white flex flex-col items-center justify-center px-4 py-16">
      {/* Background grid */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,212,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 bg-[#00D4FF]/10 border border-[#00D4FF]/20 rounded-full px-4 py-1.5 text-[#00D4FF] text-xs font-mono tracking-widest uppercase mb-6">
            RAG Evaluation Platform
          </div>
          <h1 className="font-serif text-5xl font-bold leading-tight mb-4">
            Evaluate the<br />
            <span className="text-[#00D4FF]">Chatbot Quality</span>
          </h1>
          <p className="text-white/50 text-sm leading-relaxed max-w-sm mx-auto font-sans">
            Assess multilingual RAG responses across Legal, NLP/AI, and Web Fallback domains using structured research criteria.
          </p>
        </div>

        {/* Form card */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
        >
          <h2 className="font-serif text-xl mb-6 text-white/90">
            Researcher Profile
          </h2>

          <div className="space-y-5">
            {/* Name */}
            <Field label="Full Name" error={errors.name}>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Dr. Amira Benali"
                className={inputClass(!!errors.name)}
              />
            </Field>

            {/* Institution */}
            <Field label="Institution" error={errors.institution}>
              <input
                type="text"
                value={form.institution}
                onChange={(e) =>
                  setForm({ ...form, institution: e.target.value })
                }
                placeholder="University of Algiers 1"
                className={inputClass(!!errors.institution)}
              />
            </Field>

            {/* Email */}
            <Field label="Email Address" error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="researcher@univ-alger.dz"
                className={inputClass(!!errors.email)}
              />
            </Field>

            {/* Role */}
            <Field label="Role" error={errors.role}>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className={inputClass(!!errors.role)}
              >
                <option value="">Select your role…</option>
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </Field>

            {/* Language */}
            <Field label="Preferred Language">
              <div className="flex gap-3">
                {(["en", "fr", "ar"] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setForm({ ...form, language: lang })}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-mono transition-all ${
                      form.language === lang
                        ? "bg-[#00D4FF] text-[#0A0E1A] font-bold"
                        : "bg-white/5 text-white/50 hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    {lang === "en" ? "English" : lang === "fr" ? "Français" : "العربية"}
                  </button>
                ))}
              </div>
            </Field>
          </div>

          <button
            type="submit"
            className="mt-8 w-full bg-[#00D4FF] hover:bg-[#00B8E0] text-[#0A0E1A] font-bold py-3.5 rounded-xl transition-all font-sans tracking-wide text-sm"
          >
            Start Evaluation →
          </button>
        </form>

        {/* Stats row */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          {[
            { value: "13", label: "Criteria" },
            { value: String(SAMPLES.length), label: "Q&A Samples" },
            { value: "3", label: "Domains" },
          ].map((s) => (
            <div
              key={s.label}
              className="text-center bg-white/[0.02] border border-white/5 rounded-xl p-4"
            >
              <div className="text-2xl font-mono text-[#00D4FF] font-bold">
                {s.value}
              </div>
              <div className="text-white/40 text-xs mt-1 font-sans">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-mono tracking-widest text-white/40 uppercase mb-2">
        {label}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1 font-sans">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full bg-white/5 border ${
    hasError ? "border-red-500/50" : "border-white/10"
  } rounded-lg px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 focus:bg-white/8 transition-all font-sans`;
}
