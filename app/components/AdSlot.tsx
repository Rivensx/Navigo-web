"use client";

import { useEffect, useRef } from "react";

interface AdSlotProps {
  slotId?: string;
  clientId?: string;
  label?: string;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({
  slotId,
  clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT,
  label = "IKLAN",
  className = "",
}: AdSlotProps) {
  const pushedRef = useRef(false);
  const hasAdSense = Boolean(clientId && slotId);

  useEffect(() => {
    if (!hasAdSense || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // Aman diabaikan jika script diblokir atau belum siap
    }
  }, [hasAdSense]);

  return (
    <aside
      aria-label="Advertisement"
      className={`rounded-xl bg-white/90 dark:bg-[#0D111C]/90 border border-slate-200/90 dark:border-slate-800/80 p-3 flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] font-semibold tracking-[0.14em] uppercase text-slate-400 dark:text-slate-500">
          {label}
        </span>
        <span className="text-[9px] text-slate-400 dark:text-slate-600">
          Google AdSense
        </span>
      </div>

      {hasAdSense ? (
        <div className="flex-1 flex items-center justify-center overflow-hidden min-h-[220px]">
          <ins
            className="adsbygoogle block w-full"
            data-ad-client={clientId}
            data-ad-slot={slotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      ) : (
        <div className="flex-1 rounded-lg border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50/70 dark:bg-[#090C14] p-4 flex flex-col items-center justify-center text-center min-h-[220px]">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#5B7CFA] mb-1.5">
            AdSense Slot Ready
          </span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
            Menunggu ID Client &amp; Slot
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            Isi NEXT_PUBLIC_ADSENSE_CLIENT dan slot ID di environment variable.
          </span>
        </div>
      )}
    </aside>
  );
}