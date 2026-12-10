import fs from "node:fs";

const pages = [
  "terms",
  "support-help",
  "privacy-policy",
  "open-support-ticket",
  "refund-policy",
  "terms-of-use",
  "tos",
];

for (const p of pages) {
  const f = `src/app/${p}/page.tsx`;
  let s = fs.readFileSync(f, "utf8");

  // Breadcrumb now renders the page <h1>; drop the duplicate heading line.
  const out = s
    .split("\n")
    .filter((line) => !/^\s*<h1 className="mb-8 text-3xl font-bold/.test(line))
    .join("\n");

  fs.writeFileSync(f, out);
  console.log(
    `${p.padEnd(20)} h1 remaining: ${(out.match(/<h1/g) || []).length}`,
  );
}
