"use client";

import { useState } from "react";
import { Icon } from "@/components/atoms/Icon";
import { BentoFeatureCard } from "@/components/molecules/BentoFeatureCard";
import { cn } from "@/lib/cn";
import type { FeatureCategory, FeatureItem } from "@/types";

export type FeatureFilterGridProps = {
  items: readonly FeatureItem[];
  filters: readonly { id: FeatureCategory; label: string }[];
  className?: string;
};

export function FeatureFilterGrid({
  items,
  filters,
  className,
}: FeatureFilterGridProps) {
  const [activeCategory, setActiveCategory] = useState<FeatureCategory>("all");

  const filteredItems =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="فیلتر امکانات راتونا"
          className="flex flex-wrap items-center gap-1.5 rounded-[6px] border border-border bg-background-deep p-1.5"
        >
          {filters.map((filter) => {
            const isSelected = filter.id === activeCategory;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(filter.id)}
                className={cn(
                  "cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] px-4 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm",
                  isSelected
                    ? "bg-brand text-brand-foreground shadow-sm"
                    : "text-foreground-muted hover:text-brand",
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs text-foreground-muted tabular-nums">
          <Icon name="filter" size={15} className="text-brand" />
          <span>نمایش {filteredItems.length} ماژول تخصصی</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-6">
        {filteredItems.map((item) => (
          <BentoFeatureCard
            key={item.title}
            title={item.title}
            description={item.description}
            icon={item.icon}
            featured={item.featured}
            categoryLabel={item.categoryLabel}
            highlights={item.highlights}
            className={
              activeCategory === "all" && item.featured
                ? "md:col-span-3"
                : activeCategory === "all"
                  ? "md:col-span-3 lg:col-span-2"
                  : "md:col-span-3"
            }
          />
        ))}
      </div>
    </div>
  );
}
