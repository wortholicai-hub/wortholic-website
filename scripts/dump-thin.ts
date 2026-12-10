import { programmaticPages } from "../src/data/seo/pages";
import { validateSeoPage } from "../src/lib/seoValidator";

for (const p of programmaticPages) {
  if (validateSeoPage(p).isValid) continue;
  console.log(`\n### ${p.slug}  [${p.page_family}]`);
  console.log(`kw: ${p.target_keyword}`);
  console.log(`h1: ${p.h1}`);
  console.log(`persona: ${p.buyer_persona}`);
  console.log(`tools: ${p.relevant_tools?.join(", ")}`);
  console.log(`integrations: ${p.integrations?.join(", ")}`);
  console.log(`timeline: ${p.realistic_timeline}`);
  console.log(`faqs: ${p.faqs.length} | examples: ${p.industry_specific_examples.length}`);
}
