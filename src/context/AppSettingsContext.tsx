"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "ru" | "en" | "tr" | "es";
export type ThemeMode = "dark" | "light";

const LANGUAGE_ORDER: Language[] = ["ru", "en", "tr", "es"];

interface AppSettingsContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const AppSettingsContext = createContext<AppSettingsContextValue>({
  lang: "ru",
  setLang: () => {},
  toggleLang: () => {},
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
});

export const useAppSettings = () => useContext(AppSettingsContext);

function isSupportedLang(val: string | null): val is Language {
  return val === "ru" || val === "en" || val === "tr" || val === "es";
}

export function AppSettingsProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("ru");
  const [theme, setThemeState] = useState<ThemeMode>("dark");

  const applyThemeClass = (mode: ThemeMode) => {
    const html = document.documentElement;
    if (mode === "dark") {
      html.classList.add("dark");
      html.classList.remove("light");
      html.setAttribute("data-theme", "dark");
    } else {
      html.classList.remove("dark");
      html.classList.add("light");
      html.setAttribute("data-theme", "light");
    }
  };

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("ftl_lang");
      if (isSupportedLang(savedLang)) {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }
      const savedTheme = localStorage.getItem("ftl_theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setThemeState(savedTheme);
        applyThemeClass(savedTheme);
      } else {
        applyThemeClass("dark");
      }
    } catch {
      applyThemeClass("dark");
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("ftl_lang", next);
    } catch {}
  };

  const toggleLang = () => {
    const idx = LANGUAGE_ORDER.indexOf(lang);
    const next = LANGUAGE_ORDER[(idx + 1) % LANGUAGE_ORDER.length];
    setLang(next);
  };

  const setTheme = (next: ThemeMode) => {
    setThemeState(next);
    applyThemeClass(next);
    try {
      localStorage.setItem("ftl_theme", next);
    } catch {}
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <AppSettingsContext.Provider
      value={{ lang, setLang, toggleLang, theme, setTheme, toggleTheme }}
    >
      {children}
    </AppSettingsContext.Provider>
  );
}
