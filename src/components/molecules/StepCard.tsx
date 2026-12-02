import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";

export type StepCardProps = {
  number: string;
  title: string;
  description: string;
  className?: string;
};

export function StepCard({
  number,
  title,
  description,
  className,
}: StepCardProps) {
  return (
    <li
      className={cn(
        "flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 shadow-xs transition-colors duration-200 hover:border-brand/40 sm:p-7",
        className,
      )}
    >
      <span className="font-display text-2xl font-bold text-brand tabular-nums">
        {number}
      </span>
      <div className="flex flex-col gap-2">
        <Text variant="h3">{title}</Text>
        <Text variant="muted">{description}</Text>
      </div>
    </li>
  );
}
