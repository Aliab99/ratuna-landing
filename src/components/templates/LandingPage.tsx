import { AudienceSection } from "@/components/organisms/AudienceSection";
import { FaqSection } from "@/components/organisms/FaqSection";
import { FeaturesSection } from "@/components/organisms/FeaturesSection";
import { FinalCtaSection } from "@/components/organisms/FinalCtaSection";
import { HeroSection } from "@/components/organisms/HeroSection";
import { HowItWorksSection } from "@/components/organisms/HowItWorksSection";
import { ProblemValueSection } from "@/components/organisms/ProblemValueSection";
import { ProductDemoSection } from "@/components/organisms/ProductDemoSection";
import { SecuritySection } from "@/components/organisms/SecuritySection";
import { SocialProofPlaceholder } from "@/components/organisms/SocialProofPlaceholder";
import { MainLayout } from "@/components/templates/MainLayout";
import type { FaqItem, FeatureItem } from "@/types";

export type LandingPageProps = {
  features?: readonly FeatureItem[];
  faqs?: readonly FaqItem[];
};

export function LandingPage({ features, faqs }: LandingPageProps) {
  return (
    <MainLayout>
      <HeroSection />
      <ProblemValueSection />
      <FeaturesSection items={features} />
      <HowItWorksSection />
      <ProductDemoSection />
      <AudienceSection />
      <SecuritySection />
      <SocialProofPlaceholder />
      <FaqSection faqs={faqs} />
      <FinalCtaSection />
    </MainLayout>
  );
}
