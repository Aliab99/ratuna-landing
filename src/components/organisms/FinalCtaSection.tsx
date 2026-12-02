import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { EarlyAccessForm } from "@/components/molecules/EarlyAccessForm";
import { finalCtaContent } from "@/constants";
import { cn } from "@/lib/cn";

export type FinalCtaSectionProps = {
  className?: string;
};

export function FinalCtaSection({ className }: FinalCtaSectionProps) {
  return (
    <Section
      id="request-access"
      className={cn("relative overflow-hidden border-t border-border", className)}
    >
      <div
        aria-hidden="true"
        className="bg-gold-glow pointer-events-none absolute top-1/2 start-1/2 h-96 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
      />

      <Container className="relative z-10">
        <Reveal>
          <div className="grid items-center gap-10 rounded-lg border border-border-strong bg-background-deep/85 p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="flex flex-col items-start gap-5 lg:col-span-5">
              <Text variant="eyebrow">{finalCtaContent.eyebrow}</Text>
              <Text variant="h2">{finalCtaContent.title}</Text>
              <Text variant="lead">{finalCtaContent.description}</Text>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={finalCtaContent.ctaHref}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "md" }),
                    "group",
                  )}
                >
                  <span>{finalCtaContent.ctaLabel}</span>
                  <Icon
                    name="arrowLeft"
                    size={16}
                    className="transition-transform duration-200 group-hover:-translate-x-1"
                  />
                </Link>
                <Link
                  href={finalCtaContent.secondaryHref}
                  className={buttonVariants({ variant: "ghost", size: "md" })}
                >
                  {finalCtaContent.secondaryLabel}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EarlyAccessForm compact />
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
