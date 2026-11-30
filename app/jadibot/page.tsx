"use client";

import { useState } from "react";
import { Smartphone, KeyRound } from "lucide-react";

export default function JadiBotPage() {
  const [phone, setPhone] = useState("");
  const [pairingCode, setPairingCode] = useState<string | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setPairingCode("NVGO-2026");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center mb-10">
        <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
          SELF-HOST &amp; PAIRING CODE
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
          Panduan JadiBot Navigo
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Hubungkan nomor WhatsApp Anda sebagai client bot menggunakan Pairing Code tanpa scan QR.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {[
          { step: "01.", title: "Siapkan Nomor WA", desc: "Gunakan nomor WhatsApp aktif dengan awalan kode negara (mis. 62812xxxx)." },
          { step: "02.", title: "Minta Pairing Code", desc: "Masukkan nomor di bawah atau kirim perintah .jadibot di chat bot utama." },
          { step: "03.", title: "Tautkan Perangkat", desc: "Buka WhatsApp → Perangkat Tertaut → Tautkan dengan nomor telepon." },
        ].map((item) => (
          <div
            key={item.step}
            className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-5"
          >
            <div className="text-xs font-semibold text-slate-500 mb-2">{item.step}</div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{item.title}</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleGenerate}
        className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-6 space-y-4"
      >
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
          <Smartphone className="w-4 h-4 text-[#5B7CFA]" />
          <span>Simulasi Request Pairing Code</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="6281234567890"
            className="flex-1 px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#090C14] border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#5B7CFA]"
            required
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#6B8AFF] hover:bg-[#5A7BFA] text-slate-950 text-xs font-semibold cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Dapatkan Kode</span>
          </button>
        </div>

        {pairingCode && (
          <div className="p-4 rounded-lg bg-[#5B7CFA]/10 border border-[#5B7CFA]/30 text-center">
            <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">
              Contoh Pairing Code
            </div>
            <div className="text-xl font-mono font-black tracking-widest text-[#5B7CFA]">
              {pairingCode}
            </div>
          </div>
        )}
      </form>
    </div>
  );
}