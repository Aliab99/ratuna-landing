import Image from "next/image";
import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { Breadcrumb } from "@/components/molecules/Breadcrumb";
import { cn } from "@/lib/cn";
import type { BreadcrumbItem, NavItem, PageHeroImage } from "@/types";

export type PageHeroSectionProps = {
  breadcrumbs: readonly BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  highlights?: readonly string[];
  image?: PageHeroImage;
  primaryCta?: NavItem;
  secondaryCta?: NavItem;
  className?: string;
};

export function PageHeroSection({
  breadcrumbs,
  eyebrow,
  title,
  description,
  highlights,
  image,
  primaryCta,
  secondaryCta,
  className,
}: PageHeroSectionProps) {
  return (
    <Section
      className={cn(
        "relative overflow-hidden border-b border-border pt-10 pb-14 sm:pt-14 sm:pb-18",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="bg-gold-glow pointer-events-none absolute -top-24 start-1/4 h-72 w-72 rounded-full blur-3xl"
      />

      <Container className="relative z-10">
        <div
          className={cn(
            "grid items-stretch gap-10 lg:gap-12",
            image ? "lg:grid-cols-12" : "max-w-3xl",
          )}
        >
          {/* Copy Column */}
          <div
            className={cn(
              "flex flex-col items-start justify-center gap-5",
              image ? "lg:col-span-7" : "",
            )}
          >
            <Breadcrumb items={breadcrumbs} />
            <Text variant="eyebrow" className="animate-hero-enter">
              {eyebrow}
            </Text>
            <Text
              variant="h1"
              className="animate-hero-enter hero-delay-1 max-w-2xl text-balance"
            >
              {title}
            </Text>
            <Text
              variant="lead"
              className="animate-hero-enter hero-delay-2 max-w-2xl"
            >
              {description}
            </Text>

            {primaryCta || secondaryCta ? (
              <div className="animate-hero-enter hero-delay-3 flex flex-wrap items-center gap-3.5 pt-2">
                {primaryCta ? (
                  <Link
                    href={primaryCta.href}
                    className={cn(
                      buttonVariants({ variant: "primary", size: "md" }),
                      "btn-sheen group",
                    )}
                  >
                    <span>{primaryCta.label}</span>
                    <Icon
                      name="arrowLeft"
                      size={16}
                      className="transition-transform duration-200 group-hover:-translate-x-1"
                    />
                  </Link>
                ) : null}
                {secondaryCta ? (
                  <Link
                    href={secondaryCta.href}
                    className={buttonVariants({ variant: "outline", size: "md" })}
                  >
                    {secondaryCta.label}
                  </Link>
                ) : null}
              </div>
            ) : null}

            {highlights && highlights.length > 0 ? (
              <div className="animate-hero-enter hero-delay-4 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-border pt-4 text-xs font-medium text-foreground-muted sm:text-sm">
                {highlights.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {idx > 0 ? (
                      <span aria-hidden="true" className="text-border-strong">
                        ·
                      </span>
                    ) : null}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          {/* Editorial Photograph Column */}
          {image ? (
            <figure className="animate-hero-visual relative flex flex-col lg:col-span-5">
              <div
                aria-hidden="true"
                className="bg-dot-matrix pointer-events-none absolute -top-4 -end-4 h-24 w-24 opacity-45"
              />
              <div className="relative flex flex-1 flex-col overflow-hidden rounded-lg border border-border-strong bg-surface p-2 shadow-md">
                <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-[6px] bg-background-deep">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    priority
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center gap-2.5 px-2.5 pt-3 pb-1.5 text-xs leading-6 text-foreground-muted">
                  <Icon name="scale" size={15} className="text-brand" />
                  <span>{image.caption}</span>
                </figcaption>
              </div>
            </figure>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
