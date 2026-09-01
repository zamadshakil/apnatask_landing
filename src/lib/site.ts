import type { Metadata } from "next";
import type { MarketingLocale } from "@/content/marketing";
import { legalCopyReady } from "@/content/infoPages";

function normalizedOrigin(value: string | undefined, fallback: string): string {
  const url = new URL(value || fallback);
  const localHttp = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
  if (url.protocol !== "https:" && !localHttp) throw new Error(`Public origin must use HTTPS: ${url.origin}`);
  return url.origin;
}

export const siteUrl = normalizedOrigin(process.env.NEXT_PUBLIC_SITE_URL, "https://apnatask.zamdevai.com");
export const appUrl = normalizedOrigin(process.env.NEXT_PUBLIC_APP_URL, "https://app.apnatask.pk");
export const appIsLive = process.env.NEXT_PUBLIC_APP_LIVE === "true";
export const isProduction = process.env.NEXT_PUBLIC_SITE_ENV === "production";
const legalApprovalRequested = process.env.NEXT_PUBLIC_LEGAL_STATUS === "approved";
if (legalApprovalRequested && !legalCopyReady) {
  throw new Error("Legal indexing was requested while the source-controlled legal copy gate is still draft.");
}
export const legalApproved = legalApprovalRequested && legalCopyReady;

const descriptions: Record<MarketingLocale, string> = {
  en: "Post a task, compare private offers from relevant nearby providers, and choose the right local help.",
  roman: "Task post karein, qareebi relevant providers ke private offers compare karein, aur apni choice se sahi local help select karein.",
};

const titles: Record<MarketingLocale, string> = {
  en: "ApnaTask | Kaam ka sahi match",
  roman: "ApnaTask | Kaam ka sahi match — Roman Urdu",
};

export function homeMetadata(locale: MarketingLocale): Metadata {
  const path = locale === "en" ? "/" : "/roman-urdu";
  return {
    metadataBase: new URL(siteUrl),
    title: titles[locale],
    description: descriptions[locale],
    applicationName: "ApnaTask",
    alternates: {
      canonical: path,
      languages: { "en-PK": "/", "ur-Latn-PK": "/roman-urdu", "x-default": "/" },
    },
    robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: "ApnaTask",
      locale: locale === "en" ? "en_PK" : "ur_Latn_PK",
      url: path,
      title: titles[locale],
      description: descriptions[locale],
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "ApnaTask — Kaam ka sahi match" }],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[locale],
      description: descriptions[locale],
      images: ["/og.png"],
    },
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/manifest.webmanifest",
    other: { "format-detection": "telephone=no" },
  };
}

export function infoMetadata(title: string, description: string, path: string, locale: MarketingLocale, contentIsDraft: boolean): Metadata {
  const slug = locale === "roman" ? path.replace(/^\/roman-urdu/, "") : path;
  const englishPath = slug || "/";
  const romanPath = `/roman-urdu${slug === "/" ? "" : slug}`;
  const isDraftPolicy = ["/privacy", "/terms", "/account-deletion"].includes(slug);
  const canIndex = isProduction && !contentIsDraft && (!isDraftPolicy || legalApproved);
  const fullTitle = `${title} | ApnaTask`;
  return {
    metadataBase: new URL(siteUrl),
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
      languages: { "en-PK": englishPath, "ur-Latn-PK": romanPath, "x-default": englishPath },
    },
    robots: canIndex ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: "ApnaTask",
      locale: locale === "en" ? "en_PK" : "ur_Latn_PK",
      url: path,
      title: fullTitle,
      description,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "ApnaTask — Kaam ka sahi match" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og.png"] },
  };
}
