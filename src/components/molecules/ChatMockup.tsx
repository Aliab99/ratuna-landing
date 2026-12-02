import { BrandLogo } from "@/components/atoms/BrandLogo";
import { Icon } from "@/components/atoms/Icon";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";
import type { ChatDemoDraft } from "@/types";

export type ChatMockupProps = {
  draft: ChatDemoDraft;
  className?: string;
};

export function ChatMockup({ draft, className }: ChatMockupProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 rounded-lg border border-border-strong bg-surface p-5 shadow-md sm:p-7",
        className,
      )}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2.5">
          <BrandLogo size="xs" showWordmark={false} />
          <Text variant="small" className="font-semibold text-foreground">
            کاربرگ هوشمند پرونده حقوقی
          </Text>
        </div>
        <Text variant="small" className="text-foreground-subtle">
          پیش‌نویس قابل ویرایش
        </Text>
      </div>

      {/* Lawyer Question Bubble */}
      <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-background-deep/75 p-4">
        <Text variant="small" className="font-semibold text-brand">
          {draft.questionLabel}
        </Text>
        <Text variant="body" className="text-foreground">
          {draft.question}
        </Text>
      </div>

      {/* Ratuna Cited Legal Answer */}
      <div className="flex flex-col gap-3 rounded-lg border border-border-strong bg-background p-4 sm:p-5">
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

      {/* Drafted Pleading Excerpt */}
      <div className="flex flex-col gap-2 rounded-lg border border-accent/45 bg-accent-soft/55 p-4">
        <div className="flex items-center gap-2">
          <Icon name="fileText" size={16} className="text-accent-text" />
          <Text variant="small" className="font-semibold text-foreground">
            {draft.pleadingTitle}
          </Text>
        </div>
        <Text variant="muted" className="text-foreground/90">
          {draft.pleadingExcerpt}
        </Text>
      </div>
    </div>
  );
}
