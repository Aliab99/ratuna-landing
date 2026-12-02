import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { FaqItemRow } from "@/components/molecules/FaqItemRow";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { faqSectionContent, landingFaqs } from "@/constants";
import { cn } from "@/lib/cn";
import type { FaqItem } from "@/types";

export type FaqSectionProps = {
  faqs?: readonly FaqItem[];
  showMoreLink?: boolean;
  className?: string;
};

export function FaqSection({
  faqs = landingFaqs,
  showMoreLink = true,
  className,
}: FaqSectionProps) {
  return (
    <Section
      id="faq"
      className={cn("border-t border-border bg-background-deep/65", className)}
    >
      <Container className="flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow={faqSectionContent.eyebrow}
              title={faqSectionContent.title}
              description={faqSectionContent.description}
            />
            {showMoreLink ? (
              <Link
                href={faqSectionContent.moreLinkHref}
                className={cn(
                  buttonVariants({ variant: "outline", size: "md" }),
                  "group w-fit shrink-0",
                )}
              >
                <span>{faqSectionContent.moreLinkLabel}</span>
                <Icon
                  name="arrowLeft"
                  size={16}
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
              </Link>
            ) : null}
          </div>
        </Reveal>
        <Reveal delay={75}>
          <div className="grid gap-4 lg:grid-cols-2">
            {faqs.map((faq, idx) => (
              <FaqItemRow
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                defaultOpen={idx === 0}
              />
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
