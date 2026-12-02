import type { IconName } from "@/components/atoms/Icon";

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProblemItem = {
  title: string;
  description: string;
  icon: IconName;
};

export type FeatureCategory = "all" | "research" | "drafting" | "management";

export type FeatureItem = {
  title: string;
  description: string;
  icon: IconName;
  featured?: boolean;
  category?: Exclude<FeatureCategory, "all">;
  categoryLabel?: string;
  highlights?: readonly string[];
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  sampleLabel?: string;
  sampleTitle?: string;
  sampleOutput?: string;
};

export type AudienceItem = {
  title: string;
  description: string;
  icon: IconName;
};

export type SecurityPrinciple = {
  title: string;
  description: string;
  icon: IconName;
};

export type ChatDemoDraft = {
  questionLabel: string;
  question: string;
  answerLabel: string;
  answer: string;
  citations: readonly string[];
  pleadingTitle: string;
  pleadingExcerpt: string;
};

export type WorkspaceScenario = {
  id: string;
  tabLabel: string;
  badge: string;
  draft: ChatDemoDraft;
};

export type FaqCategory = "all" | "accuracy" | "security" | "usage";

export type FaqItem = {
  question: string;
  answer: string;
  category?: Exclude<FaqCategory, "all">;
  categoryLabel?: string;
};

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export type EarlyAccessOption = {
  value: string;
  label: string;
};

export type EarlyAccessFormValues = {
  fullName: string;
  contact: string;
  role: string;
  note: string;
};

export type PageHeroImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type LegalClause = {
  id: string;
  number: string;
  title: string;
  body: string;
  points?: readonly string[];
};

export type JsonLdSchema = Record<string, unknown>;
