import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Reveal, type RevealDelay } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { footerLegalItems, securityContent } from "@/constants";
import { cn } from "@/lib/cn";
import type { SecurityPrinciple } from "@/types";

export type SecuritySectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: readonly SecurityPrinciple[];
  showMoreLink?: boolean;
  showLegalLinks?: boolean;
  className?: string;
};

const cardDelays: readonly RevealDelay[] = [0, 75, 150];

export function SecuritySection({
  id = "security",
  eyebrow = securityContent.eyebrow,
  title = securityContent.title,
  description = securityContent.description,
  items = securityContent.principles,
  showMoreLink = true,
  showLegalLinks = false,
  className,
}: SecuritySectionProps) {
  return (
    <Section id={id} className={cn("relative", className)}>
      <Container className="flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
            {showMoreLink ? (
              <Link
                href={securityContent.moreLinkHref}
                className={cn(
                  buttonVariants({ variant: "outline", size: "md" }),
                  "group w-fit shrink-0",
                )}
              >
                <span>{securityContent.moreLinkLabel}</span>
                <Icon
                  name="arrowLeft"
                  size={16}
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
              </Link>
            ) : null}
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={cardDelays[idx % cardDelays.length]}
              className="flex"
            >
              <article className="group relative flex w-full flex-col gap-4 overflow-hidden rounded-lg border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-right scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-brand text-accent transition-transform duration-300 group-hover:scale-105">
                  <Icon name={item.icon} size={22} />
                </div>
                <Text variant="h3">{item.title}</Text>
                <Text variant="muted">{item.description}</Text>
              </article>
            </Reveal>
          ))}
        </div>

        {showLegalLinks ? (
          <div className="flex flex-wrap items-center gap-4 border-t border-border pt-6">
            {footerLegalItems
              .filter((item) => item.href === "/privacy" || item.href === "/terms")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={buttonVariants({ variant: "outline", size: "md" })}
                >
                  <span>{item.label}</span>
                  <Icon name="arrowLeft" size={16} />
                </Link>
              ))}
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
