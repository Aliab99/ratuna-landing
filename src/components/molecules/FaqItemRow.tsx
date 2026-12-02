import { Icon } from "@/components/atoms/Icon";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";

export type FaqItemRowProps = {
  question: string;
  answer: string;
  defaultOpen?: boolean;
  className?: string;
};

export function FaqItemRow({
  question,
  answer,
  defaultOpen = false,
  className,
}: FaqItemRowProps) {
  return (
    <details
      open={defaultOpen}
      className={cn(
        "group rounded-lg border border-border bg-surface px-6 py-5 transition-all duration-200 open:border-brand/40 open:shadow-sm",
        className,
      )}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        <span>{question}</span>
        <Icon
          name="chevronDown"
          size={18}
          className="text-brand transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <Text
        variant="muted"
        className="mt-4 border-t border-border pt-4 group-open:animate-fade-up-fast"
      >
        {answer}
      </Text>
    </details>
  );
}
