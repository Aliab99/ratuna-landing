import Image from "next/image";
import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { FeatureFilterGrid } from "@/components/molecules/FeatureFilterGrid";
import { featuresPageContent, featuresSectionContent } from "@/constants";
import { cn } from "@/lib/cn";

export type FeatureCatalogSectionProps = {
  className?: string;
};

export function FeatureCatalogSection({
  className,
}: FeatureCatalogSectionProps) {
  const { workflowBridge } = featuresPageContent;

  return (
    <>
      <Section className={cn("relative", className)}>
        <Container>
          <Reveal>
            <FeatureFilterGrid
              items={featuresSectionContent.items}
              filters={featuresPageContent.filters}
            />
          </Reveal>
        </Container>
      </Section>

      <Section className="border-y border-border-ivory bg-surface-ivory">
        <Container>
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="flex flex-col justify-center gap-5 lg:col-span-7">
              <Text variant="eyebrow" tone="ivory">
                {workflowBridge.eyebrow}
              </Text>
              <Text variant="h2" tone="ivory" className="text-balance">
                {workflowBridge.title}
              </Text>
              <Text variant="lead" tone="ivory" className="max-w-2xl">
                {workflowBridge.description}
              </Text>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={workflowBridge.primaryCta.href}
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "btn-sheen group",
                  )}
                >
                  <span>{workflowBridge.primaryCta.label}</span>
                  <Icon
                    name="arrowLeft"
                    size={16}
                    className="transition-transform duration-200 group-hover:-translate-x-1"
                  />
                </Link>
                <Link
                  href={workflowBridge.secondaryCta.href}
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  {workflowBridge.secondaryCta.label}
                </Link>
              </div>
            </Reveal>

            <Reveal delay={150} className="flex flex-col lg:col-span-5">
              <figure className="flex flex-1 flex-col overflow-hidden rounded-lg border border-border-strong bg-surface p-2 shadow-sm">
                <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-[6px] bg-background-deep">
                  <Image
                    src={workflowBridge.image.src}
                    alt={workflowBridge.image.alt}
                    width={workflowBridge.image.width}
                    height={workflowBridge.image.height}
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-2.5 pt-3 pb-1.5 text-xs leading-6 text-foreground-muted">
                  {workflowBridge.image.caption}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
