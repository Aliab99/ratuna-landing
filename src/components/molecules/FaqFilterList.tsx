"use client";

import { useState } from "react";
import { FaqItemRow } from "@/components/molecules/FaqItemRow";
import { cn } from "@/lib/cn";
import type { FaqCategory, FaqItem } from "@/types";

export type FaqFilterListProps = {
  items: readonly FaqItem[];
  filters: readonly { id: FaqCategory; label: string }[];
  className?: string;
};

export function FaqFilterList({
  items,
  filters,
  className,
}: FaqFilterListProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("all");

  const filteredItems =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <div
        role="tablist"
        aria-label="دسته‌بندی سؤالات متداول"
        className="flex w-fit flex-wrap items-center gap-1.5 rounded-[6px] border border-border bg-background-deep p-1.5"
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

      <div className="grid gap-4 lg:grid-cols-2">
        {filteredItems.map((faq, idx) => (
          <FaqItemRow
            key={faq.question}
            question={faq.question}
            answer={faq.answer}
            defaultOpen={idx === 0}
          />
        ))}
      </div>
    </div>
  );
}
