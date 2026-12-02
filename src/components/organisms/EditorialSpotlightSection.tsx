import Image from "next/image";
import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";
import type { NavItem, PageHeroImage, SecurityPrinciple } from "@/types";

export type EditorialSpotlightSectionProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  image: PageHeroImage;
  items?: readonly SecurityPrinciple[];
  links?: readonly NavItem[];
  mediaPosition?: "start" | "end";
  className?: string;
};

const persianIndex = ["۰۱", "۰۲", "۰۳", "۰۴", "۰۵"] as const;

export function EditorialSpotlightSection({
  id,
  eyebrow,
  title,
  description,
  image,
  items,
  links,
  mediaPosition = "end",
  className,
}: EditorialSpotlightSectionProps) {
  return (
    <Section id={id} className={cn("relative", className)}>
      <Container>
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative & Numbered Editorial List */}
          <Reveal
            className={cn(
              "flex flex-col justify-center gap-6 lg:col-span-7",
              mediaPosition === "start" ? "lg:order-2" : "lg:order-1",
            )}
          >
            <div className="flex flex-col gap-3">
              <Text variant="eyebrow">{eyebrow}</Text>
              <Text variant="h2" className="max-w-2xl text-balance">
                {title}
              </Text>
              <Text variant="lead" className="max-w-2xl">
                {description}
              </Text>
            </div>

            {items && items.length > 0 ? (
              <ol className="flex flex-col divide-y divide-border border-y border-border">
                {items.map((item, idx) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-4 py-5 first:pt-4 last:pb-4"
                  >
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-brand text-accent">
                      <Icon name={item.icon} size={20} />
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-sm font-bold text-accent-text tabular-nums">
                          {persianIndex[idx] ?? `۰${idx + 1}`}
                        </span>
                        <Text variant="h3" className="text-base sm:text-lg">
                          {item.title}
                        </Text>
                      </div>
                      <Text variant="muted">{item.description}</Text>
                    </div>
                  </li>
                ))}
              </ol>
            ) : null}

            {links && links.length > 0 ? (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {links.map((link, idx) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      buttonVariants({
                        variant: idx === 0 ? "primary" : "outline",
                        size: "md",
                      }),
                      "group",
                    )}
                  >
                    <span>{link.label}</span>
                    <Icon
                      name="arrowLeft"
                      size={16}
                      className="transition-transform duration-200 group-hover:-translate-x-1"
                    />
                  </Link>
                ))}
              </div>
            ) : null}
          </Reveal>

          {/* Editorial Photograph */}
          <Reveal
            delay={150}
            className={cn(
              "flex flex-col lg:col-span-5",
              mediaPosition === "start" ? "lg:order-1" : "lg:order-2",
            )}
          >
            <figure className="flex flex-1 flex-col overflow-hidden rounded-lg border border-border-strong bg-surface p-2 shadow-sm">
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-[6px] bg-background-deep">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-2.5 pt-3 pb-1.5 text-xs leading-6 text-foreground-muted">
                {image.caption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
