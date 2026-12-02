export const siteConfig = {
  name: "راتونا",
  englishName: "Ratuna",
  title: "راتونا | دستیار هوش مصنوعی وکلا و حقوقدانان",
  description:
    "راتونا دستیار هوش مصنوعی برای وکلا و حقوقدانان است؛ تنظیم پیش‌نویس لایحه و دادخواست، پژوهش حقوقی با ارجاع به قانون و مدیریت پرونده در یک پلتفرم امن.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.APP_URL ||
    "http://localhost:3000",
  contactEmail: "access@ratuna.ir",
  locale: "fa_IR",
  language: "fa",
  direction: "rtl",
  themeColor: "#0B3A2D",
  backgroundColor: "#FCFBF7",
  logo: {
    src: "/assets/aistudio/Asset_2_4x_36fa4cda.png",
    alt: "لوگوی رسمی راتونا",
    width: 493,
    height: 393,
  },
} as const;
