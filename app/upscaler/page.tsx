"use client";

import { useState } from "react";
import { Sparkles, Upload } from "lucide-react";

export default function UpscalerPage() {
  const [resolution, setResolution] = useState<"2x" | "4x">("2x");
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center mb-8">
        <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
          AI TOOLS
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
          AI Video Upscaler
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Pertajam video beresolusi rendah menjadi lebih jernih hingga 4x sebelum dikirim ke WhatsApp.
        </p>
      </div>

      <div className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-6 space-y-5">
        <label className="flex flex-col items-center justify-center border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center cursor-pointer hover:border-[#5B7CFA] transition-colors">
          <Upload className="w-6 h-6 text-[#5B7CFA] mb-2" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            {fileName ?? "Pilih file video (.mp4 / .mov)"}
          </span>
          <span className="text-[11px] text-slate-500 mt-1">Maksimal 50 MB</span>
          <input
            type="file"
            accept="video/*"
            className="hidden"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
          />
        </label>

        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Faktor Upscale
          </span>
          <div className="flex gap-2">
            {(["2x", "4x"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setResolution(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  resolution === r
                    ? "bg-[#6B8AFF] text-slate-950"
                    : "bg-slate-100 dark:bg-[#151A29] text-slate-600 dark:text-slate-300"
                }`}
              >
                {r} HD
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#6B8AFF] hover:bg-[#5A7BFA] text-slate-950 text-xs font-semibold cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Mulai Proses Upscale ({resolution})</span>
        </button>
      </div>
    </div>
  );
}