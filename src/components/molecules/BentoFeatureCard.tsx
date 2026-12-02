import { Icon, type IconName } from "@/components/atoms/Icon";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";

export type BentoFeatureCardProps = {
  title: string;
  description: string;
  icon: IconName;
  featured?: boolean;
  categoryLabel?: string;
  highlights?: readonly string[];
  className?: string;
};

export function BentoFeatureCard({
  title,
  description,
  icon,
  featured = false,
  categoryLabel,
  highlights,
  className,
}: BentoFeatureCardProps) {
  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between gap-5 overflow-hidden rounded-lg border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8",
        featured
          ? "border-border-strong shadow-sm hover:border-brand/45"
          : "border-border hover:border-brand/35",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-right scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-brand text-accent shadow-xs transition-transform duration-300 group-hover:scale-105">
          <Icon name={icon} size={22} />
        </div>
        {categoryLabel ? (
          <Text variant="small" className="text-foreground-subtle">
            {categoryLabel}
          </Text>
        ) : null}
      </div>

      <div className="flex flex-col gap-3">
        <Text variant="h3">{title}</Text>
        <Text variant="muted">{description}</Text>

        {highlights && highlights.length > 0 ? (
          <ul className="mt-1 flex flex-col gap-1.5 border-t border-border pt-3">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs text-foreground-muted"
              >
                <Icon
                  name="check"
                  size={14}
                  className="mt-0.5 shrink-0 text-accent-text"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
