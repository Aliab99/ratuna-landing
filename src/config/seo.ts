import { siteConfig } from "@/config/site";

export const seoConfig = {
  defaultTitle: siteConfig.title,
  titleTemplate: `%s | ${siteConfig.name}`,
  defaultDescription: siteConfig.description,
  keywords: [
    "دستیار هوش مصنوعی وکیل",
    "هوش مصنوعی حقوقی",
    "تنظیم لایحه با هوش مصنوعی",
    "پژوهش حقوقی",
    "نرم‌افزار وکالت",
    "خلاصه‌سازی پرونده",
    "مدیریت پرونده",
    "دادخواست",
  ],
  twitterCard: "summary_large_image",
} as const;
