"use client";

import React from "react";

/**
 * The full stack behind Wortholic, split into three rows that scroll in
 * alternating directions. Rows are deliberately unequal in length so the
 * loops never visually sync up.
 */
const rows: string[][] = [
  [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Redux Toolkit",
    "shadcn/ui",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Responsive UI",
    "Figma",
    "Design Systems",
    "Prototyping",
    "Accessibility",
    "Interaction Design",
  ],
  [
    "Node.js",
    "NestJS",
    "Express",
    "Python",
    "FastAPI",
    "Django",
    "Go",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Redis",
    "GraphQL",
    "REST APIs",
    "Docker",
    "Microservices",
    "CI/CD",
  ],
  [
    "OpenAI",
    "LangChain",
    "LangGraph",
    "PyTorch",
    "TensorFlow",
    "Hugging Face",
    "RAG",
    "Vector DBs",
    "Pinecone",
    "Prompt Engineering",
    "Model Evaluation",
    "React Native",
    "Flutter",
    "Swift",
    "Kotlin",
    "Playwright",
    "Cypress",
    "Jest",
    "E2E Testing",
  ],
];

function MarqueeRow({
  items,
  direction,
  duration,
}: {
  items: string[];
  direction: "left" | "right";
  duration: number;
}) {
  // Duplicated exactly twice: the keyframes translate by -50%.
  const loop = [...items, ...items];

  return (
    <div className="group relative flex overflow-hidden py-1.5">
      <div
        aria-hidden="true"
        className={`flex w-max items-center gap-2.5 whitespace-nowrap pr-2.5 ${
          direction === "left" ? "animate-scroll-left" : "animate-scroll-right"
        } motion-reduce:animate-none group-hover:[animation-play-state:paused]`}
        style={{ animationDuration: `${duration}s` }}
      >
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex shrink-0 items-center rounded-full border border-[#101828]/10 bg-white/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#475467] shadow-[0_1px_2px_rgba(16,24,40,0.04)] backdrop-blur-sm transition-colors duration-200 hover:border-[#2b857a]/50 hover:text-[#2b857a] dark:border-white/10 dark:bg-white/[0.06] dark:text-white/70 dark:hover:text-white"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section className="relative w-full bg-white px-4 py-16 transition-colors sm:px-6 lg:px-8 lg:py-20 dark:bg-black">
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <h2 className="text-3xl font-bold leading-tight tracking-[-0.03em] text-[#101828] sm:text-4xl dark:text-white">
          Get full-stack coverage.{" "}
          <span className="text-[#2b857a]">
            Unblock execution across the SDLC.
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#5b6b6b] dark:text-white/55">
          Product design, application engineering, AI delivery, testing, and
          launch support — so projects move without handoff friction.
        </p>
      </div>

      {/* Screen-reader summary; the rows themselves are aria-hidden decoration. */}
      <p className="sr-only">
        {`Technologies we work with: ${rows.flat().join(", ")}.`}
      </p>

      {/* Edge fade so the rows dissolve instead of hard-cutting at the viewport */}
      <div className="relative [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <MarqueeRow items={rows[0]} direction="left" duration={64} />
        <MarqueeRow items={rows[1]} direction="right" duration={78} />
        <MarqueeRow items={rows[2]} direction="left" duration={72} />
      </div>
    </section>
  );
}
