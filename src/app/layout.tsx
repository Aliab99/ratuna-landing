import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { siteConfig } from "@/config";
import { createPageMetadata } from "@/lib/seo";
import "./globals.css";

const iransans = localFont({
  src: [
    {
      path: "../assets/fonts/iransans/IRANSansWeb_UltraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../assets/fonts/iransans/IRANSansWeb_Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../assets/fonts/iransans/IRANSansWeb.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/iransans/IRANSansWeb_Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/iransans/IRANSansWeb_Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-iransans",
});

export const metadata: Metadata = createPageMetadata();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={siteConfig.language}
      dir={siteConfig.direction}
      className={iransans.variable}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
