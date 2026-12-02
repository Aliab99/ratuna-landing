import NextLink from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type LinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> & {
  href: string;
  external?: boolean;
  children: ReactNode;
  className?: string;
};

export function Link({
  href,
  external = false,
  children,
  className,
  ...props
}: LinkProps) {
  const baseClassName = cn(
    "rounded-[4px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClassName}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <NextLink href={href} className={baseClassName} {...props}>
      {children}
    </NextLink>
  );
}
