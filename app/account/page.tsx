"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { User, LogOut } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function AccountPage() {
  const { data: session, status } = useSession();
  const { lang } = useApp();

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-16">
      <div className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-6 text-center">
        <div className="w-11 h-11 rounded-xl bg-[#5B7CFA]/15 text-[#5B7CFA] flex items-center justify-center mx-auto mb-4">
          <User className="w-5 h-5" />
        </div>

        {status === "loading" ? (
          <div className="py-4 text-xs text-slate-500 dark:text-slate-400">
            {lang === "id" ? "Memeriksa sesi akun..." : "Checking account session..."}
          </div>
        ) : session?.user ? (
          <>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
              {session.user.name}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              {session.user.email}
            </p>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#151A29] dark:hover:bg-[#1C2336] text-slate-900 dark:text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{lang === "id" ? "Keluar Akun" : "Sign Out"}</span>
            </button>
          </>
        ) : (
          <>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
              {lang === "id" ? "Masuk ke Akun Navigo" : "Sign in to Navigo"}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              {lang === "id"
                ? "Kelola langganan VIP, sesi JadiBot, dan pengaturan grup WhatsApp Anda."
                : "Manage your VIP plan, JadiBot sessions, and WhatsApp group settings."}
            </p>
            <button
              type="button"
              onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
              className="w-full py-2.5 px-4 rounded-lg bg-[#6B8AFF] hover:bg-[#5A7BFA] text-slate-950 text-xs font-semibold transition-colors cursor-pointer"
            >
              {lang === "id" ? "Lanjutkan dengan Google" : "Continue with Google"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}