import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms";
import {
  AccessRequestSection,
  PageHeroSection,
} from "@/components/organisms";
import { MainLayout } from "@/components/templates";
import { requestAccessPageContent } from "@/constants";
import {
  createBreadcrumbSchema,
  createPageMetadata,
  createWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  requestAccessPageContent.meta,
);

const breadcrumbs = [
  { name: "صفحه اصلی", path: "/" },
  { name: "شروع استفاده", path: requestAccessPageContent.meta.path },
] as const;

export default function RequestAccessPage() {
  const jsonLd = [
    createWebPageSchema(requestAccessPageContent.meta),
    createBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <MainLayout>
        <PageHeroSection
          breadcrumbs={breadcrumbs}
          eyebrow={requestAccessPageContent.hero.eyebrow}
          title={requestAccessPageContent.hero.title}
          description={requestAccessPageContent.hero.description}
          highlights={requestAccessPageContent.hero.highlights}
          image={requestAccessPageContent.hero.image}
        />
        <AccessRequestSection />
      </MainLayout>
    </>
  );
}
