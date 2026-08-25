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
  const before = s;

  // Match the header container so the body's left edge lines up with the h1,
  // then constrain the prose itself for readable line length.
  s = s.replace(
    'className="bg-white px-4 py-14 dark:bg-black"',
    'className="bg-white py-14 dark:bg-black"',
  );
  s = s.replace(
    'className="mx-auto max-w-4xl"',
    'className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8"',
  );
  s = s.replace(
    'className="prose prose-lg max-w-none dark:prose-invert"',
    'className="prose prose-lg max-w-3xl dark:prose-invert"',
  );

  fs.writeFileSync(f, s);
  console.log(`${p.padEnd(20)} ${before === s ? "NO CHANGE" : "aligned"}`);
}
