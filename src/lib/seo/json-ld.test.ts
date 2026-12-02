import test from "node:test";
import assert from "node:assert/strict";
import { landingFaqs } from "@/constants";
import {
  createBreadcrumbSchema,
  createFaqPageSchema,
  createOrganizationSchema,
  createSoftwareApplicationSchema,
  createWebPageSchema,
  createWebSiteSchema,
} from "./json-ld";

test("createOrganizationSchema and createWebSiteSchema output valid Ratuna entities", () => {
  const org = createOrganizationSchema();
  const site = createWebSiteSchema();

  assert.equal(org["@type"], "Organization");
  assert.equal(org["name"], "راتونا");
  assert.equal(org["alternateName"], "Ratuna");
  assert.equal(typeof org["logo"], "string");
  assert.ok((org["logo"] as string).endsWith("/assets/aistudio/Asset_2_4x_36fa4cda.png"));
  assert.equal(site["@type"], "WebSite");
  assert.equal(site["inLanguage"], "fa");
});

test("createSoftwareApplicationSchema outputs BusinessApplication without fake rating or offer", () => {
  const app = createSoftwareApplicationSchema();

  assert.equal(app["@type"], "SoftwareApplication");
  assert.equal(app["applicationCategory"], "BusinessApplication");
  assert.equal(app["inLanguage"], "fa");
  assert.equal(app["aggregateRating"], undefined);
  assert.equal(app["offers"], undefined);
});

test("createWebPageSchema generates valid Schema.org WebPage object", () => {
  const schema = createWebPageSchema({
    title: "راتونا",
    description: "دستیار هوش مصنوعی وکلا و حقوقدانان",
    path: "/",
  });

  assert.equal(schema["@context"], "https://schema.org");
  assert.equal(schema["@type"], "WebPage");
  assert.equal(schema["inLanguage"], "fa");
});

test("createFaqPageSchema matches visible landingFaqs questions and answers", () => {
  const schema = createFaqPageSchema(landingFaqs);

  assert.equal(schema["@type"], "FAQPage");
  const entities = schema["mainEntity"] as Array<Record<string, unknown>>;
  assert.equal(entities.length, landingFaqs.length);
  assert.ok(entities.length >= 6);
  assert.equal(entities[0]["name"], landingFaqs[0].question);
});

test("createBreadcrumbSchema generates 1-indexed ListItem positions", () => {
  const schema = createBreadcrumbSchema([
    { name: "خانه", path: "/" },
    { name: "حریم خصوصی", path: "/privacy" },
  ]);

  assert.equal(schema["@type"], "BreadcrumbList");
  const list = schema["itemListElement"] as Array<Record<string, unknown>>;
  assert.equal(list.length, 2);
  assert.equal(list[0]["position"], 1);
  assert.equal(list[1]["position"], 2);
});
