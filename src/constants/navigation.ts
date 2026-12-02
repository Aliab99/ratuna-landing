import type { NavItem } from "@/types";

export const mainNavItems: readonly NavItem[] = [
  { label: "صفحه اصلی", href: "/" },
  { label: "امکانات", href: "/features" },
  { label: "نحوه کار", href: "/how-it-works" },
  { label: "امنیت", href: "/security" },
  { label: "درباره ما", href: "/about" },
  { label: "سؤالات متداول", href: "/faq" },
];

export const headerCtaItem: NavItem = {
  label: "شروع استفاده",
  href: "/request-access",
};

export const footerNavItems: readonly NavItem[] = [
  { label: "صفحه اصلی", href: "/" },
  { label: "امکانات", href: "/features" },
  { label: "نحوه کار", href: "/how-it-works" },
  { label: "امنیت", href: "/security" },
  { label: "درباره راتونا", href: "/about" },
];

export const footerLegalItems: readonly NavItem[] = [
  { label: "سؤالات متداول", href: "/faq" },
  { label: "درخواست دسترسی", href: "/request-access" },
  { label: "حریم خصوصی", href: "/privacy" },
  { label: "قوانین استفاده", href: "/terms" },
];
