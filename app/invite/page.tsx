"use client";

import { useState } from "react";
import { UserPlus, Copy, Check } from "lucide-react";

export default function InvitePage() {
  const [groupLink, setGroupLink] = useState("");
  const [copied, setCopied] = useState(false);

  const generatedCmd = groupLink.trim()
    ? `.join ${groupLink.trim()}`
    : ".join https://chat.whatsapp.com/kodegrupanda";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center mb-8">
        <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
          UNDANG BOT
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
          Tambahkan Navigo ke Grup WhatsApp
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Pastikan grup memiliki minimal 15 anggota dan tautan undangan grup aktif.
        </p>
      </div>

      <div className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-6 space-y-4">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
          Tautan Undangan Grup WhatsApp
        </label>
        <input
          type="url"
          value={groupLink}
          onChange={(e) => setGroupLink(e.target.value)}
          placeholder="https://chat.whatsapp.com/..."
          className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#090C14] border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#5B7CFA]"
        />

        <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#090C14] border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <code className="text-xs font-mono text-slate-700 dark:text-slate-300 truncate">
            {generatedCmd}
          </code>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#6B8AFF] text-slate-950 text-xs font-semibold cursor-pointer flex-shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Disalin" : "Salin"}</span>
          </button>
        </div>

        <a
          href={`https://wa.me/6281234567890?text=${encodeURIComponent(generatedCmd)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#6B8AFF] hover:bg-[#5A7BFA] text-slate-950 text-xs font-semibold transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          <span>Kirim Perintah ke Bot WhatsApp</span>
        </a>
      </div>
    </div>
  );
}