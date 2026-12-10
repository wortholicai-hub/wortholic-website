import React from "react";
import Link from "next/link";
import { ArrowUpRight, Building2, Cpu, Layers, Users } from "lucide-react";

/**
 * About page header. Replaces the previous version, which opened directly on
 * the heading with almost no top padding (so it collided with the fixed
 * navbar) and led with unverifiable star-rating claims.
 */

const pillars = [
  {
    icon: Cpu,
    title: "AI product engineering",
    body: "RAG systems, agent workflows, and model deployments built to run in production, not in a demo.",
  },
  {
    icon: Layers,
    title: "Custom software",
    body: "Web and mobile applications, internal tools, and platform modernization on a stack you can hire for.",
  },
  {
    icon: Building2,
    title: "Automation & integration",
    body: "Workflow automation and system integration that removes the manual work between your tools.",
  },
  {
    icon: Users,
    title: "Dedicated teams",
    body: "Senior engineers embedded in your team, or a full pod with product, design, and QA.",
  },
];

const AboutSectionOne: React.FC = () => {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#e2eceb] bg-[#f7faf9] pt-32 pb-16 lg:pt-36 lg:pb-20 dark:border-white/10 dark:bg-[#0b0f0f]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(43,133,122,0.06)_0%,rgba(255,255,255,0)_45%,rgba(43,133,122,0.05)_100%)]"
        />

        <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-[#778887] dark:text-white/45">
              <li>
                <Link href="/" className="transition-colors hover:text-[#2b857a]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-[#2b857a]">About</li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#2b857a]">
                About us
              </p>
              <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#101828] sm:text-5xl lg:text-[3.4rem] dark:text-white">
                Senior engineers who ship what they scope.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5b6b6b] dark:text-white/60">
                Wortholic builds AI products, custom software, and automation
                systems for startups and growth-stage companies. We work in
                short increments, review with you at every step, and hand over
                code you own outright.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2b857a] px-6 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(43,133,122,0.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#236b62]"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#d5e3e1] bg-white px-6 text-sm font-semibold text-[#101828] transition duration-300 hover:-translate-y-0.5 hover:border-[#2b857a]/60 hover:text-[#2b857a] dark:border-white/12 dark:bg-white/[0.04] dark:text-white"
              >
                What we build
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20 dark:bg-black">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="group rounded-2xl border border-[#e6ecec] bg-white p-6 transition-colors duration-300 hover:border-[#2b857a]/50 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2b857a]/10 text-[#2b857a] transition-colors duration-300 group-hover:bg-[#2b857a] group-hover:text-white dark:bg-[#2b857a]/20">
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <h2 className="text-base font-semibold tracking-[-0.01em] text-[#101828] dark:text-white">
                  {title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#5b6b6b] dark:text-white/55">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default AboutSectionOne;
