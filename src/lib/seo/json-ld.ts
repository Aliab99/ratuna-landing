import { siteConfig } from "@/config";
import { buildCanonicalUrl, getSiteUrl } from "@/lib/seo/metadata";
import type { BreadcrumbItem, FaqItem, JsonLdSchema } from "@/types";

export type CreateWebPageSchemaInput = {
  title: string;
  description: string;
  path?: string;
};

export function createOrganizationSchema(): JsonLdSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.englishName,
    url: getSiteUrl(),
    logo: buildCanonicalUrl(siteConfig.logo.src),
    email: siteConfig.contactEmail,
  };
}

export function createWebSiteSchema(): JsonLdSchema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.englishName,
    url: getSiteUrl(),
    inLanguage: siteConfig.language,
  };
}

export function createSoftwareApplicationSchema(): JsonLdSchema {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    alternateName: siteConfig.englishName,
    description: siteConfig.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: siteConfig.language,
    url: getSiteUrl(),
    creator: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };
}

export function createWebPageSchema({
  title,
  description,
  path = "/",
}: CreateWebPageSchemaInput): JsonLdSchema {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: buildCanonicalUrl(path),
    inLanguage: siteConfig.language,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: getSiteUrl(),
    },
  };
}

export function createFaqPageSchema(faqs: readonly FaqItem[]): JsonLdSchema {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function createBreadcrumbSchema(
  items: readonly BreadcrumbItem[],
): JsonLdSchema {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}
