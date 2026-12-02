import test from "node:test";
import assert from "node:assert/strict";
import { siteConfig } from "@/config";
import { buildCanonicalUrl, createPageMetadata } from "./metadata";

test("buildCanonicalUrl normalizes root and nested paths", () => {
  const rootUrl = buildCanonicalUrl("/");
  const nestedUrl = buildCanonicalUrl("privacy");

  assert.equal(rootUrl.endsWith("/"), false);
  assert.equal(nestedUrl.endsWith("/privacy"), true);
});

test("createPageMetadata populates Ratuna default SEO fields and canonical", () => {
  const metadata = createPageMetadata({
    title: siteConfig.title,
    description: siteConfig.description,
    path: "/",
  });

  assert.equal(metadata.title, "راتونا | دستیار هوش مصنوعی وکلا و حقوقدانان");
  assert.equal(metadata.description, siteConfig.description);
  assert.equal(metadata.openGraph?.locale, "fa_IR");
  assert.equal(metadata.robots, undefined);
});

test("createPageMetadata sets robots noindex when noIndex is true", () => {
  const metadata = createPageMetadata({
    title: "صفحه خصوصی",
    description: "این صفحه نباید ایندکس شود.",
    path: "/private",
    noIndex: true,
  });

  assert.deepEqual(metadata.robots, { index: false, follow: false });
});
