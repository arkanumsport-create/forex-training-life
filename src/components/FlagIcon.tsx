"use client";

import React from "react";
import type { Language } from "@/context/AppSettingsContext";

export const LANGUAGE_OPTIONS: { code: Language; short: string; label: string }[] = [
  { code: "ru", short: "RU", label: "Русский" },
  { code: "en", short: "EN", label: "English" },
  { code: "tr", short: "TR", label: "Türkçe" },
  { code: "es", short: "ES", label: "Español" },
];

export function FlagIcon({
  lang,
  className = "h-4 w-6 rounded-[3px] shrink-0 shadow-sm ring-1 ring-black/15 dark:ring-white/20",
}: {
  lang: Language;
  className?: string;
}) {
  if (lang === "ru") {
    return (
      <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
        <rect width="24" height="5.34" y="0" fill="#FFFFFF" />
        <rect width="24" height="5.34" y="5.33" fill="#0039A6" />
        <rect width="24" height="5.34" y="10.66" fill="#D52B1E" />
      </svg>
    );
  }

  if (lang === "en") {
    return (
      <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.6" />
        <path d="M12 0 V16 M0 8 H24" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="3" />
      </svg>
    );
  }

  if (lang === "tr") {
    return (
      <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
        <rect width="24" height="16" fill="#E30A17" />
        <circle cx="9.6" cy="8" r="4.1" fill="#FFFFFF" />
        <circle cx="10.7" cy="8" r="3.25" fill="#E30A17" />
        <polygon
          points="15.2,8 13.7,8.48 14.25,9.95 13.0,9.02 11.75,9.95 12.3,8.48 10.8,8 12.3,7.52 11.75,6.05 13.0,6.98 14.25,6.05 13.7,7.52"
          fill="#FFFFFF"
          transform="translate(1.1,0) scale(0.95)"
        />
      </svg>
    );
  }

  // es (Spain)
  return (
    <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
      <rect width="24" height="4" y="0" fill="#AA151B" />
      <rect width="24" height="8" y="4" fill="#F1BF00" />
      <rect width="24" height="4" y="12" fill="#AA151B" />
      <rect x="5.2" y="5.7" width="3.2" height="4.6" rx="0.8" fill="#AA151B" />
      <rect x="6.0" y="6.4" width="1.6" height="3.2" rx="0.4" fill="#F1BF00" />
    </svg>
  );
}
