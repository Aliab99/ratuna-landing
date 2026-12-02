---
alwaysApply: true
---
# SSR and SEO First

## Required Pattern for Every New Page

```tsx
import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms/JsonLd";
import { createPageMetadata } from "@/lib/seo/metadata";
import { createWebPageSchema } from "@/lib/seo/json-ld";

export const metadata: Metadata = createPageMetadata({
  title: "Page Title",
  description: "Page description",
  path: "/route-path",
});

export default function Page() {
  const jsonLd = [createWebPageSchema({ title: "...", description: "...", path: "/route-path" })];
  return (
    <>
      <JsonLd data={jsonLd} />
      {/* content */}
    </>
  );
}
```

## SEO Checklist

- Use `createPageMetadata` from `@/lib/seo/metadata` — never hand-roll metadata
- FAQ → `createFaqPageSchema` | breadcrumb → `createBreadcrumbSchema`
- New route → add to `src/app/sitemap.ts`
- `noIndex: true` only for private/temporary pages
- **One `<h1>` per page** — use `Text variant="h1"`
- Semantic HTML: `<main>`, `<section>`, `<nav aria-label="...">`, `<header>`, `<footer>`

## SSR — Server Components by Default

- `page.tsx` and `layout.tsx` are always Server Components
- Fetch data in Server Components or `layout` — never in `useEffect`
- Use `generateStaticParams` / `generateMetadata` for dynamic routes
- Indexable content must be in the initial HTML — not after hydration

## Existing SEO Files

| File | Role |
|------|------|
| `src/lib/seo/metadata.ts` | Metadata API helpers |
| `src/lib/seo/json-ld.ts` | Schema builders |
| `src/app/sitemap.ts` | sitemap.xml |
| `src/app/robots.ts` | robots.txt |
| `src/app/manifest.ts` | PWA manifest |
| `src/app/opengraph-image.tsx` | OG image |

## Forbidden

- `use client` in `page.tsx` (except error boundaries)
- Client-side fetch for SEO-critical content
- Duplicate title/description across pages
- `<div>` instead of semantic tags without good reason
