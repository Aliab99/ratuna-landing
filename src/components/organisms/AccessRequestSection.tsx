import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { EarlyAccessForm } from "@/components/molecules/EarlyAccessForm";
import { siteConfig } from "@/config";
import { requestAccessPageContent } from "@/constants";
import { cn } from "@/lib/cn";

export type AccessRequestSectionProps = {
  className?: string;
};

export function AccessRequestSection({ className }: AccessRequestSectionProps) {
  return (
    <Section className={cn("relative bg-background-deep/50", className)}>
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <EarlyAccessForm />
          </Reveal>

          <Reveal delay={150} className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 shadow-xs sm:p-7">
              <Text as="h2" variant="h3">
                مراحل فعال‌سازی دسترسی
              </Text>
              <ol className="flex flex-col divide-y divide-border">
                {requestAccessPageContent.onboardingSteps.map((step) => (
                  <li
                    key={step.number}
                    className="flex items-start gap-4 py-4 first:pt-2 last:pb-1"
                  >
                    <span className="font-display text-lg font-bold text-brand tabular-nums">
                      {step.number}
                    </span>
                    <div className="flex flex-col gap-1">
                      <Text variant="h3" className="text-base text-foreground">
                        {step.title}
                      </Text>
                      <Text variant="muted">{step.description}</Text>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col gap-3 rounded-lg border border-border-strong bg-surface-ivory p-6">
              <Text variant="h3" className="text-base text-foreground">
                {requestAccessPageContent.directContact.title}
              </Text>
              <Text variant="muted">
                {requestAccessPageContent.directContact.description}
              </Text>
              <Link
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex w-fit items-center gap-2 pt-1 text-sm font-semibold text-brand transition-colors hover:text-accent-text"
              >
                <Icon name="mail" size={16} />
                <span>{siteConfig.contactEmail}</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
