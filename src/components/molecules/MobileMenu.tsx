"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/atoms/Button";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/types";

export type MobileMenuProps = {
  navItems: readonly NavItem[];
  ctaItem: NavItem;
  className?: string;
};

export function MobileMenu({ navItems, ctaItem, className }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className={cn("md:hidden", className)}>
      <Button
        variant="ghost"
        size="icon"
        aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Icon name={isOpen ? "close" : "menu"} size={22} />
      </Button>

      {isOpen ? (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full z-50 border-b border-border-strong bg-surface px-4 py-5 shadow-xl"
        >
          <nav aria-label="منوی موبایل" className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive =
                !item.external &&
                (item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  external={item.external}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "font-semibold text-brand"
                      : "text-foreground-muted hover:text-brand",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={ctaItem.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                buttonVariants({ variant: "primary", size: "md" }),
                "mt-2 w-full justify-center",
              )}
            >
              {ctaItem.label}
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
