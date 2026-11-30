"use client";

import Link from "next/link";
import { Bot, Users, Crown, ArrowUpRight, Sparkles } from "lucide-react";

export default function DashboardPage() {
  const stats = [
    { label: "Status Akun", value: "Free Tier", icon: Crown },
    { label: "Grup Terhubung", value: "0 / 1 Grup", icon: Users },
    { label: "Request Hari Ini", value: "4 / 25", icon: Sparkles },
    { label: "Bot Utama Aktif", value: "3 Node Online", icon: Bot },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-1">
            PANEL PENGGUNA
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Dashboard Navigo
          </h1>
        </div>
        <div className="flex gap-2">
          <Link
            href="/invite"
            className="px-4 py-2 rounded-lg bg-[#6B8AFF] hover:bg-[#5A7BFA] text-slate-950 text-xs font-semibold transition-colors"
          >
            + Undang Bot ke Grup
          </Link>
          <Link
            href="/pricing"
            className="px-4 py-2 rounded-lg bg-white dark:bg-[#111522] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200"
          >
            Upgrade VIP
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-5"
            >
              <Icon className="w-4 h-4 text-[#5B7CFA] mb-3" />
              <div className="text-[11px] text-slate-500 mb-1">{s.label}</div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">
                {s.value}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-6">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
          Akses Cepat Layanan
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Pilih layanan Navigo untuk mengelola bot WhatsApp atau mencoba fitur tambahan.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { title: "Panduan JadiBot", desc: "Jalankan bot di nomor Anda sendiri", href: "/jadibot" },
            { title: "AI Video Upscaler", desc: "Tingkatkan resolusi video otomatis", href: "/upscaler" },
            { title: "Cek Bot Grup", desc: "Verifikasi status bot di grup WA", href: "/check-group" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="p-4 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-[#121726] dark:hover:bg-[#171E31] border border-slate-200/80 dark:border-slate-800 transition-colors flex items-start justify-between gap-2"
            >
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                  {item.title}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {item.desc}
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 flex-shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}