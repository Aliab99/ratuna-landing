import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms";
import {
  EditorialSpotlightSection,
  FinalCtaSection,
  HowItWorksSection,
  PageHeroSection,
  ProductDemoSection,
} from "@/components/organisms";
import { MainLayout } from "@/components/templates";
import { headerCtaItem, howItWorksPageContent } from "@/constants";
import {
  createBreadcrumbSchema,
  createPageMetadata,
  createWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(howItWorksPageContent.meta);

const breadcrumbs = [
  { name: "صفحه اصلی", path: "/" },
  { name: "نحوه کار", path: howItWorksPageContent.meta.path },
] as const;

export default function HowItWorksPage() {
  const jsonLd = [
    createWebPageSchema(howItWorksPageContent.meta),
    createBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <MainLayout>
        <PageHeroSection
          breadcrumbs={breadcrumbs}
          eyebrow={howItWorksPageContent.hero.eyebrow}
          title={howItWorksPageContent.hero.title}
          description={howItWorksPageContent.hero.description}
          highlights={howItWorksPageContent.hero.highlights}
          image={howItWorksPageContent.hero.image}
          primaryCta={headerCtaItem}
          secondaryCta={{ label: "مشاهده امکانات", href: "/features" }}
        />
        <HowItWorksSection showMoreLink={false} />
        <ProductDemoSection />
        <EditorialSpotlightSection
          id="standards"
          eyebrow={howItWorksPageContent.standards.eyebrow}
          title={howItWorksPageContent.standards.title}
          description={howItWorksPageContent.standards.description}
          image={howItWorksPageContent.standards.image}
          items={howItWorksPageContent.standards.items}
          mediaPosition="start"
          className="border-t border-border bg-surface-ivory"
        />
        <FinalCtaSection />
      </MainLayout>
    </>
  );
}
