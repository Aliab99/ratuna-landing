"use client";

import { useState } from "react";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import { Button } from "@/components/atoms/Button";
import { Icon } from "@/components/atoms/Icon";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";
import type { WorkspaceScenario } from "@/types";

export type InteractiveWorkspaceDemoProps = {
  scenarios: readonly WorkspaceScenario[];
  className?: string;
};

export function InteractiveWorkspaceDemo({
  scenarios,
  className,
}: InteractiveWorkspaceDemoProps) {
  const [activeId, setActiveId] = useState<string>(scenarios[0]?.id ?? "");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeScenario =
    scenarios.find((scenario) => scenario.id === activeId) ?? scenarios[0];

  if (!activeScenario) {
    return null;
  }

  const { draft } = activeScenario;
  const isCopied = copiedId === activeScenario.id;

  async function handleCopyDraft() {
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(draft.pleadingExcerpt);
        copied = true;
      }
    } catch {
      // Fall back to execCommand below when Clipboard API permission is unavailable
    }

    if (!copied) {
      const textarea = document.createElement("textarea");
      textarea.value = draft.pleadingExcerpt;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      copied = document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    if (copied) {
      setCopiedId(activeScenario.id);
      window.setTimeout(() => {
        setCopiedId((current) =>
          current === activeScenario.id ? null : current,
        );
      }, 2000);
    }
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-5 rounded-lg border border-border-strong bg-surface p-5 shadow-xl sm:p-7",
        className,
      )}
    >
      {/* Top Bar + Scenario Switcher */}
      <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <BrandLogo size="xs" showWordmark={false} />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent"
                />
                <span
                  aria-hidden="true"
                  className="relative inline-flex h-2 w-2 rounded-full bg-accent"
                />
              </span>
              <Text variant="small" className="font-semibold text-foreground">
                کاربرگ هوشمند پرونده حقوقی
              </Text>
            </div>
            <span className="text-[11px] text-foreground-subtle">
              {activeScenario.badge}
            </span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="انتخاب سناریوی پرونده"
          className="flex flex-wrap items-center gap-1 rounded-[6px] border border-border bg-background-deep p-1"
        >
          {scenarios.map((scenario) => {
            const isSelected = scenario.id === activeScenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(scenario.id)}
                className={cn(
                  "cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] px-3 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected
                    ? "bg-brand text-brand-foreground shadow-sm"
                    : "text-foreground-muted hover:text-brand",
                )}
              >
                {scenario.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Scenario Content */}
      <div
        key={activeScenario.id}
        role="tabpanel"
        aria-label={activeScenario.tabLabel}
        className="flex flex-col gap-4"
      >
        {/* Lawyer Question Bubble */}
        <div className="animate-fade-up-fast flex flex-col gap-1.5 rounded-lg border border-border bg-background-deep/75 p-4">
          <Text variant="small" className="font-semibold text-brand">
            {draft.questionLabel}
          </Text>
          <Text variant="body" className="text-foreground">
            {draft.question}
          </Text>
        </div>

        {/* Ratuna Cited Legal Answer */}
        <div className="animate-fade-up-fast-1 flex flex-col gap-3 rounded-lg border border-border-strong bg-surface p-4 shadow-xs sm:p-5">
          <Text variant="small" className="font-semibold text-accent-text">
            {draft.answerLabel}
          </Text>
          <Text variant="muted" className="text-foreground/90">
            {draft.answer}
          </Text>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 text-xs text-foreground-muted">
            <span className="font-semibold text-brand">مستندات قانونی:</span>
            {draft.citations.map((citation, idx) => (
              <span key={citation} className="inline-flex items-center gap-2">
                {idx > 0 ? <span aria-hidden="true">·</span> : null}
                <span>{citation}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Drafted Pleading Excerpt + Interactive Copy Action */}
        <div className="animate-fade-up-fast-2 flex flex-col gap-2.5 rounded-lg border border-accent/45 bg-accent-soft/55 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Icon name="fileText" size={16} className="text-accent-text" />
              <Text variant="small" className="font-semibold text-foreground">
                {draft.pleadingTitle}
              </Text>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyDraft}
              aria-label="کپی متن پیش‌نویس"
              className="h-8 px-3 text-[11px]"
            >
              <Icon name={isCopied ? "check" : "copy"} size={14} />
              <span>{isCopied ? "کپی شد" : "کپی پیش‌نویس"}</span>
            </Button>
          </div>
          <Text variant="muted" className="text-foreground/90">
            {draft.pleadingExcerpt}
          </Text>
        </div>
      </div>
    </div>
  );
}
