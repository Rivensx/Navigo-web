"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sun,
  Moon,
  Menu,
  X,
  Home,
  Download,
  MessageCircle,
  CreditCard,
  UserPlus,
  Bot,
  Smartphone,
  Sparkles,
  Activity,
  Shield,
  FileText,
  Users,
  List,
  History,
  Globe,
  User,
  Mail,
  LifeBuoy,
} from "lucide-react";
import { useApp } from "../context/AppContext";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { darkMode, toggleTheme, lang, setLang, drawerOpen, setDrawerOpen, year } =
    useApp();

  const utamaLinks = [
    {
      label: lang === "id" ? "Beranda" : "Home",
      href: "/",
      icon: Home,
    },
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: lang === "id" ? "Fitur Bot" : "Bot Features",
      href: "/#fitur",
      icon: Download,
    },
    {
      label: lang === "id" ? "Tanya Jawab" : "FAQ",
      href: "/#faq",
      icon: MessageCircle,
    },
  ];

  const layananLinks = [
    {
      label: lang === "id" ? "Paket Harga" : "Pricing Plans",
      href: "/pricing",
      icon: CreditCard,
    },
    {
      label: lang === "id" ? "Undang Bot" : "Invite Bot",
      href: "/invite",
      icon: UserPlus,
    },
    {
      label: lang === "id" ? "Cek Bot Grup" : "Check Group Bot",
      href: "/check-group",
      icon: Bot,
    },
    {
      label: lang === "id" ? "Panduan JadiBot" : "JadiBot Guide",
      href: "/jadibot",
      icon: Smartphone,
    },
    {
      label: "AI Video Upscaler",
      href: "/upscaler",
      icon: Sparkles,
    },
    {
      label: "Monitoring",
      href: "/monitoring",
      icon: Activity,
    },
  ];

  const informasiLinks = [
    {
      label: lang === "id" ? "Kebijakan Privasi" : "Privacy Policy",
      href: "/privacy",
      icon: Shield,
    },
    {
      label: lang === "id" ? "Ketentuan Layanan" : "Terms of Service",
      href: "/terms",
      icon: FileText,
    },
    {
      label: lang === "id" ? "Tentang Kami" : "About Us",
      href: "/about",
      icon: Users,
    },
    {
      label: "List Bot",
      href: "/bots",
      icon: List,
    },
    {
      label: "Changelog",
      href: "/changelog",
      icon: History,
    },
  ];

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return pathname === href;
  };

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-slate-900 dark:bg-[#07090F] dark:text-slate-100 flex flex-col font-sans antialiased transition-colors duration-300"
      style={{
        backgroundImage: darkMode
          ? "radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px)"
          : "radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full bg-[#F8FAFC]/85 dark:bg-[#07090F]/85 backdrop-blur-md border-b border-slate-200/70 dark:border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Left: Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#3B5BFF] via-[#6C7BFF] to-[#A855F7] flex items-center justify-center shadow-sm">
              <span className="w-3 h-3 rounded-full bg-[#07090F]" />
            </span>
            <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
              Navigo
            </span>
          </Link>

          {/* Right: Dashboard + ID/EN + Theme + Hamburger */}
          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-[#111522] dark:hover:bg-[#171D30] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#5B7CFA]" />
              <span>Dashboard</span>
            </Link>

            <div className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111522] border border-slate-200 dark:border-slate-800 text-xs font-medium">
              <button
                type="button"
                onClick={() => setLang("id")}
                className={`cursor-pointer transition-colors ${
                  lang === "id"
                    ? "text-slate-900 dark:text-white font-semibold"
                    : "text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
              >
                ID
              </button>
              <span className="mx-1.5 text-slate-300 dark:text-slate-600">/</span>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`cursor-pointer transition-colors ${
                  lang === "en"
                    ? "text-slate-900 dark:text-white font-semibold"
                    : "text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Sidebar Drawer (Right) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Drawer Panel */}
          <aside className="relative z-10 w-[300px] sm:w-[320px] h-full bg-white dark:bg-[#11141D] border-l border-slate-200 dark:border-slate-800/90 flex flex-col justify-between shadow-2xl">
            {/* Drawer Header */}
            <div className="px-5 pt-5 pb-4 flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800/60">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-2.5"
              >
                <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#3B5BFF] via-[#6C7BFF] to-[#A855F7] flex items-center justify-center">
                  <span className="w-3 h-3 rounded-full bg-[#11141D]" />
                </span>
                <span className="text-base font-bold text-slate-900 dark:text-white">
                  Navigo
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-7 h-7 rounded-md border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Scrollable Nav Sections */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
              {/* UTAMA */}
              <div>
                <div className="px-3 mb-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-400 dark:text-slate-500">
                  {lang === "id" ? "UTAMA" : "MAIN"}
                </div>
                <nav className="space-y-1">
                  {utamaLinks.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          active
                            ? "bg-[#4F6EF7]/12 dark:bg-[#1B2234] text-[#4F6EF7] dark:text-[#6B8AFF]"
                            : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#181D2B]"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 ${
                            active
                              ? "text-[#4F6EF7] dark:text-[#6B8AFF]"
                              : "text-slate-400 dark:text-slate-400"
                          }`}
                        />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-slate-200/80 dark:border-slate-800/80" />

              {/* LAYANAN */}
              <div>
                <div className="px-3 mb-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-400 dark:text-slate-500">
                  {lang === "id" ? "LAYANAN" : "SERVICES"}
                </div>
                <nav className="space-y-1">
                  {layananLinks.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          active
                            ? "bg-[#4F6EF7]/12 dark:bg-[#1B2234] text-[#4F6EF7] dark:text-[#6B8AFF]"
                            : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#181D2B]"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 ${
                            active
                              ? "text-[#4F6EF7] dark:text-[#6B8AFF]"
                              : "text-slate-400 dark:text-slate-400"
                          }`}
                        />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-slate-200/80 dark:border-slate-800/80" />

              {/* INFORMASI */}
              <div>
                <div className="px-3 mb-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-400 dark:text-slate-500">
                  {lang === "id" ? "INFORMASI" : "INFORMATION"}
                </div>
                <nav className="space-y-1">
                  {informasiLinks.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          active
                            ? "bg-[#4F6EF7]/12 dark:bg-[#1B2234] text-[#4F6EF7] dark:text-[#6B8AFF]"
                            : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#181D2B]"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 ${
                            active
                              ? "text-[#4F6EF7] dark:text-[#6B8AFF]"
                              : "text-slate-400 dark:text-slate-400"
                          }`}
                        />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Bottom Controls inside Drawer */}
            <div className="p-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2.5 bg-slate-50/70 dark:bg-[#0E1119]">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLang(lang === "id" ? "en" : "id")}
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white dark:bg-[#151924] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-slate-400" />
                  <span>{lang === "id" ? "English" : "Indonesia"}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white dark:bg-[#151924] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
                >
                  {darkMode ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-slate-300" />
                      <span>{lang === "id" ? "Terang" : "Light"}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-slate-600" />
                      <span>{lang === "id" ? "Gelap" : "Dark"}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href="https://wa.me/6281234567890?text=.menu"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#151924] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-slate-400" />
                <span>{lang === "id" ? "Gabung Channel" : "Join Channel"}</span>
              </a>

              <Link
                href="/account"
                onClick={() => setDrawerOpen(false)}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#6B8AFF] hover:bg-[#5A7BFA] text-slate-950 text-xs font-semibold transition-colors"
              >
                <User className="w-4 h-4" />
                <span>{lang === "id" ? "Akun" : "Account"}</span>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Compact Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-[#07090F]/95 py-6 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:admin@navigo.site"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
              <span>admin@navigo.site</span>
            </a>
            <a
              href="https://wa.me/6281234567890?text=.help"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
            >
              <LifeBuoy className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
              <span>
                {lang === "id"
                  ? "Pusat Bantuan / Buat Tiket"
                  : "Help Center / Create Ticket"}
              </span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link
              href="/privacy"
              className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
            >
              {lang === "id" ? "Kebijakan Privasi" : "Privacy Policy"}
            </Link>
            <span>•</span>
            <Link
              href="/terms"
              className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
            >
              {lang === "id" ? "Ketentuan Layanan" : "Terms of Service"}
            </Link>
            <span>•</span>
            <Link
              href="/about"
              className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
            >
              {lang === "id" ? "Tentang Kami" : "About Us"}
            </Link>
            <span>•</span>
            <Link
              href="/jadibot"
              className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
            >
              {lang === "id" ? "Panduan JadiBot" : "JadiBot Guide"}
            </Link>
          </div>

          <div className="text-slate-500 text-center md:text-right">
            © {year} Navigo.{" "}
            {lang === "id"
              ? "Didedikasikan untuk kemudahan komunitas."
              : "Dedicated to community convenience."}
          </div>
        </div>
      </footer>
    </div>
  );
}