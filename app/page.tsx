"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Download,
  Sticker,
  Shield,
  Gamepad2,
  UserPlus,
  Search,
  Sparkles,
  Server,
  MessageSquare,
  CheckCircle2,
  Copy,
  Check,
  ChevronDown,
  Zap,
  Globe,
  Cpu,
} from "lucide-react";
import { useApp } from "./context/AppContext";
import { AdSlot } from "./components/AdSlot";

const AD_SLOT_VERTICAL =
  process.env.NEXT_PUBLIC_AD_SLOT_VERTICAL || "9593691971";
const AD_SLOT_HORIZONTAL =
  process.env.NEXT_PUBLIC_AD_SLOT_HORIZONTAL || "1000886084";
const AD_SLOT_SQUARE =
  process.env.NEXT_PUBLIC_AD_SLOT_SQUARE || "6582057816";

export default function HomePage() {
  const { lang } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCopy = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 1500);
  };

  const features = [
    {
      icon: Download,
      title: lang === "id" ? "Unduhan Media Sosial" : "Social Media Downloader",
      desc:
        lang === "id"
          ? "Unduh video & foto TikTok, Instagram, YouTube, dan platform populer tanpa watermark dengan cepat."
          : "Download TikTok, Instagram, YouTube videos & photos without watermarks fast.",
    },
    {
      icon: Sticker,
      title: lang === "id" ? "Pembuat Stiker Instan" : "Instant Sticker Maker",
      desc:
        lang === "id"
          ? "Ubah gambar, foto, dan video pendek menjadi stiker statis maupun animasi langsung di chat."
          : "Turn images, photos, and short clips into static or animated stickers right in chat.",
    },
    {
      icon: Shield,
      title: lang === "id" ? "Moderasi & Keamanan Grup" : "Group Moderation & Guard",
      desc:
        lang === "id"
          ? "Anti-link, anti-spam, sambutan otomatis, dan manajemen admin agar grup tetap kondusif."
          : "Anti-link, anti-spam, auto-welcome, and admin controls to keep groups clean.",
    },
    {
      icon: Gamepad2,
      title: lang === "id" ? "Game & Hiburan Grup" : "Group Games & Fun",
      desc:
        lang === "id"
          ? "Ramaikan obrolan grup dengan kuis, tebak kata, suite, dan berbagai permainan seru."
          : "Liven up group chats with trivia, word guessing, rock-paper-scissors, and fun games.",
    },
    {
      icon: Server,
      title: lang === "id" ? "Self-Host / JadiBot" : "Self-Host / JadiBot",
      desc:
        lang === "id"
          ? "Hubungkan bot ke nomor atau server Anda sendiri dengan pairing code yang praktis."
          : "Link the bot to your own number or server using a simple pairing code.",
    },
    {
      icon: Sparkles,
      title: lang === "id" ? "AI & Utilitas Harian" : "AI & Daily Utilities",
      desc:
        lang === "id"
          ? "Bantuan AI, upscaler video, cek status grup, hingga utilitas praktis dalam satu bot."
          : "AI assistance, video upscaler, group status checker, and daily utilities in one bot.",
    },
  ];

  const commandGroups = [
    {
      id: "downloader",
      label: "Downloader",
      cmds: [".tiktok <url>", ".instagram <url>", ".youtube <url>"],
    },
    {
      id: "sticker",
      label: "Sticker",
      cmds: [".sticker", ".stickergif", ".toimg"],
    },
    {
      id: "group",
      label: "Group",
      cmds: [".antilink on/off", ".promote @user", ".demote @user"],
    },
    {
      id: "games",
      label: "Games",
      cmds: [".kuis", ".tebakkata", ".suit"],
    },
  ];

  const visibleCommandGroups =
    activeCategory === "all"
      ? commandGroups
      : commandGroups.filter((g) => g.id === activeCategory);

  const faqs =
    lang === "id"
      ? [
          {
            q: "Bagaimana cara menambahkan bot Navigo ke grup WhatsApp saya?",
            a: "Masuk ke halaman Undang Bot (/invite), masukkan link atau detail grup yang sesuai ketentuan, dan ikuti langkah pairing/undangan bot ke grup Anda.",
          },
          {
            q: "Apakah bot Navigo benar-benar gratis?",
            a: "Ya, Navigo menyediakan akses gratis dengan kuota harian dan fitur dasar. Untuk batas lebih tinggi serta fitur tambahan, tersedia paket VIP di halaman Harga.",
          },
          {
            q: "Berapa batas minimal anggota grup agar bot bisa bekerja?",
            a: "Disarankan grup memiliki jumlah anggota aktif yang wajar dan bukan grup kosong/spam agar fitur moderasi serta undangan bot berjalan lancar.",
          },
          {
            q: "Apa bedanya bot utama dengan fitur JadiBot / self-host?",
            a: "Bot utama langsung aktif di nomor resmi Navigo, sedangkan JadiBot memungkinkan Anda menjalankan sesi di nomor atau perangkat Anda sendiri sesuai panduan.",
          },
        ]
      : [
          {
            q: "How do I add Navigo bot to my WhatsApp group?",
            a: "Go to the Invite Bot page (/invite), provide your group details according to the requirements, and follow the steps to connect the bot.",
          },
          {
            q: "Is Navigo bot free to use?",
            a: "Yes, Navigo offers a free tier with daily limits and core features. You can upgrade to VIP on the Pricing page for higher limits and extras.",
          },
          {
            q: "What is the minimum member requirement for groups?",
            a: "Groups should have active members and avoid spam/empty setups so moderation and invite features work reliably.",
          },
          {
            q: "What is the difference between the main bot and JadiBot / self-host?",
            a: "The main bot runs on Navigo's official number, while JadiBot lets you run a session on your own number or setup following the guide.",
          },
        ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="pt-16 pb-16 px-4 sm:px-6 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5B7CFA]/10 border border-[#5B7CFA]/25 text-[#5B7CFA] text-[11px] font-semibold mb-6">
          <Zap className="w-3.5 h-3.5" />
          <span>
            {lang === "id"
              ? "WhatsApp Bot Multifungsi • Cepat & Stabil"
              : "Multi-Purpose WhatsApp Bot • Fast & Reliable"}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight mb-4">
          {lang === "id" ? (
            <>
              Kelola &amp; Ramaikan Grup WhatsApp dengan{" "}
              <span className="text-[#5B7CFA]">Navigo</span>
            </>
          ) : (
            <>
              Supercharge Your WhatsApp Groups with{" "}
              <span className="text-[#5B7CFA]">Navigo</span>
            </>
          )}
        </h1>

        <p className="text-xs sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-8">
          {lang === "id"
            ? "Satu bot WhatsApp untuk unduh media sosial tanpa watermark, buat stiker instan, moderasi grup otomatis, mini game, hingga dukungan self-host."
            : "One WhatsApp bot for watermark-free social media downloads, instant stickers, automated group moderation, mini games, and self-hosting."}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <Link
            href="/invite"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6B8AFF] hover:bg-[#5A7BFA] text-slate-950 text-xs sm:text-sm font-semibold transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>{lang === "id" ? "Undang ke Grup" : "Invite to Group"}</span>
          </Link>
          <Link
            href="/check-group"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white dark:bg-[#111522] hover:bg-slate-50 dark:hover:bg-[#161C2E] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-medium transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>{lang === "id" ? "Cek Grup" : "Check Group"}</span>
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white dark:bg-[#111522] hover:bg-slate-50 dark:hover:bg-[#161C2E] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-medium transition-colors"
          >
            <Sparkles className="w-4 h-4 text-[#5B7CFA]" />
            <span>{lang === "id" ? "Lihat Paket VIP" : "View VIP Plans"}</span>
          </Link>
        </div>

        {/* Quick Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          {[
            {
              icon: CheckCircle2,
              title: lang === "id" ? "Respon Cepat" : "Fast Response",
              desc:
                lang === "id"
                  ? "Eksekusi perintah ringan dan responsif di chat pribadi maupun grup."
                  : "Lightweight command handling for private chats and groups.",
            },
            {
              icon: Globe,
              title: lang === "id" ? "Dua Bahasa (ID / EN)" : "Bilingual (ID / EN)",
              desc:
                lang === "id"
                  ? "Antarmuka web dan pengalaman pengguna yang nyaman untuk bahasa Indonesia maupun Inggris."
                  : "Clean web experience supporting both Indonesian and English.",
            },
            {
              icon: Cpu,
              title: lang === "id" ? "Fleksibel & Terkelola" : "Flexible & Managed",
              desc:
                lang === "id"
                  ? "Pantau status layanan, kelola sesi, dan akses fitur tambahan lewat dashboard."
                  : "Monitor service status, manage sessions, and access tools via dashboard.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl bg-white/90 dark:bg-[#0D111C]/90 border border-slate-200 dark:border-slate-800/80 p-4"
              >
                <Icon className="w-4 h-4 text-[#5B7CFA] mb-2.5" />
                <div className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                  {item.title}
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-16 px-4 sm:px-6 max-w-5xl mx-auto border-t border-slate-200/70 dark:border-slate-800/60"
      >
        <div className="text-center mb-10">
          <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
            {lang === "id" ? "FITUR UNGGULAN" : "CORE FEATURES"}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
            {lang === "id"
              ? "Semua yang Dibutuhkan dalam Satu Bot"
              : "Everything You Need in One Bot"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            {lang === "id"
              ? "Dirancang agar mudah dipakai anggota maupun admin grup tanpa ribet."
              : "Built to be effortless for both everyday members and group admins."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-5"
              >
                <div className="w-9 h-9 rounded-lg bg-[#5B7CFA]/12 text-[#5B7CFA] flex items-center justify-center mb-3.5">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Commands Section */}
      <section
        id="commands"
        className="py-16 px-4 sm:px-6 max-w-5xl mx-auto border-t border-slate-200/70 dark:border-slate-800/60"
      >
        <div className="text-center mb-8">
          <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
            {lang === "id" ? "DAFTAR PERINTAH" : "COMMAND REFERENCE"}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
            {lang === "id" ? "Contoh Perintah Populer" : "Popular Commands"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {lang === "id"
              ? "Klik perintah untuk menyalinnya dengan cepat."
              : "Click any command to copy it quickly."}
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {[
            { id: "all", label: lang === "id" ? "Semua" : "All" },
            ...commandGroups.map((g) => ({ id: g.id, label: g.label })),
          ].map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#6B8AFF] text-slate-950"
                    : "bg-white dark:bg-[#111522] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-[#171E31]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleCommandGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-4"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white mb-3">
                <MessageSquare className="w-3.5 h-3.5 text-[#5B7CFA]" />
                <span>{group.label}</span>
              </div>
              <div className="space-y-2">
                {group.cmds.map((cmd) => {
                  const isCopied = copiedCmd === cmd;
                  return (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => handleCopy(cmd)}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-[#121726] dark:hover:bg-[#182034] border border-slate-200/80 dark:border-slate-800 text-left font-mono text-[11px] text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                    >
                      <span className="truncate">{cmd}</span>
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Unit B: Horizontal Banner Ad Slot */}
      <div className="px-4 sm:px-6 max-w-5xl mx-auto my-4">
        <AdSlot
          slotId={AD_SLOT_HORIZONTAL}
          variant="horizontal"
          label={lang === "id" ? "IKLAN" : "AD"}
        />
      </div>

      {/* FAQ Section + Unit A (Vertical) & Unit C (Square) Side Slots */}
      <section
        id="faq"
        className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full"
      >
        <div className="grid grid-cols-1 xl:grid-cols-[220px_minmax(0,1fr)_220px] gap-6 items-start">
          {/* Kiri: Unit A (Vertikal - 9593691971) */}
          <div className="hidden xl:block sticky top-24">
            <AdSlot
              slotId={AD_SLOT_VERTICAL}
              variant="vertical"
              label={lang === "id" ? "IKLAN" : "AD"}
            />
          </div>

          {/* Tengah: FAQ */}
          <div className="max-w-4xl mx-auto w-full">
            <div className="text-center mb-10">
              <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
                FAQ
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
                {lang === "id"
                  ? "Pertanyaan yang Sering Ditanyakan"
                  : "Frequently Asked Questions"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {lang === "id"
                  ? "Temukan jawaban untuk pertanyaan-pertanyaan umum tentang bot Navigo"
                  : "Find answers to common questions about Navigo bot"}
              </p>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800/80 divide-y divide-slate-200 dark:divide-slate-800/80">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaq((prev) => (prev === idx ? null : idx))
                      }
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-4 pr-8 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Kanan: Unit C (Persegi - 6582057816) */}
          <div className="hidden xl:block sticky top-24">
            <AdSlot
              slotId={AD_SLOT_SQUARE}
              variant="square"
              label={lang === "id" ? "IKLAN" : "AD"}
            />
          </div>
        </div>
      </section>
    </div>
  );
}