import { BrandLogo } from "@/components/atoms/BrandLogo";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { Text } from "@/components/atoms/Text";
import { siteConfig } from "@/config";
import {
  footerContent,
  footerLegalItems,
  footerNavItems,
} from "@/constants";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/types";

export type FooterProps = {
  navItems?: readonly NavItem[];
  legalItems?: readonly NavItem[];
  className?: string;
};

export function Footer({
  navItems = footerNavItems,
  legalItems = footerLegalItems,
  className,
}: FooterProps) {
  return (
    <footer
      className={cn(
        "border-t border-border bg-background-deep py-14",
        className,
      )}
    >
      <Container className="flex flex-col gap-10">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="flex flex-col gap-3 md:col-span-5">
            <Link href="/" aria-label="راتونا — صفحه اصلی" className="w-fit">
              <BrandLogo size="md" showEnglish />
            </Link>
            <Text variant="muted" className="max-w-sm">
              {footerContent.tagline}
            </Text>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-3 md:col-span-3">
            <Text variant="h4" className="text-foreground">
              دسترسی سریع
            </Text>
            <nav aria-label="ناوبری فوتر" className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  external={item.external}
                  className="w-fit text-sm text-foreground-muted hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal & Contact */}
          <div className="flex flex-col gap-3 md:col-span-4">
            <Text variant="h4" className="text-foreground">
              قوانین و ارتباط
            </Text>
            <nav aria-label="لینک‌های حقوقی" className="flex flex-col gap-2">
              {legalItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-sm text-foreground-muted hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-1 inline-flex w-fit items-center gap-2 text-sm font-medium text-brand hover:text-accent-text"
            >
              <Icon name="mail" size={16} />
              <span>{siteConfig.contactEmail}</span>
            </Link>
          </div>
        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Text variant="small" className="text-foreground-muted">
            {footerContent.disclaimer}
          </Text>
          <Text variant="small" className="shrink-0 text-foreground-subtle">
            {footerContent.copyright}
          </Text>
        </div>
      </Container>
    </footer>
  );
}
