import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Reveal, type RevealDelay } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { BentoFeatureCard } from "@/components/molecules/BentoFeatureCard";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { featuresSectionContent } from "@/constants";
import { cn } from "@/lib/cn";
import type { FeatureItem } from "@/types";

export type FeaturesSectionProps = {
  items?: readonly FeatureItem[];
  showMoreLink?: boolean;
  className?: string;
};

const cardDelays: readonly RevealDelay[] = [0, 75, 150];

export function FeaturesSection({
  items = featuresSectionContent.items.slice(0, 5),
  showMoreLink = true,
  className,
}: FeaturesSectionProps) {
  return (
    <Section id="features" className={cn("relative", className)}>
      <Container className="flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow={featuresSectionContent.eyebrow}
              title={featuresSectionContent.title}
              description={featuresSectionContent.description}
            />
            {showMoreLink ? (
              <Link
                href={featuresSectionContent.moreLinkHref}
                className={cn(
                  buttonVariants({ variant: "outline", size: "md" }),
                  "group w-fit shrink-0",
                )}
              >
                <span>{featuresSectionContent.moreLinkLabel}</span>
                <Icon
                  name="arrowLeft"
                  size={16}
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
              </Link>
            ) : null}
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-6">
          {items.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={cardDelays[idx % cardDelays.length]}
              className={cn("flex", item.featured ? "md:col-span-3" : "md:col-span-2")}
            >
              <BentoFeatureCard
                title={item.title}
                description={item.description}
                icon={item.icon}
                featured={item.featured}
                className="w-full"
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
