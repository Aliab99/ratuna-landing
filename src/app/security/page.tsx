import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms";
import {
  EditorialSpotlightSection,
  FinalCtaSection,
  PageHeroSection,
  SecuritySection,
} from "@/components/organisms";
import { MainLayout } from "@/components/templates";
import { headerCtaItem, securityPageContent } from "@/constants";
import {
  createBreadcrumbSchema,
  createPageMetadata,
  createWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(securityPageContent.meta);

const breadcrumbs = [
  { name: "صفحه اصلی", path: "/" },
  { name: "امنیت و محرمانگی", path: securityPageContent.meta.path },
] as const;

export default function SecurityPage() {
  const jsonLd = [
    createWebPageSchema(securityPageContent.meta),
    createBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <MainLayout>
        <PageHeroSection
          breadcrumbs={breadcrumbs}
          eyebrow={securityPageContent.hero.eyebrow}
          title={securityPageContent.hero.title}
          description={securityPageContent.hero.description}
          highlights={securityPageContent.hero.highlights}
          image={securityPageContent.hero.image}
          primaryCta={headerCtaItem}
          secondaryCta={{ label: "حریم خصوصی", href: "/privacy" }}
        />
        <SecuritySection showMoreLink={false} />
        <EditorialSpotlightSection
          id="commitments"
          eyebrow={securityPageContent.governanceSpotlight.eyebrow}
          title={securityPageContent.governanceSpotlight.title}
          description={securityPageContent.governanceSpotlight.description}
          image={securityPageContent.governanceSpotlight.image}
          items={securityPageContent.commitments}
          links={[
            { label: "مطالعه حریم خصوصی", href: "/privacy" },
            { label: "قوانین استفاده", href: "/terms" },
          ]}
          className="border-t border-border bg-background-deep/65"
        />
        <FinalCtaSection />
      </MainLayout>
    </>
  );
}
