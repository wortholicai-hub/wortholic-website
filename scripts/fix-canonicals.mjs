import fs from "node:fs";

// canonical_target is an optional *override* (for pointing elsewhere). Falling
// back to `undefined` meant no canonical tag was emitted at all. Default to the
// page's own path instead.
const routes = {
  services: "/services",
  industries: "/industries",
  tools: "/tools",
  "use-cases": "/use-cases",
  locations: "/locations",
};

for (const [dir, basePath] of Object.entries(routes)) {
  const f = `src/app/${dir}/[slug]/page.tsx`;
  if (!fs.existsSync(f)) {
    console.log(`${dir.padEnd(12)} SKIP (no such route)`);
    continue;
  }

  let s = fs.readFileSync(f, "utf8");
  const before = s;

  s = s.replace(
    "canonical: pageData.canonical_target || undefined,",
    `canonical: pageData.canonical_target || \`${basePath}/\${pageData.slug}\`,`,
  );

  fs.writeFileSync(f, s);
  console.log(`${dir.padEnd(12)} ${before === s ? "NO CHANGE" : "fixed"}`);
}
