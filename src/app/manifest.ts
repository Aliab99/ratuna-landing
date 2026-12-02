import type { MetadataRoute } from "next";
import { siteConfig } from "@/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.title,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: siteConfig.backgroundColor,
    theme_color: siteConfig.themeColor,
    lang: siteConfig.language,
    dir: siteConfig.direction,
    icons: [
      {
        src: siteConfig.logo.src,
        sizes: `${siteConfig.logo.width}x${siteConfig.logo.height}`,
        type: "image/png",
      },
    ],
  };
}
