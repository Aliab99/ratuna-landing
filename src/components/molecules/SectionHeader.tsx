import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";

export type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  tone?: "default" | "ivory";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "start",
  tone = "default",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center"
          ? "mx-auto max-w-2xl items-center text-center"
          : "max-w-2xl",
        className,
      )}
    >
      {eyebrow ? (
        <Text variant="eyebrow" tone={tone}>
          {eyebrow}
        </Text>
      ) : null}
      <Text variant="h2" tone={tone}>
        {title}
      </Text>
      {description ? (
        <Text variant="lead" tone={tone}>
          {description}
        </Text>
      ) : null}
    </div>
  );
}
