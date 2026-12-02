"use client";

import { useState } from "react";
import { Icon } from "@/components/atoms/Icon";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";
import type { ProcessStep } from "@/types";

export type InteractiveProcessExplorerProps = {
  steps: readonly ProcessStep[];
  previewHint: string;
  className?: string;
};

export function InteractiveProcessExplorer({
  steps,
  previewHint,
  className,
}: InteractiveProcessExplorerProps) {
  const [selectedNumber, setSelectedNumber] = useState<string>(
    steps[0]?.number ?? "",
  );

  const activeStep =
    steps.find((step) => step.number === selectedNumber) ?? steps[0];

  const activeIndex = Math.max(
    0,
    steps.findIndex((step) => step.number === activeStep?.number),
  );
  const progressWidthClass =
    activeIndex === 0 ? "w-1/3" : activeIndex === 1 ? "w-2/3" : "w-full";

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div
        aria-hidden="true"
        className="hidden h-1 w-full overflow-hidden rounded-full bg-border md:block"
      >
        <div
          className={cn(
            "h-full rounded-full bg-accent transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            progressWidthClass,
          )}
        />
      </div>

      <ol className="grid gap-6 md:grid-cols-3">
        {steps.map((step) => {
          const isSelected = step.number === activeStep?.number;
          return (
            <li key={step.number} className="flex">
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedNumber(step.number)}
                className={cn(
                  "flex w-full cursor-pointer flex-col gap-4 rounded-lg border bg-surface p-6 text-start transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-7",
                  isSelected
                    ? "-translate-y-0.5 border-brand/55 shadow-lg"
                    : "border-border hover:-translate-y-1 hover:border-brand/35",
                )}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-display text-2xl font-bold text-brand tabular-nums">
                    {step.number}
                  </span>
                  <span
                    className={cn(
                      "text-xs font-medium transition-colors",
                      isSelected ? "text-accent-text" : "text-foreground-subtle",
                    )}
                  >
                    {isSelected ? "نمونه فعال" : "مشاهده نمونه"}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <Text variant="h3">{step.title}</Text>
                  <Text variant="muted">{step.description}</Text>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      {activeStep?.sampleOutput ? (
        <div
          key={activeStep.number}
          aria-live="polite"
          className="animate-fade-up-fast flex flex-col gap-2 rounded-lg border border-border-strong bg-surface p-5 shadow-sm sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-brand">
              <Icon name="fileCheck" size={16} className="text-accent-text" />
              <span>
                مرحله {activeStep.number} · {activeStep.sampleLabel}
              </span>
            </div>
            <span className="text-xs text-foreground-subtle">{previewHint}</span>
          </div>
          {activeStep.sampleTitle ? (
            <Text variant="h4" className="pt-1 text-foreground">
              {activeStep.sampleTitle}
            </Text>
          ) : null}
          <Text variant="muted">{activeStep.sampleOutput}</Text>
        </div>
      ) : null}
    </div>
  );
}
