import { Container } from "@/components/atoms/Container";
import { Reveal, type RevealDelay } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { AudienceCard } from "@/components/molecules/AudienceCard";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { audienceContent } from "@/constants";
import { cn } from "@/lib/cn";

export type AudienceSectionProps = {
  className?: string;
};

const cardDelays: readonly RevealDelay[] = [0, 75, 150, 200];

export function AudienceSection({ className }: AudienceSectionProps) {
  return (
    <Section
      className={cn(
        "border-y border-border-ivory bg-surface-ivory",
        className,
      )}
    >
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeader
            eyebrow={audienceContent.eyebrow}
            title={audienceContent.title}
            description={audienceContent.description}
            tone="ivory"
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audienceContent.items.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={cardDelays[idx % cardDelays.length]}
              className="flex"
            >
              <AudienceCard
                title={item.title}
                description={item.description}
                icon={item.icon}
                className="w-full"
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
