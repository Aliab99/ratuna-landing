import Image from "next/image";
import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { heroContent } from "@/constants";
import { cn } from "@/lib/cn";

export type HeroSectionProps = {
  className?: string;
};

export function HeroSection({ className }: HeroSectionProps) {
  return (
    <Section
      className={cn(
        "relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24",
        className,
      )}
    >
      {/* Decorative blurred radial gold glow blobs */}
      <div
        aria-hidden="true"
        className="bg-gold-glow pointer-events-none absolute -top-28 start-1/4 h-96 w-96 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-gold-glow pointer-events-none absolute -bottom-24 end-10 h-80 w-80 rounded-full blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy Column */}
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <Text variant="eyebrow" className="animate-fade-up">
              {heroContent.eyebrow}
            </Text>
            <Text variant="h1" className="animate-fade-up-1">
              {heroContent.title}
            </Text>
            <Text variant="lead" className="animate-fade-up-2 max-w-xl">
              {heroContent.subtitle}
            </Text>

            <div className="animate-fade-up-3 flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={heroContent.primaryCta.href}
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "group relative overflow-hidden transition-transform duration-200 hover:-translate-y-0.5",
                )}
              >
                <span
                  aria-hidden="true"
                  className="animate-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-white/45"
                />
                <span className="relative z-10">{heroContent.primaryCta.label}</span>
                <Icon
                  name="arrowLeft"
                  size={18}
                  className="relative z-10 transition-transform duration-200 group-hover:-translate-x-1"
                />
              </Link>
              <Link
                href={heroContent.secondaryCta.href}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "transition-transform duration-200 hover:-translate-y-0.5",
                )}
              >
                {heroContent.secondaryCta.label}
              </Link>
            </div>

            <div className="animate-fade-up-3 flex items-center gap-2.5 pt-2 text-xs text-foreground-muted sm:text-sm">
              <Icon name="shield" size={16} className="text-brand" />
              <p>{heroContent.trustLine}</p>
            </div>
          </div>

          {/* Visual Frame Column */}
          <div className="animate-fade-up-delay relative lg:col-span-6">
            {/* Subtle dotted pattern decoration near the image frame */}
            <div
              aria-hidden="true"
              className="bg-dot-matrix animate-dot-drift pointer-events-none absolute -bottom-5 -start-5 hidden h-40 w-40 sm:block"
            />
            <div
              aria-hidden="true"
              className="bg-dot-matrix animate-dot-drift pointer-events-none absolute -top-5 -end-5 hidden h-32 w-32 sm:block"
            />

            <div className="group relative overflow-hidden rounded-[6px] border border-border-strong bg-surface p-2 shadow-xl transition-colors duration-300 hover:border-brand/40">
              <div className="overflow-hidden rounded-[4px]">
                <Image
                  src={heroContent.image.src}
                  alt={heroContent.image.alt}
                  width={heroContent.image.width}
                  height={heroContent.image.height}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Floating glass mini-card */}
              <div className="animate-float-gentle absolute bottom-5 start-5 max-w-xs rounded-[6px] border border-border-strong bg-surface/94 px-4 py-3 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-brand text-accent">
                    <Icon name="calendarClock" size={16} />
                  </span>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2 items-center justify-center">
                        <span
                          aria-hidden="true"
                          className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent"
                        />
                        <span
                          aria-hidden="true"
                          className="relative inline-flex h-2 w-2 rounded-full bg-accent"
                        />
                      </span>
                      <span className="text-xs font-semibold text-foreground sm:text-sm">
                        {heroContent.floatingDeadlineCard.label}
                      </span>
                    </div>
                    <span className="text-[11px] text-foreground-muted">
                      {heroContent.floatingDeadlineCard.sublabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
