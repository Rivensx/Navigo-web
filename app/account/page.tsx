"use client";

import { User } from "lucide-react";

export default function AccountPage() {
  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-16">
      <div className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-6 text-center">
        <div className="w-11 h-11 rounded-xl bg-[#5B7CFA]/15 text-[#5B7CFA] flex items-center justify-center mx-auto mb-4">
          <User className="w-5 h-5" />
        </div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
          Masuk ke Akun Navigo
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
          Kelola langganan VIP, sesi JadiBot, dan pengaturan grup WhatsApp Anda.
        </p>

        <button
          type="button"
          className="w-full py-2.5 px-4 rounded-lg bg-[#6B8AFF] hover:bg-[#5A7BFA] text-slate-950 text-xs font-semibold transition-colors cursor-pointer"
        >
          Lanjutkan dengan Google
        </button>
      </div>
    </div>
  );
}