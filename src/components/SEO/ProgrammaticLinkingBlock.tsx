"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { programmaticPages } from "@/data/seo/pages";

type FamilyKey = "core" | "industry" | "tool" | "use-case";

const families: {
  key: FamilyKey;
  label: string;
  basePath: string;
}[] = [
  { key: "core", label: "Core Services", basePath: "/services" },
  { key: "industry", label: "Industries", basePath: "/industries" },
  { key: "tool", label: "Tools & Integrations", basePath: "/tools" },
  { key: "use-case", label: "Use Cases", basePath: "/use-cases" },
];

export default function ProgrammaticLinkingBlock() {
  const [active, setActive] = useState<FamilyKey | "all">("all");

  // Only the four families below have a route to link to. Other families
  // (location, comparison, expansion) are excluded so we never emit a
  // half-built href like "/some-slug".
  const linkable = useMemo(
    () =>
      programmaticPages.flatMap((p) => {
        const family = families.find((f) => f.key === p.page_family);
        if (!family) return [];
        return [
          {
            ...p,
            familyKey: family.key,
            familyLabel: family.label,
            href: `${family.basePath}/${p.slug}`,
          },
        ];
      }),
    [],
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: linkable.length };
    for (const f of families) {
      c[f.key] = linkable.filter((p) => p.familyKey === f.key).length;
    }
    return c;
  }, [linkable]);

  const visible = useMemo(
    () =>
      active === "all"
        ? linkable
        : linkable.filter((p) => p.familyKey === active),
    [active, linkable],
  );

  const chipBase =
    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b857a]/40 focus-visible:ring-offset-2";

  return (
    <section className="border-t border-[#e6ecec] bg-[#fafbfb] py-20 dark:border-white/10 dark:bg-[#0b0f0f]">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#101828] sm:text-4xl dark:text-white">
            Explore our solutions
          </h2>
          <p className="mt-3 text-base leading-7 text-[#5b6b6b] dark:text-white/60">
            Custom software and AI automation, tailored to your industry, your
            tools, and the way your business actually runs.
          </p>
        </div>

        {/* Filter */}
        <div
          role="tablist"
          aria-label="Filter solutions by category"
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          <button
            role="tab"
            aria-selected={active === "all"}
            onClick={() => setActive("all")}
            className={`${chipBase} ${
              active === "all"
                ? "border-[#2b857a] bg-[#2b857a] text-white shadow-[0_4px_14px_rgba(43,133,122,0.25)]"
                : "border-[#dbe4e4] bg-white text-[#475467] hover:border-[#2b857a]/45 hover:text-[#2b857a] dark:border-white/12 dark:bg-white/[0.04] dark:text-white/70 dark:hover:text-white"
            }`}
          >
            All
            <span
              className={
                active === "all"
                  ? "text-white/70"
                  : "text-[#9aa5a5] dark:text-white/35"
              }
            >
              {counts.all}
            </span>
          </button>

          {families.map((f) => {
            const isActive = active === f.key;
            return (
              <button
                key={f.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(f.key)}
                className={`${chipBase} ${
                  isActive
                    ? "border-[#2b857a] bg-[#2b857a] text-white shadow-[0_4px_14px_rgba(43,133,122,0.25)]"
                    : "border-[#dbe4e4] bg-white text-[#475467] hover:border-[#2b857a]/45 hover:text-[#2b857a] dark:border-white/12 dark:bg-white/[0.04] dark:text-white/70 dark:hover:text-white"
                }`}
              >
                {f.label}
                <span
                  className={
                    isActive
                      ? "text-white/70"
                      : "text-[#9aa5a5] dark:text-white/35"
                  }
                >
                  {counts[f.key]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Results */}
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li key={item.page_id}>
              <Link
                href={item.href}
                className="group flex h-full items-start justify-between gap-3 rounded-xl border border-[#e6ecec] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2b857a]/50 hover:shadow-[0_8px_24px_rgba(16,24,40,0.06)] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#2b857a]/60"
              >
                <span className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium leading-6 text-[#101828] group-hover:text-[#2b857a] dark:text-white/90 dark:group-hover:text-white">
                    {item.intent_summary}
                  </span>
                  {active === "all" && (
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa5a5] dark:text-white/35">
                      {item.familyLabel}
                    </span>
                  )}
                </span>
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#c3cccc] transition-colors duration-200 group-hover:text-[#2b857a] dark:text-white/25"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
