"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Captured UI Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md rounded-xl border border-red-500/20 bg-red-950/10 p-6">
        <AlertTriangle className="mx-auto mb-3 h-10 w-10 text-red-500" />
        <h2 className="text-lg font-semibold">Recovered From Unexpected Error</h2>
        <p className="mt-1 text-sm text-zinc-400">
          The interface safely isolated an error without crashing the application.
        </p>
        <button
          onClick={() => reset()}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200"
        >
          <RotateCcw className="h-4 w-4" /> Reset View
        </button>
      </div>
    </div>
  );
}
