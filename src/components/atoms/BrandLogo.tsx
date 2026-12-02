import Image from "next/image";
import { siteConfig } from "@/config";
import { cn } from "@/lib/cn";

export type BrandLogoProps = {
  size?: "xs" | "sm" | "md";
  showWordmark?: boolean;
  showEnglish?: boolean;
  className?: string;
};

const markFrameBySize: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  xs: "h-7 w-8 p-1 rounded-[4px]",
  sm: "h-9 w-11 p-1.5 rounded-[6px]",
  md: "h-10 w-12 p-1.5 rounded-[6px]",
};

const wordmarkBySize: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  xs: "text-base",
  sm: "text-xl sm:text-2xl",
  md: "text-xl",
};

export function BrandLogo({
  size = "sm",
  showWordmark = true,
  showEnglish = false,
  className,
}: BrandLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 whitespace-nowrap shrink-0",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center border border-border-strong bg-surface shadow-sm",
          markFrameBySize[size],
        )}
      >
        <Image
          src={siteConfig.logo.src}
          alt={showWordmark ? "" : siteConfig.logo.alt}
          width={siteConfig.logo.width}
          height={siteConfig.logo.height}
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
          priority={size === "sm"}
        />
      </span>

      {showWordmark ? (
        <span
          className={cn(
            "inline-flex items-baseline gap-2 font-display font-bold text-foreground",
            wordmarkBySize[size],
          )}
        >
          <span>
            <span className="text-accent-text">ر</span>اتونا
          </span>
          {showEnglish ? (
            <span className="font-sans text-xs font-medium text-foreground-subtle">
              / {siteConfig.englishName}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
