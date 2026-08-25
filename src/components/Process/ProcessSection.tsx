"use client";

import React from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ClipboardList,
  Code2,
  MessageSquareCode,
  PencilRuler,
  Rocket,
  RefreshCw,
  ScanSearch,
  Send,
} from "lucide-react";

type Step = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const steps: Step[] = [
  {
    id: "01",
    title: "Kickoff",
    description: "We align on goals, scope, and success metrics before any code.",
    icon: Rocket,
  },
  {
    id: "02",
    title: "Requirements",
    description: "User stories and acceptance criteria turn intent into a backlog.",
    icon: ClipboardList,
  },
  {
    id: "03",
    title: "Technical Discovery",
    description: "Architecture, integrations, and data flows are mapped upfront.",
    icon: ScanSearch,
  },
  {
    id: "04",
    title: "Development",
    description: "Short sprints ship working software you can use, not slideware.",
    icon: Code2,
  },
  {
    id: "05",
    title: "Solution Design",
    description: "Interfaces and flows are shaped alongside the build, not after.",
    icon: PencilRuler,
  },
  {
    id: "06",
    title: "Review & Feedback",
    description: "Every sprint ends in a demo where your comments steer the next.",
    icon: MessageSquareCode,
  },
  {
    id: "07",
    title: "Delivery",
    description: "Tested, documented, and deployed to production with handover.",
    icon: Send,
  },
  {
    id: "08",
    title: "Continuous Improvement",
    description: "Monitoring, updates, and new increments keep the product moving.",
    icon: RefreshCw,
  },
];

function StepCard({ step, index }: { step: Step; index: number }) {
  const Icon = step.icon;
  const isLast = index === steps.length - 1;

  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.07, ease: "easeOut" }}
      className="group relative flex flex-col gap-3 rounded-2xl border border-[#e6ecec] bg-white p-5 transition-colors duration-300 hover:border-[#2b857a] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#2b857a]"
    >
      <div className="flex items-center justify-between">
        <span
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300 ${
            isLast
              ? "bg-[#2b857a] text-white"
              : "bg-[#2b857a]/10 text-[#2b857a] group-hover:bg-[#2b857a] group-hover:text-white dark:bg-[#2b857a]/20"
          }`}
        >
          <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#9aa5a5] dark:text-white/35">
          {step.id}
        </span>
      </div>

      <h3 className="text-base font-semibold tracking-[-0.01em] text-[#101828] dark:text-white">
        {step.title}
      </h3>
      <p className="text-sm leading-6 text-[#5b6b6b] dark:text-white/60">
        {step.description}
      </p>
    </motion.li>
  );
}

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative bg-white px-4 py-20 transition-colors sm:px-6 lg:px-8 lg:py-24 dark:bg-black"
    >
      <div className="mx-auto w-full max-w-[1240px]">
        <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2b857a]/25 bg-[#2b857a]/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2b857a]">
            How we work
          </span>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.03em] text-[#101828] sm:text-4xl lg:text-5xl dark:text-white">
            An agile loop, not a handover
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5b6b6b] dark:text-white/60">
            Every engagement runs the same rhythm: build in short increments,
            review with you at each step, then keep improving after launch.
          </p>
        </div>

        {/* Track: connecting rail sits behind the cards on large screens */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[68px] hidden h-px bg-gradient-to-r from-transparent via-[#2b857a]/30 to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[68px] hidden h-px bg-gradient-to-r from-transparent via-[#2b857a]/30 to-transparent lg:block"
          />

          <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <StepCard key={step.id} step={step} index={index} />
            ))}
          </ol>
        </div>

        {/* Loop-back cue: makes the cycle explicit without adding clutter */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <span
            aria-hidden="true"
            className="h-px w-10 bg-gradient-to-r from-transparent to-[#2b857a]/40"
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2b857a]/25 bg-white px-4 py-1.5 text-xs font-medium text-[#2b857a] dark:bg-transparent">
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Feedback from step 08 loops straight back into the next sprint
          </span>
          <span
            aria-hidden="true"
            className="h-px w-10 bg-gradient-to-l from-transparent to-[#2b857a]/40"
          />
        </div>
      </div>
    </section>
  );
}
