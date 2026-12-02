import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";
import { cn } from "@/lib/cn";
import type { BreadcrumbItem } from "@/types";

export type BreadcrumbProps = {
  items: readonly BreadcrumbItem[];
  className?: string;
};

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="مسیر صفحه" className={cn("w-full", className)}>
      <ol className="flex flex-wrap items-center gap-2 text-xs text-foreground-muted sm:text-sm">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;

          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              {idx > 0 ? (
                <Icon
                  name="chevronLeft"
                  size={14}
                  className="text-foreground-subtle"
                />
              ) : null}

              {isLast ? (
                <span aria-current="page" className="font-semibold text-brand">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className="text-foreground-muted hover:text-foreground"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
