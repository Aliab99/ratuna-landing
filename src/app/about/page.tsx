import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms";
import {
  AboutSection,
  AudienceSection,
  EditorialSpotlightSection,
  FinalCtaSection,
  PageHeroSection,
} from "@/components/organisms";
import { MainLayout } from "@/components/templates";
import { aboutPageContent, headerCtaItem } from "@/constants";
import {
  createBreadcrumbSchema,
  createPageMetadata,
  createWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(aboutPageContent.meta);

const breadcrumbs = [
  { name: "صفحه اصلی", path: "/" },
  { name: "درباره راتونا", path: aboutPageContent.meta.path },
] as const;

export default function AboutPage() {
  const jsonLd = [
    createWebPageSchema(aboutPageContent.meta),
    createBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <MainLayout>
        <PageHeroSection
          breadcrumbs={breadcrumbs}
          eyebrow={aboutPageContent.hero.eyebrow}
          title={aboutPageContent.hero.title}
          description={aboutPageContent.hero.description}
          highlights={aboutPageContent.hero.highlights}
          image={aboutPageContent.hero.image}
          primaryCta={{ label: "مشاهده امکانات", href: "/features" }}
          secondaryCta={headerCtaItem}
        />
        <AboutSection />
        <EditorialSpotlightSection
          eyebrow={aboutPageContent.story.eyebrow}
          title={aboutPageContent.story.title}
          description={aboutPageContent.story.description}
          image={aboutPageContent.story.image}
          mediaPosition="start"
          links={[
            { label: "بررسی امنیت و محرمانگی", href: "/security" },
            { label: "مشاهده نحوه کار", href: "/how-it-works" },
          ]}
          className="border-t border-border bg-background-deep/55"
        />
        <AudienceSection />
        <FinalCtaSection />
      </MainLayout>
    </>
  );
}
