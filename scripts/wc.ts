import { programmaticPages } from "../src/data/seo/pages";
const count = (p: any) => [
  p.h1, p.short_value_proposition, p.business_problem, p.operational_impact,
  p.service_solution, p.technical_solution, p.workflow_before, p.workflow_after,
  ...p.faqs.map((f: any) => f.question + " " + f.answer),
  ...p.industry_specific_examples.map((e: any) => e.title + " " + e.description),
].join(" ").split(" ").length;
const rows = programmaticPages.map(p => ({ slug: p.slug, w: count(p) })).sort((a,b)=>b.w-a.w);
console.log("top 6 (enriched):"); rows.slice(0,6).forEach(r=>console.log(`  ${r.w}  ${r.slug}`));
console.log(`\nmedian: ${rows[Math.floor(rows.length/2)].w}`);
console.log(`under 300: ${rows.filter(r=>r.w<300).length}`);
