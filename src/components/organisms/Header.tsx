import { BrandLogo } from "@/components/atoms/BrandLogo";
import { buttonVariants } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Link } from "@/components/atoms/Link";
import { MobileMenu } from "@/components/molecules/MobileMenu";
import { NavLink } from "@/components/molecules/NavLink";
import { headerCtaItem, mainNavItems } from "@/constants";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/types";

export type HeaderProps = {
  navItems?: readonly NavItem[];
  ctaItem?: NavItem;
  className?: string;
};

export function Header({
  navItems = mainNavItems,
  ctaItem = headerCtaItem,
  className,
}: HeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-border bg-background/92 shadow-[0_8px_24px_-18px_rgba(13,43,34,0.2)] backdrop-blur-md transition-colors duration-200",
        className,
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-6 lg:gap-8">
          <Link href="/" aria-label="راتونا — صفحه اصلی">
            <BrandLogo size="sm" />
          </Link>

          <nav
            aria-label="منوی اصلی"
            className="hidden items-center gap-5 md:flex lg:gap-7"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                external={item.external}
              />
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={ctaItem.href}
              className={cn(
                buttonVariants({ variant: "primary", size: "sm" }),
                "hidden md:inline-flex",
              )}
            >
              {ctaItem.label}
            </Link>
            <MobileMenu navItems={navItems} ctaItem={ctaItem} />
          </div>
        </div>
      </Container>
    </header>
  );
}
