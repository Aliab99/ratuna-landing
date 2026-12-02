import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { InteractiveProcessExplorer } from "@/components/molecules/InteractiveProcessExplorer";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { howItWorksContent } from "@/constants";
import { cn } from "@/lib/cn";

export type HowItWorksSectionProps = {
  showMoreLink?: boolean;
  className?: string;
};

export function HowItWorksSection({
  showMoreLink = true,
  className,
}: HowItWorksSectionProps) {
  return (
    <Section
      id="how-it-works"
      className={cn("border-t border-border bg-background-deep/70", className)}
    >
      <Container className="flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow={howItWorksContent.eyebrow}
              title={howItWorksContent.title}
              description={howItWorksContent.description}
            />
            {showMoreLink ? (
              <Link
                href={howItWorksContent.moreLinkHref}
                className={cn(
                  buttonVariants({ variant: "outline", size: "md" }),
                  "group w-fit shrink-0",
                )}
              >
                <span>{howItWorksContent.moreLinkLabel}</span>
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
          <InteractiveProcessExplorer
            steps={howItWorksContent.steps}
            previewHint={howItWorksContent.previewHint}
          />
        </Reveal>
      </Container>
    </Section>
  );
}
