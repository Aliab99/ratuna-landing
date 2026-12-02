import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Reveal, type RevealDelay } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { aboutPageContent } from "@/constants";
import { cn } from "@/lib/cn";

export type AboutSectionProps = {
  className?: string;
};

const cardDelays: readonly RevealDelay[] = [0, 75, 150];

export function AboutSection({ className }: AboutSectionProps) {
  return (
    <Section className={cn("relative", className)}>
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeader
            eyebrow={aboutPageContent.hero.eyebrow}
            title="اصول طراحی راتونا برای جامعه حقوقی"
            description={aboutPageContent.hero.description}
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {aboutPageContent.pillars.map((pillar, idx) => (
            <Reveal
              key={pillar.title}
              delay={cardDelays[idx % cardDelays.length]}
              className="flex"
            >
              <article className="group relative flex w-full flex-col gap-4 overflow-hidden rounded-lg border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-right scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-brand text-accent transition-transform duration-300 group-hover:scale-105">
                  <Icon name={pillar.icon} size={22} />
                </div>
                <Text variant="h3">{pillar.title}</Text>
                <Text variant="muted">{pillar.description}</Text>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
