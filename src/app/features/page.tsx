import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms";
import {
  FeatureCatalogSection,
  FinalCtaSection,
  PageHeroSection,
  ProductDemoSection,
} from "@/components/organisms";
import { MainLayout } from "@/components/templates";
import { featuresPageContent } from "@/constants";
import {
  createBreadcrumbSchema,
  createPageMetadata,
  createWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(featuresPageContent.meta);

const breadcrumbs = [
  { name: "صفحه اصلی", path: "/" },
  { name: "امکانات راتونا", path: featuresPageContent.meta.path },
] as const;

export default function FeaturesPage() {
  const jsonLd = [
    createWebPageSchema(featuresPageContent.meta),
    createBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <MainLayout>
        <PageHeroSection
          breadcrumbs={breadcrumbs}
          eyebrow={featuresPageContent.hero.eyebrow}
          title={featuresPageContent.hero.title}
          description={featuresPageContent.hero.description}
          highlights={featuresPageContent.hero.highlights}
          image={featuresPageContent.hero.image}
          primaryCta={featuresPageContent.workflowBridge.secondaryCta}
          secondaryCta={featuresPageContent.workflowBridge.primaryCta}
        />
        <FeatureCatalogSection />
        <ProductDemoSection />
        <FinalCtaSection />
      </MainLayout>
    </>
  );
}
