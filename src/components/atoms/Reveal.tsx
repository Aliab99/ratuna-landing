"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const delayClassMap = {
  0: "delay-0",
  75: "delay-75",
  150: "delay-150",
  200: "delay-200",
  300: "delay-300",
} as const;

export type RevealDelay = keyof typeof delayClassMap;

export type RevealProps = {
  children: ReactNode;
  delay?: RevealDelay;
  className?: string;
};

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    setIsHidden(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setIsHidden(false);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -24px 0px",
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
        delayClassMap[delay],
        isHidden
          ? "translate-y-7 scale-[0.985] opacity-0"
          : "translate-y-0 scale-100 opacity-100",
        className,
      )}
    >
      {children}
    </div>
  );
}
