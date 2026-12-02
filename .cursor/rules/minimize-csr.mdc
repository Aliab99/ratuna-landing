---
alwaysApply: true
---
# Minimize CSR

## Default: Server Component

Start without `"use client"`. Add it only when **impossible without it**.

## Valid Reasons for `"use client"`

- `useState`, `useEffect`, `useRef`, and other hooks
- Event handlers: `onClick`, `onChange`, `onSubmit`
- Browser APIs: `window`, `matchMedia`, `localStorage`
- Client-only libraries

## Prefer SSR-Native Over JavaScript

```tsx
// ✅ FAQ — no JS
<details open={defaultOpen}>
  <summary>{question}</summary>
  <p>{answer}</p>
</details>

// ✅ Tab switch — CSS + radio (see ProductShowcaseSection)
<input type="radio" name="tab" id="tab-1" className="sr-only" />
<label htmlFor="tab-1">Tab 1</label>

// ✅ Responsive — Tailwind md:/lg: not useMediaQuery
<div className="hidden md:flex">...</div>
```

## Island Pattern — Keep Client Boundaries Small

```tsx
// ✅ Server organism + small client molecule
export function ProductSection() {
  return <section><InteractiveTabs /></section>; // only InteractiveTabs is client
}

// ❌ Entire section as client
"use client";
export function ProductSection() { ... }
```

## Current Client Components in This Project

- `Header` — mobile menu toggle
- `NavLink` — active route detection
- `TabPill` — tab with onClick (prefer CSS radio like ProductShowcase)
- `useMediaQuery` — last resort; Tailwind breakpoints first
- `error.tsx` — Next.js requirement

## Forbidden

- `"use client"` on atoms/molecules without a clear reason
- Fetching page content in `useEffect`
- `dynamic(..., { ssr: false })` for SEO content
- Client components for static content

## Before Adding a Client Component

1. Can this be solved with CSS/Tailwind?
2. Are `<details>`, `<dialog>`, or CSS `:target` sufficient?
3. Can the client boundary be limited to the smallest subtree?
