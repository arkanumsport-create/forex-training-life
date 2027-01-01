"use client";

import React, { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { Youtube, Play, ExternalLink, RefreshCw, Calendar, Eye } from "lucide-react";
import { siteConfig, YouTubeVideoItem, assetPath } from "@/config/siteConfig";
import { useAppSettings, Language } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import RevealOnScroll from "@/components/RevealOnScroll";
import AnimatedSectionHeader from "@/components/AnimatedSectionHeader";

const DATE_LOCALES: Record<Language, string> = {
  ru: "ru-RU",
  en: "en-US",
  tr: "tr-TR",
  es: "es-ES",
};

function formatPublishDate(isoDate: string, lang: Language): string {
  try {
    const date = new Date(isoDate);
    return date.toLocaleDateString(DATE_LOCALES[lang], {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return getT(lang).reviews.newBadge;
  }
}

function enhanceVideoTitle(
  rawTitle: string,
  lang: Language
): { title: string; badge: string } {
  const clean = rawTitle.trim();
  const lower = clean.toLowerCase();

  const weeklyLabels: Record<Language, string> = {
    ru: "ЕЖЕНЕДЕЛЬНЫЙ ОБЗОР",
    en: "WEEKLY REVIEW",
    tr: "HAFTALIK ANALİZ",
    es: "ANÁLISIS SEMANAL",
  };
  const reviewLabels: Record<Language, string> = {
    ru: "ОБЗОР РЫНКА",
    en: "MARKET REVIEW",
    tr: "PİYASA ANALİZİ",
    es: "ANÁLISIS DE MERCADO",
  };
  const analyticsLabels: Record<Language, string> = {
    ru: "АНАЛИТИКА РЫНКА",
    en: "MARKET ANALYTICS",
    tr: "PİYASA ANALİTİĞİ",
    es: "ANALÍTICA DE MERCADO",
  };

  if (lower.includes("обзор рынка")) {
    return { title: clean, badge: weeklyLabels[lang] };
  }
  if (lower.includes("xauusd") || lower.includes("золото") || lower.includes("gold")) {
    const enhanced =
      clean.length <= 15
        ? lang === "ru"
          ? `Золото XAU/USD (${clean}) — Техническая картина и торговый план`
          : lang === "tr"
          ? `Altın XAU/USD (${clean}) — Teknik Görünüm ve İşlem Planı`
          : lang === "es"
          ? `Oro XAU/USD (${clean}) — Escenario Técnico y Plan de Trading`
          : `XAU/USD Gold (${clean}) — Technical Picture & Trading Plan`
        : clean;
    return { title: enhanced, badge: "XAU/USD GOLD" };
  }
  if (lower.includes("wti") || lower.includes("oil") || lower.includes("нефть")) {
    const enhanced =
      clean.length <= 15
        ? lang === "ru"
          ? `Нефть WTI (${clean}) — Разбор уровней и сценарий движения`
          : lang === "tr"
          ? `WTI Petrol (${clean}) — Kritik Seviyeler ve Senaryo`
          : lang === "es"
          ? `Petróleo WTI (${clean}) — Niveles Clave y Escenario`
          : `WTI Oil (${clean}) — Key Levels & Scenario`
        : clean;
    return { title: enhanced, badge: "WTI OIL" };
  }
  if (clean.length <= 18) {
    const fallbackTitle =
      lang === "ru"
        ? `Разбор рынка и торговых инструментов (${clean}) — ForexTraining Life`
        : lang === "tr"
        ? `Piyasa Analizi ve İşlem Fırsatları (${clean}) — ForexTraining Life`
        : lang === "es"
        ? `Análisis de Mercado y Escenarios (${clean}) — ForexTraining Life`
        : `Market Analysis & Setups (${clean}) — ForexTraining Life`;
    return { title: fallbackTitle, badge: reviewLabels[lang] };
  }
  return { title: clean, badge: analyticsLabels[lang] };
}

function fetchWithTimeout(
  url: string,
  timeoutMs = 5000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { cache: "no-store", signal: controller.signal }).finally(
    () => clearTimeout(timer)
  );
}

function extractYouTubeId(guid?: string, link?: string): string {
  const rx = /(?:v=|\/shorts\/|youtu\.be\/|video:)([A-Za-z0-9_-]{11})/;
  const fromLink = link?.match(rx)?.[1];
  if (fromLink) return fromLink;
  const fromGuid = guid?.match(rx)?.[1];
  if (fromGuid) return fromGuid;
  return "";
}

function parseYouTubeXml(xmlText: string): YouTubeVideoItem[] {
  const entries = xmlText.split("<entry>").slice(1);
  const parsed: YouTubeVideoItem[] = [];

  for (const entry of entries) {
    const idMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = entry.match(/<title>([^<]+)<\/title>/);
    const pubMatch = entry.match(/<published>([^<]+)<\/published>/);
    const viewsMatch = entry.match(/views="(\d+)"/);

    if (idMatch && titleMatch) {
      const id = idMatch[1].trim();
      const rawTitle = titleMatch[1]
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
      parsed.push({
        id,
        title: rawTitle,
        publishedAt: pubMatch ? pubMatch[1].trim() : new Date().toISOString(),
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        url: `https://www.youtube.com/watch?v=${id}`,
        views: viewsMatch ? viewsMatch[1] : undefined,
      });
    }
    if (parsed.length >= 4) break;
  }

  return parsed;
}

export default function WeeklyReviews() {
  const { lang } = useAppSettings();
  const t = getT(lang);

  const [rawVideos, setRawVideos] = useState<YouTubeVideoItem[]>(
    siteConfig.marketReviews.initialVideos.slice(0, 4)
  );
  const [isSyncing, setIsSyncing] = useState(false);
  const hiddenAtRef = useRef<number | null>(null);

  const videos = useMemo(
    () =>
      rawVideos.slice(0, 4).map((v) => {
        const { title, badge } = enhanceVideoTitle(v.title, lang);
        return { ...v, title, badge };
      }),
    [rawVideos, lang]
  );

  const fetchLatestVideos = useCallback(async () => {
    const channelId = siteConfig.socials.youtube.channelId;
    const rawRssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
    const cacheBucket = Math.floor(Date.now() / 60000);
    setIsSyncing(true);

    try {
      // Локальный API-роут используем только при dev-запуске на localhost
      if (
        typeof window !== "undefined" &&
        window.location.hostname === "localhost"
      ) {
        try {
          const res = await fetchWithTimeout("/api/youtube", 5000);
          if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data.videos) && data.videos.length > 0) {
              setRawVideos(data.videos.slice(0, 4));
              return;
            }
          }
        } catch {}
      }

      // 1. Основной быстрый источник: наш youtube.json с VPS (обновляется каждые 5 мин)
      if (siteConfig.socials.youtube.feedUrl) {
        try {
          const feedRes = await fetchWithTimeout(
            `${siteConfig.socials.youtube.feedUrl}?t=${cacheBucket}`,
            5000
          );
          if (feedRes.ok) {
            const data = await feedRes.json();
            if (Array.isArray(data.videos) && data.videos.length > 0) {
              setRawVideos(data.videos.slice(0, 4));
              return;
            }
          }
        } catch {}
      }

      // 2. Резерв 1: rss2json (поддержка обычных видео и Shorts)
      try {
        const rssRes = await fetchWithTimeout(
          `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rawRssUrl)}`,
          5000
        );
        if (rssRes.ok) {
          const data = await rssRes.json();
          if (Array.isArray(data.items) && data.items.length > 0) {
            const mapped: YouTubeVideoItem[] = data.items
              .slice(0, 4)
              .map(
                (item: {
                  guid?: string;
                  link?: string;
                  title?: string;
                  pubDate?: string;
                }) => {
                  const id = extractYouTubeId(item.guid, item.link);
                  if (!id) return null;
                  return {
                    id,
                    title: item.title || "Market Review",
                    publishedAt: item.pubDate || new Date().toISOString(),
                    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
                    url: `https://www.youtube.com/watch?v=${id}`,
                  };
                }
              )
              .filter(Boolean) as YouTubeVideoItem[];
            if (mapped.length > 0) {
              setRawVideos(mapped);
              return;
            }
          }
        }
      } catch {}

      // 3. Резерв 2: codetabs proxy на оригинальный XML RSS YouTube
      try {
        const xmlRes = await fetchWithTimeout(
          `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(rawRssUrl)}`,
          5000
        );
        if (xmlRes.ok) {
          const xmlText = await xmlRes.text();
          const parsed = parseYouTubeXml(xmlText);
          if (parsed.length > 0) {
            setRawVideos(parsed);
          }
        }
      } catch {}
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    fetchLatestVideos();
    const interval = setInterval(fetchLatestVideos, 5 * 60 * 1000);
    const onOnline = () => fetchLatestVideos();
    const onVisibility = () => {
      if (document.hidden) {
        hiddenAtRef.current = Date.now();
      } else if (
        hiddenAtRef.current !== null &&
        Date.now() - hiddenAtRef.current >= 120_000
      ) {
        hiddenAtRef.current = null;
        fetchLatestVideos();
      }
    };
    window.addEventListener("online", onOnline);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(interval);
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [fetchLatestVideos]);

  const featuredVideo = videos[0];
  const secondaryVideos = videos.slice(1, 4);

  return (
    <section
      id="market-review"
      className="relative overflow-hidden bg-transparent py-16 sm:py-24 border-b border-slate-200/70 dark:border-white/10"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <button
                type="button"
                onClick={fetchLatestVideos}
                title="Refresh"
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/35 bg-white/82 dark:bg-[#0F141F]/78 px-3 py-1 text-[11px] font-bold text-rose-600 dark:text-[#FF3D57] backdrop-blur-md hover:border-[#D4AF37] transition cursor-pointer"
              >
                <RefreshCw
                  className={`h-3 w-3 text-amber-600 dark:text-[#D4AF37] ${
                    isSyncing ? "animate-spin" : ""
                  }`}
                />
                <span>SYNC</span>
              </button>
            </div>
            <AnimatedSectionHeader
              align="left"
              badge={t.reviews.badge}
              badgeIcon={<Youtube className="h-4 w-4 shrink-0" />}
              badgeTone="rose"
              title={t.reviews.title}
              subtitle={t.reviews.subtitle}
            />
          </div>

          <a
            href={siteConfig.socials.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-600 dark:bg-[#FF3D57]/20 px-5 text-xs sm:text-sm font-bold text-white hover:bg-rose-700 dark:hover:bg-[#FF3D57] transition shrink-0 shadow-md backdrop-blur-md"
          >
            <Youtube className="h-4 w-4 shrink-0" />
            <span>YouTube {siteConfig.socials.youtube.handle}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>

        {/* Современная видеогалерея: крупный последний выпуск + 3 миниатюры */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {featuredVideo && (
            <RevealOnScroll variant="module-open" className="lg:col-span-7 flex">
              <a
                href={featuredVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/12 bg-white/80 dark:bg-[#0F141F]/74 backdrop-blur-md shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                  <img
                    src={featuredVideo.thumbnail}
                    alt={featuredVideo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-lg bg-[#00E676] px-2.5 py-1 font-mono text-[11px] font-bold text-[#07090E] shadow">
                      {t.reviews.latestFeaturedLabel}
                    </span>
                    <span className="rounded-lg border border-[#D4AF37]/40 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-bold text-[#F5B041] backdrop-blur-md">
                      {featuredVideo.badge || t.reviews.defaultBadge}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-16 w-20 items-center justify-center rounded-2xl bg-[#FF0000]/90 text-white shadow-[0_0_32px_rgba(255,0,0,0.5)] transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-7 w-7 fill-white ml-0.5" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div className="flex items-start gap-3.5">
                    <img
                      src={assetPath("/logo.png")}
                      alt={siteConfig.name}
                      className="h-10 w-10 shrink-0 rounded-full border border-[#D4AF37]/60 object-cover mt-0.5"
                    />
                    <div className="min-w-0">
                      <h3 className="font-heading text-base sm:text-xl font-bold leading-snug text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-[#F5B041] transition-colors">
                        {featuredVideo.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {siteConfig.name} • {siteConfig.socials.youtube.handle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 dark:border-white/10 pt-4 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-amber-600 dark:text-[#D4AF37]" />
                        {formatPublishDate(featuredVideo.publishedAt, lang)}
                      </span>
                      {featuredVideo.views && (
                        <span className="flex items-center gap-1.5">
                          <Eye className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00E676]" />
                          {featuredVideo.views} {t.reviews.viewsSuffix}
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-[#F5B041]">
                      <span>{t.reviews.watchOnYoutube}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </a>
            </RevealOnScroll>
          )}

          {/* Миниатюры остальных видео */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t.reviews.moreVideosLabel}
              </span>
              <span className="font-mono text-[11px] text-amber-700 dark:text-[#D4AF37]">
                {siteConfig.socials.youtube.handle}
              </span>
            </div>

            {secondaryVideos.map((video, index) => (
              <RevealOnScroll key={video.id} delay={(index + 1) * 0.07} className="flex-1">
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col sm:flex-row overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-[#0F141F]/74 backdrop-blur-md shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]/50"
                >
                  <div className="relative aspect-video sm:aspect-auto sm:w-44 shrink-0 overflow-hidden bg-slate-950">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-10 w-12 items-center justify-center rounded-xl bg-[#FF0000]/90 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-4 w-4 fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 min-w-0">
                    <div>
                      <span className="inline-block rounded bg-slate-100 dark:bg-white/8 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-700 dark:text-[#D4AF37]">
                        {video.badge || t.reviews.defaultBadge}
                      </span>
                      <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-snug text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-[#F5B041] transition-colors">
                        {video.title}
                      </h3>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-amber-600 dark:text-[#D4AF37]" />
                        {formatPublishDate(video.publishedAt, lang)}
                      </span>
                      {video.views && (
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3 text-emerald-600 dark:text-[#00E676]" />
                          {video.views}
                        </span>
                      )}
                    </div>
                  </div>
                </a>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
