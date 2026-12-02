import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { FaqFilterList } from "@/components/molecules/FaqFilterList";
import { siteConfig } from "@/config";
import { faqPageContent } from "@/constants";
import { cn } from "@/lib/cn";

export type FaqCatalogSectionProps = {
  className?: string;
};

export function FaqCatalogSection({ className }: FaqCatalogSectionProps) {
  const { sidebar } = faqPageContent;

  return (
    <Section className={cn("bg-background-deep/65", className)}>
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <FaqFilterList
              items={faqPageContent.items}
              filters={faqPageContent.filters}
            />
          </Reveal>

          <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-4">
            <div className="flex flex-col gap-4 rounded-lg border border-border-strong bg-surface p-6 shadow-xs sm:p-7">
              <Text variant="eyebrow">{sidebar.eyebrow}</Text>
              <Text as="h2" variant="h3">
                {sidebar.title}
              </Text>
              <Text variant="muted">{sidebar.description}</Text>

              <Link
                href={sidebar.primaryCta.href}
                className={cn(
                  buttonVariants({ variant: "primary", size: "md" }),
                  "btn-sheen group mt-1 w-full justify-center",
                )}
              >
                <span>{sidebar.primaryCta.label}</span>
                <Icon
                  name="arrowLeft"
                  size={16}
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
              </Link>

              <Link
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex items-center justify-center gap-2 pt-1 text-sm font-medium text-brand transition-colors hover:text-accent-text"
              >
                <Icon name="mail" size={16} />
                <span>{siteConfig.contactEmail}</span>
              </Link>
            </div>

            <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-6 shadow-xs">
              <Text variant="h3" className="text-base">
                بخش‌های پرکاربرد
              </Text>
              <nav aria-label="لینک‌های راهنمای سؤالات متداول" className="flex flex-col divide-y divide-border">
                {sidebar.quickLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center justify-between py-2.5 text-sm text-foreground-muted transition-colors hover:text-brand"
                  >
                    <span>{item.label}</span>
                    <Icon
                      name="arrowLeft"
                      size={15}
                      className="text-foreground-subtle transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-brand"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
