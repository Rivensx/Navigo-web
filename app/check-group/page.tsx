"use client";

import { useState } from "react";
import { Bot, Search } from "lucide-react";

export default function CheckGroupPage() {
  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState(false);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setChecked(true);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center mb-8">
        <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
          STATUS GRUP
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
          Cek Bot Grup
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Masukkan JID grup atau link grup untuk memeriksa masa aktif bot Navigo.
        </p>
      </div>

      <form
        onSubmit={handleCheck}
        className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-6 space-y-4"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setChecked(false);
          }}
          placeholder="Contoh: 12036304xxxxxxx@g.us atau link grup"
          className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#090C14] border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#5B7CFA]"
          required
        />
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#6B8AFF] hover:bg-[#5A7BFA] text-slate-950 text-xs font-semibold cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" />
          <span>Periksa Status Grup</span>
        </button>

        {checked && (
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-[#090C14] border border-slate-200 dark:border-slate-800 flex items-center gap-3 text-xs">
            <Bot className="w-5 h-5 text-[#5B7CFA] flex-shrink-0" />
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">
                Belum Terdaftar di Database Publik
              </div>
              <div className="text-slate-500">
                Kirim perintah <code className="font-mono">.ceksewa</code> di dalam grup Anda untuk info detail.
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}