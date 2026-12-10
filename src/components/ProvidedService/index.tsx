"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import React from "react";

type Service = {
  id: number;
  title: string;
  content: string;
  color: string;
  icon: React.ReactNode;
  button?: boolean;
};

const services: Service[] = [
  {
    id: 1,
    title: "Web & Mobile Apps Development",
    content:
      "We don't just build apps; we build production-ready systems. We replace sprawling spreadsheets and disjointed portals with clean, unified web and mobile interfaces. Built on high-performance React and Next.js architecture. Built for scale, not for show.",
    color: "bg-[#EAF3FF]",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-gray-900 dark:text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <rect
          x="2"
          y="6"
          width="14"
          height="10"
          rx="2"
          ry="2"
          strokeWidth={2}
        />
        <path d="M22 12h-4v6h4v-6zM6 20h8" strokeWidth={2} />
      </svg>
    ),
  },
  {
    id: 2,
    title: "AI Products Development",
    content:
      "Boring AI that works. No flashy demos. No six-month pilots. We identify the repetitive workflows costing you time and money, then deploy agentic AI that handles them. Production-ready AI platforms that pay for themselves in weeks, not years.",
    color: "bg-[#EAF3FF]",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-gray-900 dark:text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          d="M12 2a7 7 0 0 0-7 7c0 3.9 3.1 7 7 7s7-3.1 7-7a7 7 0 0 0-7-7zm0 18v2m-4-2.5l-1.5 1.5M4 12H2m2.5-4L3 6.5M20 12h2m-2.5-4L21 6.5M16 21.5l1.5-1.5"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "AI / ML Development",
    content:
      "We turn raw data into strategic assets. Custom machine learning pipelines, predictive analytics, and natural language processing that automate complex decisions. We deploy real algorithms into your production environment, cutting operational bottlenecks by 40% or more.",
    color: "bg-[#EAF3FF]",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-gray-900 dark:text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <circle cx="6" cy="6" r="2" strokeWidth={2} />
        <circle cx="18" cy="6" r="2" strokeWidth={2} />
        <circle cx="6" cy="18" r="2" strokeWidth={2} />
        <circle cx="18" cy="18" r="2" strokeWidth={2} />
        <line x1="8" y1="6" x2="16" y2="6" strokeWidth={2} />
        <line x1="6" y1="8" x2="6" y2="16" strokeWidth={2} />
        <line x1="18" y1="8" x2="18" y2="16" strokeWidth={2} />
        <line x1="8" y1="18" x2="16" y2="18" strokeWidth={2} />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Business Automation",
    content:
      "We eliminate entire categories of manual work. From automated invoicing and pipeline velocity tracking to intelligent data routing. If your team is doing it manually every day, we build the automated script that does it instantly. Zero errors. Maximum uptime.",
    color: "bg-[#EAF3FF]",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-gray-900 dark:text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <rect x="3" y="3" width="6" height="6" strokeWidth={2} />
        <rect x="15" y="3" width="6" height="6" strokeWidth={2} />
        <rect x="9" y="15" width="6" height="6" strokeWidth={2} />
        <path d="M6 9v6m12-6v6M9 6h6" strokeWidth={2} />
      </svg>
    ),
  },
  {
    id: 5,
    title: "AI Educators Developement",
    content:
      "Smarter learning, automated administration. We build interactive training portals, intelligent content recommendation engines, and automated grading systems. Free up your educators to focus on teaching, while AI handles the logistics and analytics.",
    color: "bg-[#EAF3FF]",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-gray-900 dark:text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15z"
          strokeWidth={2}
        />
      </svg>
    ),
  },
  {
    id: 6,
    title: "AI CRM Development",
    content:
      "Your CRM shouldn't just store data; it should close deals. Predictive lead scoring, automated follow-ups, and intelligent customer insights. We turn passive databases into proactive sales engines that dramatically accelerate pipeline velocity.",
    color: "bg-[#EAF3FF]",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-gray-900 dark:text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <circle cx="9" cy="7" r="4" strokeWidth={2} />
        <circle cx="17" cy="11" r="3" strokeWidth={2} />
        <path d="M2 21c0-3.5 3.5-6 7-6s7 2.5 7 6" strokeWidth={2} />
        <path d="M14 21c0-2.5 2-4 4-4s4 1.5 4 4" strokeWidth={2} />
      </svg>
    ),
    button: true,
  },
];

export default function Services() {
  const [hoveredId, setHoveredId] = useState<number | null>(1);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h2 className="mb-3 text-center text-2xl font-semibold text-gray-900 dark:text-white">
        The Solutions <span className="font-bold">We Deploy</span>
      </h2>
      <p className="mx-auto mb-10 max-w-2xl text-center text-gray-600 dark:text-gray-300">
        We deploy technical systems that eliminate chaos and drive revenue. From unified enterprise portals to production-ready AI pipelines, we build the infrastructure that helps ambitious companies scale without bloating their headcount.
      </p>

      {/* Responsive Layout */}
      <div className="relative flex flex-col gap-6 lg:min-h-[400px] lg:flex-row">
        {/* Left Service Boxes */}
        <div className="w-full space-y-3 lg:w-80 lg:pr-8">
          {services.map((service) => (
            <motion.div
              key={service.id}
              className={`cursor-pointer overflow-hidden rounded-lg shadow transition-all duration-200 ${
                hoveredId === service.id
                  ? "scale-105 shadow-lg"
                  : "hover:shadow-md"
              } ${service.color} dark:bg-gray-800`}
              onMouseEnter={() => setHoveredId(service.id)}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between px-5 py-4">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {service.title}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-4 w-4 text-gray-600 transition-transform duration-200 dark:text-gray-300 ${
                    hoveredId === service.id ? "rotate-90" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right Detail Panel */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {hoveredId && (
              <motion.div
                key={hoveredId}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="lg:sticky lg:top-4"
              >
                {services
                  .filter((service) => service.id === hoveredId)
                  .map((service) => (
                    <div
                      key={service.id}
                      className={`rounded-lg p-6 shadow-lg ${service.color} dark:bg-gray-800`}
                    >
                      <div className="mb-4 flex items-center gap-3">
                        {service.icon}
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          {service.title}
                        </h3>
                      </div>
                      <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                        {service.content}
                      </p>
                    </div>
                  ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
