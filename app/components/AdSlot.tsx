"use client";

import { useEffect, useRef } from "react";

type AdVariant = "vertical" | "horizontal" | "square";

interface AdSlotProps {
  slotId?: string;
  clientId?: string;
  variant?: AdVariant;
  label?: string;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const VARIANT_HEIGHT: Record<AdVariant, string> = {
  vertical: "min-h-[420px]",
  horizontal: "min-h-[90px]",
  square: "min-h-[220px]",
};

export function AdSlot({
  slotId,
  clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ||
    "ca-pub-9513540267240989",
  variant = "square",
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

  if (!hasAdSense) return null;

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

      <div
        className={`flex-1 flex items-center justify-center overflow-hidden ${VARIANT_HEIGHT[variant]}`}
      >
        <ins
          className="adsbygoogle block w-full"
          data-ad-client={clientId}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}