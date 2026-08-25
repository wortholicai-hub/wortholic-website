import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { programmaticPages } from "@/data/seo/pages";
import JsonLd from "@/components/StructuredData/JsonLd";
import { absoluteUrl } from "@/lib/site";

export type SectionKey = "core" | "industry" | "tool" | "use-case";

export const SECTIONS: Record<
  SectionKey,
  { label: string; basePath: string; heading: string; intro: string }
> = {
  core: {
    label: "Services",
    basePath: "/services",
    heading: "Software & AI engineering services",
    intro:
      "End-to-end delivery across AI systems, custom applications, automation, and platform modernization — built by senior engineers, shipped in short increments.",
  },
  industry: {
    label: "Industries",
    basePath: "/industries",
    heading: "Industry-specific software solutions",
    intro:
      "We build for the constraints your sector actually has — compliance, integrations, and the workflows your team runs every day.",
  },
  tool: {
    label: "Tools & Integrations",
    basePath: "/tools",
    heading: "Platform and tooling expertise",
    intro:
      "Deep implementation experience with the platforms your stack already depends on, wired together so they behave like one system.",
  },
  "use-case": {
    label: "Use Cases",
    basePath: "/use-cases",
    heading: "Automation and AI use cases",
    intro:
      "Concrete problems we solve repeatedly, with the workflows, integrations, and measurable outcomes behind each one.",
  },
};

export default function SectionIndex({ section }: { section: SectionKey }) {
  const meta = SECTIONS[section];
  const pages = programmaticPages.filter((p) => p.page_family === section);

  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: meta.heading,
    description: meta.intro,
    url: absoluteUrl(meta.basePath),
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#organization") },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: pages.length,
      itemListElement: pages.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.h1 || p.intent_summary,
        url: absoluteUrl(`${meta.basePath}/${p.slug}`),
      })),
    },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      {
        "@type": "ListItem",
        position: 2,
        name: meta.label,
        item: absoluteUrl(meta.basePath),
      },
    ],
  };

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumb} />

      <section className="relative overflow-hidden border-b border-[#e2eceb] bg-[#f7faf9] pt-32 pb-16 lg:pt-36 lg:pb-20 dark:border-white/10 dark:bg-[#0b0f0f]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(43,133,122,0.06)_0%,rgba(255,255,255,0)_45%,rgba(43,133,122,0.05)_100%)]"
        />
        <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-[#778887] dark:text-white/45">
              <li>
                <Link href="/" className="hover:text-[#2b857a]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-[#2b857a]">{meta.label}</li>
            </ol>
          </nav>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#2b857a]">
            {meta.label}
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-[#101828] md:text-5xl dark:text-white">
            {meta.heading}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5b6b6b] dark:text-white/60">
            {meta.intro}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20 dark:bg-black">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {pages.map((p) => (
              <li key={p.page_id}>
                <Link
                  href={`${meta.basePath}/${p.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-[#e6ecec] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2b857a]/50 hover:shadow-[0_10px_30px_rgba(16,24,40,0.06)] dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-base font-semibold leading-6 text-[#101828] group-hover:text-[#2b857a] dark:text-white">
                      {p.h1 || p.intent_summary}
                    </span>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#c3cccc] transition-colors group-hover:text-[#2b857a] dark:text-white/25"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-3 text-sm leading-6 text-[#5b6b6b] dark:text-white/55">
                    {p.short_value_proposition || p.intent_summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-14 rounded-2xl border border-[#e2eceb] bg-[#f7faf9] p-8 text-center dark:border-white/10 dark:bg-white/[0.03]">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#101828] dark:text-white">
              Not sure which fits your problem?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-[#5b6b6b] dark:text-white/60">
              Describe what you&apos;re building and we&apos;ll tell you the
              shortest path to it — including if that means not hiring us.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2b857a] px-6 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(43,133,122,0.24)] transition hover:-translate-y-0.5 hover:bg-[#236b62]"
            >
              Talk to an engineer
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
