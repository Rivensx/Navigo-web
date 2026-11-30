"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Download,
  Sticker,
  Users,
  Gamepad2,
  Copy,
  Check,
  ChevronDown,
  LayoutDashboard,
  ExternalLink,
} from "lucide-react";
import { useApp } from "./context/AppContext";

function FeatureIcon({ kind }: { kind: string }) {
  switch (kind) {
    case "download":
      return <Download className="w-4 h-4 text-[#4F6EF7] dark:text-[#7A92FA]" />;
    case "sticker":
      return <Sticker className="w-4 h-4 text-[#4F6EF7] dark:text-[#7A92FA]" />;
    case "group":
      return <Users className="w-4 h-4 text-[#4F6EF7] dark:text-[#7A92FA]" />;
    default:
      return <Gamepad2 className="w-4 h-4 text-[#4F6EF7] dark:text-[#7A92FA]" />;
  }
}

export default function HomePage() {
  const { lang } = useApp();
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleCopyCommand = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      setTimeout(() => setCopiedCmd((prev) => (prev === cmd ? null : prev)), 2000);
    } catch {
      setCopiedCmd(null);
    }
  };

  const steps =
    lang === "id"
      ? [
          {
            num: "01.",
            title: "Langkah 1: Bergabung dengan Channel",
            desc: 'Klik tombol "Gabung Channel" di atas untuk masuk ke saluran WhatsApp resmi Navigo.',
          },
          {
            num: "02.",
            title: "Langkah 2: Undang Bot ke Grup Anda",
            desc: "Gunakan perintah .join <link grup> di dalam grup Navigo (akses via Dashboard) untuk mengundang bot Navigo ke grup WhatsApp Anda.",
          },
          {
            num: "03.",
            title: "Langkah 3: Perhatikan Batas Anggota",
            desc: "Pastikan grup WhatsApp Anda memiliki minimal 15 anggota agar bot dapat bekerja dengan optimal.",
          },
        ]
      : [
          {
            num: "01.",
            title: "Step 1: Join the Channel",
            desc: 'Click "Join Channel" above to enter the official Navigo WhatsApp channel.',
          },
          {
            num: "02.",
            title: "Step 2: Invite Bot to Your Group",
            desc: "Use .join <group link> inside the Navigo group (via Dashboard) to invite Navigo to your WhatsApp group.",
          },
          {
            num: "03.",
            title: "Step 3: Check Member Limit",
            desc: "Ensure your WhatsApp group has at least 15 members so the bot works optimally.",
          },
        ];

  const features =
    lang === "id"
      ? [
          {
            key: "download",
            title: "Download Media Sosial",
            desc: "Unduh video dan gambar dari TikTok, Instagram, YouTube, dan platform media sosial lainnya dengan cepat dan mudah.",
            commands: [".tiktok <url>", ".instagram <url>", ".youtube <url>"],
          },
          {
            key: "sticker",
            title: "Buat Stiker WhatsApp",
            desc: "Ubah foto atau video menjadi stiker WhatsApp kustom dengan dukungan fitur crop dan edit yang mudah digunakan.",
            commands: [".sticker", ".stickergif"],
          },
          {
            key: "group",
            title: "Kelola Grup WhatsApp",
            desc: "Kelola grup WhatsApp Anda dengan fitur moderasi lengkap: kick member, promote/demote admin, dan berbagai fitur administrasi lainnya.",
            commands: [".kick @user", ".promote @user", ".demote @user"],
          },
          {
            key: "games",
            title: "Permainan Interaktif",
            desc: "Mainkan berbagai permainan seru langsung di WhatsApp: Tebak gambar, kuis pengetahuan, tebak kata, dan masih banyak lagi permainan menarik.",
            commands: [".tebakgambar", ".kuis", ".tebakkata"],
          },
        ]
      : [
          {
            key: "download",
            title: "Social Media Downloader",
            desc: "Download videos and images from TikTok, Instagram, YouTube, and other platforms quickly and easily.",
            commands: [".tiktok <url>", ".instagram <url>", ".youtube <url>"],
          },
          {
            key: "sticker",
            title: "WhatsApp Sticker Maker",
            desc: "Turn photos or videos into custom WhatsApp stickers with easy crop and edit support.",
            commands: [".sticker", ".stickergif"],
          },
          {
            key: "group",
            title: "WhatsApp Group Management",
            desc: "Manage your WhatsApp group with full moderation tools: kick members, promote/demote admins, and more.",
            commands: [".kick @user", ".promote @user", ".demote @user"],
          },
          {
            key: "games",
            title: "Interactive Games",
            desc: "Play fun games directly in WhatsApp: picture guess, trivia quiz, word guess, and more.",
            commands: [".tebakgambar", ".kuis", ".tebakkata"],
          },
        ];

  const faqs =
    lang === "id"
      ? [
          {
            q: "Bagaimana cara menambahkan bot Navigo ke grup WhatsApp saya?",
            a: "Buka Dashboard atau masuk ke saluran/grup resmi Navigo, lalu kirim perintah .join <link grup> dengan grup yang memenuhi syarat.",
          },
          {
            q: "Apakah bot Navigo benar-benar gratis?",
            a: "Ya, fitur dasar seperti download media sosial, buat stiker, dan permainan grup tersedia gratis. Tersedia juga Paket Harga untuk limit lebih besar.",
          },
          {
            q: "Berapa batas minimal anggota grup agar bot bisa bekerja?",
            a: "Grup WhatsApp minimal memiliki 15 anggota agar bot dapat aktif dan berjalan stabil.",
          },
          {
            q: "Fitur apa saja yang tersedia di bot Navigo?",
            a: "Tersedia pengunduh TikTok, Instagram, YouTube, pembuat stiker statis & animasi, manajemen admin grup, dan permainan interaktif.",
          },
          {
            q: "Bagaimana cara melihat daftar lengkap semua perintah bot?",
            a: "Kirim perintah .menu pada chat pribadi dengan bot atau di dalam grup tempat bot berada.",
          },
          {
            q: "Bot tidak merespons perintah saya, kenapa?",
            a: "Pastikan format perintah benar, grup memenuhi minimal anggota, atau cek status server di halaman Monitoring.",
          },
        ]
      : [
          {
            q: "How do I add Navigo bot to my WhatsApp group?",
            a: "Open Dashboard or join Navigo's official channel/group, then send .join <group link>.",
          },
          {
            q: "Is Navigo bot really free?",
            a: "Yes, core tools are free. Paid plans are also available for higher limits and extra features.",
          },
          {
            q: "What is the minimum group member requirement?",
            a: "Groups must have at least 15 members for the bot to operate smoothly.",
          },
          {
            q: "What features are available in Navigo bot?",
            a: "Social media downloaders, sticker maker, group administration, and interactive games.",
          },
          {
            q: "How do I view all available bot commands?",
            a: "Send .menu in private chat with the bot or inside your group.",
          },
          {
            q: "Why isn't the bot replying to my command?",
            a: "Verify the command format, group member count, or check server status on the Monitoring page.",
          },
        ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-16 pb-24 px-4 sm:px-6 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#4F6EF7]/10 dark:bg-[#121829] border border-[#4F6EF7]/25 dark:border-[#253252] text-[10px] font-semibold tracking-[0.14em] uppercase text-[#4F6EF7] dark:text-[#7A92FA] mb-6">
          {lang === "id"
            ? "BOT WHATSAPP MULTIFUNGSI & MUDAH"
            : "MULTI-PURPOSE & EASY WHATSAPP BOT"}
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white mb-5 leading-[1.12]">
          {lang === "id" ? "Bot WhatsApp" : "WhatsApp Bot"}{" "}
          <span className="text-[#5B7CFA]">Navigo</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed mb-8">
          {lang === "id"
            ? "Bot WhatsApp multifungsi dengan fitur lengkap: unduhan media sosial, pembuat stiker, manajemen grup, dan berbagai permainan interaktif. Tersedia fitur gratis dan premium yang terjangkau!"
            : "Multi-purpose WhatsApp bot with complete features: social media downloads, sticker maker, group management, and interactive games. Free and affordable premium plans available!"}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#6B8AFF] hover:bg-[#5A7BFA] text-slate-950 text-xs sm:text-sm font-semibold transition-colors"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>{lang === "id" ? "Buka Dashboard" : "Open Dashboard"}</span>
          </Link>

          <a
            href="https://wa.me/6281234567890?text=.menu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-[#111522] dark:hover:bg-[#161C2E] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            <span>{lang === "id" ? "Gabung Channel" : "Join Channel"}</span>
          </a>

          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-[#111522] dark:hover:bg-[#161C2E] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium transition-colors"
          >
            <span>{lang === "id" ? "Paket Premium" : "Premium Plans"}</span>
          </Link>

          <a
            href="#cara-menggunakan"
            className="px-3 py-2.5 text-xs sm:text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
          >
            {lang === "id" ? "Jelajahi Fitur" : "Explore Features"}
          </a>
        </div>
      </section>

      {/* Cara Menggunakan Bot */}
      <section
        id="cara-menggunakan"
        className="py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full"
      >
        <div className="text-center mb-10">
          <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
            {lang === "id" ? "PANDUAN CEPAT" : "QUICK GUIDE"}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
            {lang === "id" ? "Cara Menggunakan Bot" : "How to Use the Bot"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {lang === "id"
              ? "Ikuti langkah mudah berikut untuk menambahkan Navigo ke grup WhatsApp Anda"
              : "Follow these simple steps to add Navigo to your WhatsApp group"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200/90 dark:border-slate-800/80 p-6"
            >
              <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-3">
                {step.num}
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Ringkasan Pesan Bot */}
      <section className="py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full">
        <div className="text-center mb-10">
          <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
            {lang === "id" ? "METRIK REALTIME" : "REALTIME METRICS"}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
            {lang === "id" ? "Ringkasan Pesan Bot" : "Bot Message Summary"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {lang === "id"
              ? "Bot telah mengirim pesan sebanyak 632.093 kali dalam 24 jam terakhir"
              : "The bot has sent 632,093 messages in the last 24 hours"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 p-6 border border-slate-200/90 dark:border-slate-800/80">
            <div className="text-[10px] font-semibold tracking-[0.12em] uppercase text-slate-500 mb-3">
              {lang === "id" ? "TOTAL PESAN (24J)" : "TOTAL MESSAGES (24H)"}
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              632.093
            </div>
          </div>

          <div className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 p-6 border border-slate-200/90 dark:border-slate-800/80">
            <div className="text-[10px] font-semibold tracking-[0.12em] uppercase text-slate-500 mb-3">
              {lang === "id" ? "RATA-RATA PER MENIT" : "AVERAGE PER MINUTE"}
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                439,0
              </span>
              <span className="text-xs text-slate-500">msg/min</span>
            </div>
          </div>

          <div className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 p-6 border border-[#4F6EF7]/70 shadow-[0_0_24px_-8px_rgba(79,110,247,0.35)]">
            <div className="text-[10px] font-semibold tracking-[0.12em] uppercase text-slate-500 mb-3">
              {lang === "id" ? "PUNCAK TRAFFIC" : "PEAK TRAFFIC"}
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                1.078
              </span>
              <span className="text-xs text-slate-500">
                {lang === "id" ? "msg/min (puncak)" : "msg/min (peak)"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Fitur Unggulan Bot */}
      <section
        id="fitur"
        className="py-16 px-4 sm:px-6 max-w-6xl mx-auto w-full"
      >
        <div className="text-center mb-10">
          <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
            {lang === "id" ? "FITUR UNGGULAN" : "KEY FEATURES"}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
            {lang === "id"
              ? "Fitur Unggulan Bot Navigo"
              : "Navigo Bot Highlight Features"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {lang === "id"
              ? "Berbagai fitur praktis dan interaktif untuk mendukung kebutuhan grup Anda"
              : "Practical and interactive tools to support your group needs"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((card) => (
            <div
              key={card.key}
              className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200/90 dark:border-slate-800/80 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#4F6EF7]/10 dark:bg-[#141C32] border border-[#4F6EF7]/20 dark:border-[#243254] flex items-center justify-center mb-4">
                  <FeatureIcon kind={card.key} />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {card.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/70">
                <div className="text-[9px] font-semibold tracking-[0.12em] uppercase text-slate-400 dark:text-slate-500 mb-2">
                  {lang === "id" ? "CONTOH PERINTAH:" : "EXAMPLE COMMANDS:"}
                </div>
                <div className="space-y-1.5">
                  {card.commands.map((cmd) => {
                    const isCopied = copiedCmd === cmd;
                    return (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => handleCopyCommand(cmd)}
                        className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-md bg-slate-50 hover:bg-slate-100 dark:bg-[#090C14] dark:hover:bg-[#121827] border border-slate-200/90 dark:border-slate-800/80 text-left transition-colors cursor-pointer group"
                      >
                        <code className="text-[11px] font-mono text-slate-700 dark:text-slate-300 truncate">
                          {cmd}
                        </code>
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 flex-shrink-0 ml-2" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300 flex-shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 max-w-4xl mx-auto w-full">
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
                  onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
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
      </section>
    </>
  );
}