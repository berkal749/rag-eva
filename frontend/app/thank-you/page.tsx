"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { loadProfile } from "@/lib/api";

export default function ThankYouPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<{ name: string } | null>(null);

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
  }, []);

  return (
    <main className="min-h-screen bg-[#0A0E1A] text-white flex items-center justify-center px-4">
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,212,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      <div className="relative z-10 max-w-md text-center">
        <div className="w-20 h-20 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center text-4xl mx-auto mb-8">
          ✓
        </div>
        <h1 className="font-serif text-4xl font-bold mb-4">
          Evaluation Submitted
        </h1>
        <p className="text-white/50 font-sans text-sm leading-relaxed mb-8">
          {profile ? (
            <>
              Thank you, <span className="text-white/80">{profile.name}</span>.
              Your evaluation has been recorded and the research team will be notified.
            </>
          ) : (
            "Your evaluation has been recorded. Thank you for contributing."
          )}
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => router.push("/evaluate")}
            className="px-6 py-3 bg-[#00D4FF] text-[#0A0E1A] font-bold rounded-xl text-sm font-sans hover:bg-[#00B8E0] transition-colors"
          >
            Evaluate Another Domain
          </button>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 bg-white/5 border border-white/10 text-white/60 rounded-xl text-sm font-sans hover:bg-white/10 transition-colors"
          >
            Home
          </button>
        </div>
      </div>
    </main>
  );
}
