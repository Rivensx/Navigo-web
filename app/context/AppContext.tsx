"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { SessionProvider } from "next-auth/react";

export type Lang = "id" | "en";

interface AppContextValue {
  darkMode: boolean;
  toggleTheme: () => void;
  lang: Lang;
  setLang: (lang: Lang) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  year: number;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(true);
  const [lang, setLangState] = useState<Lang>("id");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setDarkMode(document.documentElement.classList.contains("dark"));
    const savedLang = localStorage.getItem("lang");
    if (savedLang === "en" || savedLang === "id") {
      setLangState(savedLang);
      document.documentElement.lang = savedLang;
    }
    setYear(new Date().getFullYear());
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem("lang", next);
    document.documentElement.lang = next;
  };

  return (
    <SessionProvider>
      <AppContext.Provider
        value={{
          darkMode,
          toggleTheme,
          lang,
          setLang,
          drawerOpen,
          setDrawerOpen,
          year,
        }}
      >
        {children}
      </AppContext.Provider>
    </SessionProvider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}