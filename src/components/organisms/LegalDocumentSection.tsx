import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";
import type { LegalClause, NavItem } from "@/types";

export type LegalDocumentSectionProps = {
  sidebarTitle: string;
  clauses: readonly LegalClause[];
  relatedLinks: readonly NavItem[];
  className?: string;
};

export function LegalDocumentSection({
  sidebarTitle,
  clauses,
  relatedLinks,
  className,
}: LegalDocumentSectionProps) {
  return (
    <Section className={cn("bg-background-deep/55", className)}>
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Clauses Column */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            {clauses.map((clause) => (
              <Reveal key={clause.id}>
                <article
                  id={clause.id}
                  className="scroll-mt-28 flex flex-col gap-3 rounded-lg border border-border bg-surface p-6 shadow-xs sm:p-8"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-bold text-accent-text tabular-nums">
                      {clause.number}
                    </span>
                    <Text as="h2" variant="h3">
                      {clause.title}
                    </Text>
                  </div>

                  <Text variant="body" className="text-foreground-muted">
                    {clause.body}
                  </Text>

                  {clause.points && clause.points.length > 0 ? (
                    <ul className="mt-1 flex flex-col gap-2.5 border-t border-border pt-4">
                      {clause.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-7 text-foreground-muted"
                        >
                          <Icon
                            name="check"
                            size={16}
                            className="mt-1.5 text-brand"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>

          {/* Sticky Index & Related Legal Links */}
          <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-4">
            <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 shadow-xs">
              <Text variant="h3" className="text-base">
                {sidebarTitle}
              </Text>
              <nav aria-label={sidebarTitle}>
                <ol className="flex flex-col divide-y divide-border">
                  {clauses.map((clause) => (
                    <li key={clause.id}>
                      <a
                        href={`#${clause.id}`}
                        className="flex items-baseline gap-2.5 py-2.5 text-sm text-foreground-muted transition-colors hover:text-brand"
                      >
                        <span className="font-display text-xs font-bold text-accent-text tabular-nums">
                          {clause.number}
                        </span>
                        <span>{clause.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>

            <div className="flex flex-col gap-3 rounded-lg border border-border-strong bg-surface-ivory p-6">
              <Text variant="h3" className="text-base">
                صفحات مرتبط
              </Text>
              <nav aria-label="صفحات حقوقی مرتبط" className="flex flex-col gap-2">
                {relatedLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center justify-between rounded-[4px] border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-brand/40 hover:text-brand"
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
              <Link
                href="/"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "mt-2 w-full justify-center",
                )}
              >
                بازگشت به صفحه اصلی
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
