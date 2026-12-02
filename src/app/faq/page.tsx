import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms";
import {
  FaqCatalogSection,
  FinalCtaSection,
  PageHeroSection,
} from "@/components/organisms";
import { MainLayout } from "@/components/templates";
import { faqPageContent, headerCtaItem } from "@/constants";
import {
  createBreadcrumbSchema,
  createFaqPageSchema,
  createPageMetadata,
  createWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(faqPageContent.meta);

const breadcrumbs = [
  { name: "صفحه اصلی", path: "/" },
  { name: "سؤالات متداول", path: faqPageContent.meta.path },
] as const;

export default function FaqPage() {
  const jsonLd = [
    createWebPageSchema(faqPageContent.meta),
    createBreadcrumbSchema(breadcrumbs),
    createFaqPageSchema(faqPageContent.items),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <MainLayout>
        <PageHeroSection
          breadcrumbs={breadcrumbs}
          eyebrow={faqPageContent.hero.eyebrow}
          title={faqPageContent.hero.title}
          description={faqPageContent.hero.description}
          highlights={faqPageContent.hero.highlights}
          image={faqPageContent.hero.image}
          primaryCta={headerCtaItem}
          secondaryCta={{ label: "نحوه کار", href: "/how-it-works" }}
        />
        <FaqCatalogSection />
        <FinalCtaSection />
      </MainLayout>
    </>
  );
}
