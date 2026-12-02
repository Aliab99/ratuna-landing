import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Reveal, type RevealDelay } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { problemValueContent } from "@/constants";
import { cn } from "@/lib/cn";

export type ProblemValueSectionProps = {
  className?: string;
};

const cardDelays: readonly RevealDelay[] = [0, 75, 150];

export function ProblemValueSection({ className }: ProblemValueSectionProps) {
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
            eyebrow={problemValueContent.eyebrow}
            title={problemValueContent.title}
            description={problemValueContent.description}
            tone="ivory"
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {problemValueContent.pains.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={cardDelays[idx % cardDelays.length]}
              className="flex"
            >
              <article className="group relative flex w-full flex-col gap-3 overflow-hidden rounded-lg border border-border-ivory bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-lg">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-right scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-brand text-accent transition-transform duration-300 group-hover:scale-105">
                  <Icon name={item.icon} size={20} />
                </div>
                <Text variant="h3" tone="ivory">
                  {item.title}
                </Text>
                <Text variant="muted" tone="ivory">
                  {item.description}
                </Text>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
