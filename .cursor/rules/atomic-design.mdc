---
alwaysApply: true
---
# Atomic Design

## Layer Responsibilities

| Layer | Responsibility | Examples |
|-------|----------------|----------|
| **atoms** | Base UI, no business logic | Button, Text, Link, Input, Icon |
| **molecules** | Compose 2+ atoms | NavLink, SectionHeader, PlanCard |
| **organisms** | Standalone UI sections | Header, HeroSection, PricingSection |
| **templates** | Page layout (compose organisms) | MainLayout, LandingPage |

## Dependency Rules (one-way only)

```
pages → templates → organisms → molecules → atoms
```

- atom → atom ✅ | atom → molecule ❌
- molecule → atom ✅ | molecule → organism ❌
- organism → molecule/atom ✅ | organism → template ❌

## Component File Pattern

```tsx
import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";

export type MyComponentProps = {
  title: string;
  className?: string;
};

export function MyComponent({ title, className }: MyComponentProps) {
  return (
    <div className={cn("...", className)}>
      <Text variant="h3">{title}</Text>
    </div>
  );
}
```

## Exports

- Named exports only (no default) — `export function Button`
- Props type: `ComponentNameProps` — always exported
- Each layer has a barrel file: `index.ts` — export new components there

## Styling

- `cn()` from `@/lib/cn` to merge classes
- CVA for variants (e.g. `buttonVariants`)
- Design tokens from `globals.css` — no hardcoded colors/spacing
- Reuse existing atoms: `Text`, `Button`, `Link`, `Container`, `Section`

## Data and Config

- Landing/nav data lives in `src/constants/` — organisms only consume it
- Optional props with defaults from constants: `faqs = landingFaqs`

## Naming

- atoms: simple name (`Button.tsx`)
- molecules: descriptive compound (`SectionHeader.tsx`)
- organisms: section + Section suffix (`HeroSection.tsx`, `FaqSection.tsx`)
- templates: Layout/Page suffix (`MainLayout.tsx`, `LandingPage.tsx`)
