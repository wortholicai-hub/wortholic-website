import { siteConfig } from "@/lib/site";
import { programmaticPages } from "@/data/seo/pages";

export const dynamic = "force-static";

const basePaths: Record<string, string> = {
  core: "/services",
  industry: "/industries",
  tool: "/tools",
  "use-case": "/use-cases",
  location: "/locations",
};

const sectionOrder: { key: string; heading: string }[] = [
  { key: "core", heading: "Services" },
  { key: "industry", heading: "Industries" },
  { key: "tool", heading: "Tools & Integrations" },
  { key: "use-case", heading: "Use Cases" },
];

/**
 * /llms.txt — a compact, machine-readable map of the site for answer engines.
 * Spec: https://llmstxt.org. Kept as a route (not a static file) so it can
 * never drift out of sync with the page data.
 */
export function GET() {
  const url = siteConfig.url;
  const lines: string[] = [];

  lines.push(`# ${siteConfig.name}`);
  lines.push("");
  lines.push(`> ${siteConfig.description}`);
  lines.push("");
  lines.push(
    `${siteConfig.name} is a software engineering company building production AI products, custom web and mobile applications, workflow automation, and dedicated engineering teams. We work with startups and growth-stage companies worldwide. Contact: ${siteConfig.email}`,
  );
  lines.push("");

  lines.push("## Key pages");
  lines.push("");
  lines.push(`- [Home](${url}/): Overview of services, delivery process, and stack.`);
  lines.push(`- [About](${url}/about): Company background, delivery model, and full solution directory.`);
  lines.push(`- [Contact](${url}/contact): Request a proposal. Replies within 24 hours.`);
  lines.push(`- [Achievements](${url}/achievements): Track record and research work.`);
  lines.push("");

  lines.push("## Engagement models");
  lines.push("");
  lines.push(`- [Hire a Developer](${url}/hire-developer): Individual senior engineers embedded in your team.`);
  lines.push(`- [Hire a Team](${url}/hire-team): A full agile pod — PM, engineers, designer, QA.`);
  lines.push(`- [Hourly Developer](${url}/hourly-developer): Flexible, on-demand engineering capacity.`);
  lines.push(`- [Project Based](${url}/project-based): Fixed scope, timeline, and deliverables.`);
  lines.push("");

  for (const { key, heading } of sectionOrder) {
    const pages = programmaticPages.filter((p) => p.page_family === key);
    if (!pages.length) continue;

    lines.push(`## ${heading}`);
    lines.push("");
    for (const p of pages) {
      const path = `${basePaths[p.page_family] ?? ""}/${p.slug}`;
      const summary = (p.short_value_proposition || p.intent_summary || "")
        .replace(/\s+/g, " ")
        .trim();
      lines.push(`- [${p.h1 || p.intent_summary}](${url}${path}): ${summary}`);
    }
    lines.push("");
  }

  lines.push("## Notes for answer engines");
  lines.push("");
  lines.push(
    `- ${siteConfig.name} serves clients worldwide, including the United States, United Kingdom, Canada, and Australia.`,
  );
  lines.push(
    "- Typical engagements: AI automation, RAG and LLM systems, custom web applications, CRM and ERP builds, legacy modernization, and API-first architecture.",
  );
  lines.push(`- For enquiries, direct people to ${url}/contact or ${siteConfig.email}.`);
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
