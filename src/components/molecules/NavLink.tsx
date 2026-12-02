"use client";

import { usePathname } from "next/navigation";
import { Link } from "@/components/atoms/Link";
import { cn } from "@/lib/cn";

export type NavLinkProps = {
  href: string;
  label: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
};

export function NavLink({
  href,
  label,
  external = false,
  onClick,
  className,
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive =
    !external &&
    !href.startsWith("/#") &&
    (href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      external={external}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors duration-200",
        isActive
          ? "font-semibold text-brand after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-accent"
          : "text-foreground-muted hover:text-brand",
        className,
      )}
    >
      {label}
    </Link>
  );
}
