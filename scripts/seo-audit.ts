import { programmaticPages } from "../src/data/seo/pages";
import { validateSeoPage } from "../src/lib/seoValidator";

let valid = 0;
const failures: Record<string, string[]> = {};

for (const p of programmaticPages) {
  const r = validateSeoPage(p);
  const noindex = (p as any).noindex_reason_if_any;
  if (noindex) {
    (failures[p.slug] ||= []).push(`noindex_reason_if_any: ${noindex}`);
    continue;
  }
  if (r.isValid) { valid++; continue; }
  failures[p.slug] = r.errors;
}

console.log(`total programmatic pages : ${programmaticPages.length}`);
console.log(`passing (in sitemap)     : ${valid}`);
console.log(`EXCLUDED from sitemap    : ${Object.keys(failures).length}\n`);

const reasons: Record<string, number> = {};
for (const [slug, errs] of Object.entries(failures)) {
  for (const e of errs) {
    const key = e.replace(/\d+/g, "N");
    reasons[key] = (reasons[key] || 0) + 1;
  }
  console.log(`  ${slug}`);
  errs.forEach(e => console.log(`      - ${e}`));
}
console.log("\n=== reason tally ===");
for (const [r, n] of Object.entries(reasons).sort((a,b)=>b[1]-a[1])) console.log(`  ${n}x  ${r}`);
