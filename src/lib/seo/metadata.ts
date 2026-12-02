import type { Metadata } from "next";
import { seoConfig, siteConfig } from "@/config";

export type CreatePageMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
};

const FALLBACK_SITE_URL = "http://localhost:3000";

export function getSiteUrl(): string {
  const candidate = siteConfig.url.trim().replace(/\/+$/, "");

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.origin;
    }
  } catch {
    // Fall back safely when build env has a placeholder like MY_APP_URL
  }

  return FALLBACK_SITE_URL;
}

export function buildCanonicalUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalizedPath === "/" ? "" : normalizedPath}`;
}

export function createPageMetadata({
  title,
  description = seoConfig.defaultDescription,
  path = "/",
  noIndex = false,
}: CreatePageMetadataInput = {}): Metadata {
  const resolvedTitle = title ?? seoConfig.defaultTitle;
  const canonicalUrl = buildCanonicalUrl(path);

  return {
    metadataBase: new URL(getSiteUrl()),
    title: resolvedTitle,
    description,
    keywords: [...seoConfig.keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    icons: {
      icon: siteConfig.logo.src,
      apple: siteConfig.logo.src,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title: resolvedTitle,
      description,
      url: canonicalUrl,
    },
    twitter: {
      card: seoConfig.twitterCard,
      title: resolvedTitle,
      description,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
