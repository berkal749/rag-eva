"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0A0E1A] text-red-400 p-8 font-mono">
      <h2 className="text-3xl font-bold mb-6 text-white">Oops! A fatal error occurred</h2>
      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 max-w-4xl w-full">
        <p className="text-xl mb-4 font-bold">Error Message: {error.message}</p>
        <div className="text-sm bg-black/40 p-4 rounded-lg overflow-x-auto whitespace-pre-wrap">
          {error.stack}
        </div>
      </div>
      <button
        className="mt-8 px-6 py-3 bg-red-500 hover:bg-red-400 text-white rounded-lg font-bold"
        onClick={() => reset()}
      >
        Try Again
      </button>
    </div>
  );
}
