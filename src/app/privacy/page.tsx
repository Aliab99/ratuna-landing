import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms";
import {
  LegalDocumentSection,
  PageHeroSection,
} from "@/components/organisms";
import { MainLayout } from "@/components/templates";
import { privacyPageContent } from "@/constants";
import {
  createBreadcrumbSchema,
  createPageMetadata,
  createWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(privacyPageContent.meta);

const breadcrumbs = [
  { name: "صفحه اصلی", path: "/" },
  { name: "حریم خصوصی", path: privacyPageContent.meta.path },
] as const;

export default function PrivacyPage() {
  const jsonLd = [
    createWebPageSchema(privacyPageContent.meta),
    createBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <MainLayout>
        <PageHeroSection
          breadcrumbs={breadcrumbs}
          eyebrow={privacyPageContent.hero.eyebrow}
          title={privacyPageContent.hero.title}
          description={privacyPageContent.hero.description}
          highlights={privacyPageContent.hero.highlights}
          image={privacyPageContent.hero.image}
          secondaryCta={{ label: "امنیت و محرمانگی", href: "/security" }}
        />
        <LegalDocumentSection
          sidebarTitle={privacyPageContent.sidebarTitle}
          clauses={privacyPageContent.clauses}
          relatedLinks={privacyPageContent.relatedLinks}
        />
      </MainLayout>
    </>
  );
}
