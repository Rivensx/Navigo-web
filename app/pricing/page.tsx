"use client";

import { CheckCircle2 } from "lucide-react";

export default function PricingPage() {
  const plans = [
    {
      name: "Gratis",
      price: "Rp 0",
      period: "/ selamanya",
      desc: "Cocok untuk mencoba fitur dasar bot di grup komunitas.",
      featured: false,
      features: [
        "25 limit perintah per hari",
        "Download TikTok, IG, YouTube standar",
        "Pembuat stiker statis & GIF",
        "Akses permainan grup standar",
      ],
      cta: "Mulai Gratis",
      href: "https://wa.me/6281234567890?text=.menu",
    },
    {
      name: "Premium VIP",
      price: "Rp 15.000",
      period: "/ bulan",
      desc: "Untuk pengguna aktif yang butuh kecepatan penuh tanpa antrean.",
      featured: true,
      features: [
        "Unlimited perintah harian",
        "Download media kualitas HD tanpa watermark",
        "Prioritas server utama (respon instan)",
        "Akses fitur AI & stiker HD",
      ],
      cta: "Pilih Paket VIP",
      href: "https://wa.me/6281234567890?text=.buyvip",
    },
    {
      name: "Sewa Bot Grup",
      price: "Rp 25.000",
      period: "/ bulan",
      desc: "Undang bot resmi Navigo ke grup Anda selama 30 hari penuh.",
      featured: false,
      features: [
        "Aktif 24/7 di 1 grup WhatsApp",
        "Anti-link, welcome & moderasi lengkap",
        "Semua member grup bisa pakai fitur bot",
        "Dukungan bantuan admin prioritas",
      ],
      cta: "Sewa Sekarang",
      href: "https://wa.me/6281234567890?text=.sewabot",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center mb-12">
        <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
          PAKET HARGA
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
          Pilih Paket Sesuai Kebutuhan
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Mulai gratis kapan saja atau tingkatkan ke VIP untuk akses tanpa batas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`rounded-xl bg-white/95 dark:bg-[#0D111C]/95 p-6 flex flex-col justify-between border ${
              p.featured
                ? "border-[#5B7CFA] shadow-[0_0_24px_-8px_rgba(91,124,250,0.4)]"
                : "border-slate-200 dark:border-slate-800/80"
            }`}
          >
            <div>
              <div className="text-xs font-semibold text-[#5B7CFA] mb-2">
                {p.name}
              </div>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-2xl font-black text-slate-900 dark:text-white">
                  {p.price}
                </span>
                <span className="text-xs text-slate-500">{p.period}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-5">
                {p.desc}
              </p>
              <ul className="space-y-2.5 mb-6 text-xs text-slate-700 dark:text-slate-300">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#5B7CFA] flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-2.5 rounded-lg text-center text-xs font-semibold transition-colors ${
                p.featured
                  ? "bg-[#6B8AFF] hover:bg-[#5A7BFA] text-slate-950"
                  : "bg-slate-100 hover:bg-slate-200 dark:bg-[#151A29] dark:hover:bg-[#1B2235] text-slate-900 dark:text-white"
              }`}
            >
              {p.cta}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}