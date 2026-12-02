---
alwaysApply: true
---
# Clean Code & TypeScript

## TypeScript

- Strict mode — no `any` (unless justified with a comment)
- Props/types in the same file, or `src/types/` for shared types
- `as const` for config objects (`siteConfig`)
- Prefer `type` over `interface` for props (project convention)

## Imports

```tsx
// ✅ Order: external → @/ internal → relative → types
import type { Metadata } from "next";
import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/types";
```

- Use `@/` path alias — avoid deep relative paths (`../../../`)
- Use `import type` for type-only imports

## Naming

- Components: PascalCase (`HeroSection`)
- Functions/variables: camelCase
- Constants: camelCase in constants files (`mainNavItems`)
- Files: PascalCase for components, camelCase for utils

## React Patterns

- Functional components only
- `forwardRef` for form elements (Button, Input)
- Set `displayName` after forwardRef
- List keys: stable and unique (`faq.question`, not index)
- Destructure props in the function signature

## Scope — Minimal Changes

- Only change code required by the task
- Reuse existing atoms/molecules — do not duplicate
- No one-line helpers, extra abstractions, or error handling for impossible edge cases

## Accessibility

- `aria-label` on icon-only buttons
- `aria-expanded` / `aria-controls` for toggle menus
- `<label htmlFor>` for form inputs
- Visible focus: `focus-visible:ring-2`

## Icons & Links

- iconsax-react via the `Icon` atom — no direct imports in organisms
- Internal links: `Link` atom (wraps `next/link`)
- External links: `Link external href="..."`

## Formatting

- Prettier + eslint-config-next — run `npm run lint` before committing
- Tailwind classes: follow prettier-plugin-tailwindcss sort order
