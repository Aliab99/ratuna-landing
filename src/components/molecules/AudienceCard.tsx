import { Icon, type IconName } from "@/components/atoms/Icon";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";

export type AudienceCardProps = {
  title: string;
  description: string;
  icon: IconName;
  className?: string;
};

export function AudienceCard({
  title,
  description,
  icon,
  className,
}: AudienceCardProps) {
  return (
    <article
      className={cn(
        "group relative flex flex-col gap-4 overflow-hidden rounded-lg border border-border-ivory bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-lg",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-right scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-brand text-accent transition-transform duration-300 group-hover:scale-105">
        <Icon name={icon} size={20} />
      </div>
      <div className="flex flex-col gap-2">
        <Text variant="h3" tone="ivory">
          {title}
        </Text>
        <Text variant="muted" tone="ivory">
          {description}
        </Text>
      </div>
    </article>
  );
}
