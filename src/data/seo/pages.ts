import { PageIntelligenceObject } from "./types";
import { servicePages } from "./pages/services";
import { toolPages } from "./pages/tools";
import { industryPages } from "./pages/industries";
import { useCasePages } from "./pages/use-cases";
import { advancedAIPages } from "./pages/advanced-ai";
import { appDevPages } from "./pages/app-dev";
import { industryIntegrationsPages } from "./pages/industry-integrations";

import { enrichments } from "./enrichment";

const rawPages: PageIntelligenceObject[] = [
  ...servicePages,
  ...toolPages,
  ...industryPages,
  ...useCasePages,
  ...advancedAIPages,
  ...appDevPages,
  ...industryIntegrationsPages,
];

/**
 * Merges the expanded copy in ./enrichment.ts over the base page data.
 * Prose fields are replaced; FAQs and examples are appended so nothing that
 * already existed is lost. See enrichment.ts for the `VERIFY:` markers.
 */
function applyEnrichment(page: PageIntelligenceObject): PageIntelligenceObject {
  const e = enrichments[page.slug];
  if (!e) return page;

  const { addFaqs, addExamples, ...overrides } = e;

  return {
    ...page,
    ...overrides,
    faqs: [...page.faqs, ...(addFaqs ?? [])],
    industry_specific_examples: [
      ...page.industry_specific_examples,
      ...(addExamples ?? []),
    ],
  };
}

export const programmaticPages: PageIntelligenceObject[] =
  rawPages.map(applyEnrichment);

export const getPageDataBySlug = (slug: string, family: string) => {
  return programmaticPages.find(p => p.slug === slug && p.page_family === family);
};
