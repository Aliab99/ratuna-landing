import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms";
import { LandingPage } from "@/components/templates";
import { siteConfig } from "@/config";
import { landingFaqs } from "@/constants";
import {
  createFaqPageSchema,
  createOrganizationSchema,
  createPageMetadata,
  createSoftwareApplicationSchema,
  createWebPageSchema,
  createWebSiteSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const jsonLd = [
    createOrganizationSchema(),
    createWebSiteSchema(),
    createSoftwareApplicationSchema(),
    createWebPageSchema({
      title: siteConfig.title,
      description: siteConfig.description,
      path: "/",
    }),
    createFaqPageSchema(landingFaqs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <LandingPage />
    </>
  );
}
