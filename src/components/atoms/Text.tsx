import { cva, type VariantProps } from "class-variance-authority";
import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

export const textVariants = cva("", {
  variants: {
    variant: {
      h1: "font-display text-3xl font-bold leading-[1.3] text-balance sm:text-5xl lg:text-[3.35rem]",
      h2: "font-display text-2xl font-bold leading-[1.35] text-balance sm:text-3xl lg:text-[2.25rem]",
      h3: "font-display text-lg font-bold leading-[1.45] sm:text-xl",
      h4: "text-base font-semibold leading-snug",
      lead: "text-base leading-8 sm:text-lg",
      body: "text-sm leading-7 sm:text-base",
      muted: "text-sm leading-7",
      small: "text-xs font-medium leading-6",
      eyebrow: "text-xs font-semibold leading-6 text-accent-text sm:text-sm",
    },
    tone: {
      default: "",
      light: "",
      ivory: "",
    },
  },
  compoundVariants: [
    {
      variant: ["h1", "h2", "h3", "h4", "body"],
      tone: "default",
      className: "text-foreground",
    },
    {
      variant: ["lead", "muted", "small"],
      tone: "default",
      className: "text-foreground-muted",
    },
    {
      variant: ["h1", "h2", "h3", "h4", "body"],
      tone: "ivory",
      className: "text-ink",
    },
    {
      variant: ["lead", "muted", "small"],
      tone: "ivory",
      className: "text-ink-muted",
    },
    {
      variant: "eyebrow",
      tone: "ivory",
      className: "text-brand",
    },
  ],
  defaultVariants: {
    variant: "body",
    tone: "default",
  },
});

const defaultTagByVariant: Record<
  NonNullable<VariantProps<typeof textVariants>["variant"]>,
  ElementType
> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  lead: "p",
  body: "p",
  muted: "p",
  small: "span",
  eyebrow: "span",
};

export type TextProps = VariantProps<typeof textVariants> & {
  as?: ElementType;
  children: ReactNode;
  className?: string;
};

export function Text({
  variant = "body",
  tone = "default",
  as,
  children,
  className,
}: TextProps) {
  const Component = as ?? defaultTagByVariant[variant ?? "body"];

  return (
    <Component className={cn(textVariants({ variant, tone }), className)}>
      {children}
    </Component>
  );
}
