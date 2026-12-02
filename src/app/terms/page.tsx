import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms";
import {
  LegalDocumentSection,
  PageHeroSection,
} from "@/components/organisms";
import { MainLayout } from "@/components/templates";
import { termsPageContent } from "@/constants";
import {
  createBreadcrumbSchema,
  createPageMetadata,
  createWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(termsPageContent.meta);

const breadcrumbs = [
  { name: "صفحه اصلی", path: "/" },
  { name: "قوانین استفاده", path: termsPageContent.meta.path },
] as const;

export default function TermsPage() {
  const jsonLd = [
    createWebPageSchema(termsPageContent.meta),
    createBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <MainLayout>
        <PageHeroSection
          breadcrumbs={breadcrumbs}
          eyebrow={termsPageContent.hero.eyebrow}
          title={termsPageContent.hero.title}
          description={termsPageContent.hero.description}
          highlights={termsPageContent.hero.highlights}
          image={termsPageContent.hero.image}
          secondaryCta={{ label: "حریم خصوصی", href: "/privacy" }}
        />
        <LegalDocumentSection
          sidebarTitle={termsPageContent.sidebarTitle}
          clauses={termsPageContent.clauses}
          relatedLinks={termsPageContent.relatedLinks}
        />
      </MainLayout>
    </>
  );
}
