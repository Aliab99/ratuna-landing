import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { InteractiveWorkspaceDemo } from "@/components/molecules/InteractiveWorkspaceDemo";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { productDemoContent } from "@/constants";
import { cn } from "@/lib/cn";

export type ProductDemoSectionProps = {
  className?: string;
};

export function ProductDemoSection({ className }: ProductDemoSectionProps) {
  return (
    <Section className={cn("border-t border-border", className)}>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex flex-col gap-8">
              <SectionHeader
                eyebrow={productDemoContent.eyebrow}
                title={productDemoContent.title}
                description={productDemoContent.description}
              />

              <ul className="flex flex-col gap-4">
                {productDemoContent.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] bg-brand text-accent">
                      <Icon name="check" size={15} />
                    </span>
                    <Text variant="body" className="text-foreground/90">
                      {benefit}
                    </Text>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-7">
            <InteractiveWorkspaceDemo scenarios={productDemoContent.scenarios} />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
