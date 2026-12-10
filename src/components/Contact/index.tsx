"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Loader2,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type Status = "idle" | "sending" | "success" | "error";

const assurances = [
  {
    icon: CalendarClock,
    title: "Reply within 24 hours",
    body: "A technical architect reads every enquiry — not a sales queue.",
  },
  {
    icon: ShieldCheck,
    title: "No obligation, no hard sell",
    body: "You get scope, timeline, and an honest estimate. Nothing else.",
  },
  {
    icon: Globe2,
    title: "Working across time zones",
    body: "Distributed delivery teams serving clients worldwide.",
  },
];

const field =
  "w-full rounded-xl border border-[#e2eceb] bg-white px-4 py-3.5 text-[15px] text-[#101828] outline-none transition duration-200 placeholder:text-[#a5b3b2] focus:border-[#2b857a] focus:ring-4 focus:ring-[#2b857a]/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-white/30";

const label =
  "mb-2 block text-sm font-semibold text-[#101828] dark:text-white/90";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          projectDetails: data.get("projectDetails"),
          company: data.get("company"), // honeypot
        }),
      });

      const payload = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setMessage(payload.message || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(payload.message || "Thanks — we'll be in touch within 24 hours.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#f7faf9] pt-32 pb-20 lg:pt-36 lg:pb-24 dark:bg-[#0b0f0f]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#2b857a]/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 h-[420px] w-[420px] rounded-full bg-[#2b857a]/6 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Left: positioning + assurances */}
          <div className="lg:pt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2b857a]/25 bg-[#2b857a]/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2b857a]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Start a project
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-[#101828] sm:text-5xl dark:text-white">
              Tell us what you&apos;re building.
            </h1>

            <p className="mt-5 max-w-md text-base leading-7 text-[#5b6b6b] dark:text-white/60">
              Share the problem, the constraints, and where you want to be in six
              months. We&apos;ll come back with scope, a realistic timeline, and
              what it would actually cost.
            </p>

            <ul className="mt-10 grid gap-5">
              {assurances.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2b857a]/10 text-[#2b857a] dark:bg-[#2b857a]/20">
                    <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold text-[#101828] dark:text-white">
                      {title}
                    </span>
                    <span className="mt-0.5 block text-sm leading-6 text-[#5b6b6b] dark:text-white/55">
                      {body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="mailto:wortholicai@gmail.com"
              className="mt-10 inline-flex items-center gap-3 rounded-xl border border-[#e2eceb] bg-white px-4 py-3 text-sm font-medium text-[#101828] transition hover:border-[#2b857a]/50 hover:text-[#2b857a] dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
            >
              <Mail className="h-4 w-4 text-[#2b857a]" aria-hidden="true" />
              wortholicai@gmail.com
            </a>
          </div>

          {/* Right: the form */}
          <div className="rounded-3xl border border-[#e2eceb] bg-white p-6 shadow-[0_16px_48px_rgba(16,24,40,0.06)] sm:p-9 dark:border-white/10 dark:bg-white/[0.03]">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#101828] dark:text-white">
              Request a proposal
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#5b6b6b] dark:text-white/55">
              Fields marked with an asterisk are required.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7">
              {/* Honeypot: hidden from humans, catches bots */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute h-0 w-0 overflow-hidden opacity-0"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={label}>
                    Your name <span className="text-[#2b857a]">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Jane Cooper"
                    className={field}
                  />
                </div>

                <div>
                  <label htmlFor="email" className={label}>
                    Work email <span className="text-[#2b857a]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="jane@company.com"
                    className={field}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="phone" className={label}>
                  Phone{" "}
                  <span className="font-normal text-[#a5b3b2]">(optional)</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 555 000 1234"
                  className={field}
                />
              </div>

              <div className="mt-5">
                <label htmlFor="projectDetails" className={label}>
                  Project details <span className="text-[#2b857a]">*</span>
                </label>
                <textarea
                  id="projectDetails"
                  name="projectDetails"
                  required
                  rows={6}
                  placeholder="What are you building, what's blocking it, and when do you need it live?"
                  className={`${field} resize-y`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2b857a] px-6 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(43,133,122,0.24)] transition duration-300 hover:bg-[#236b62] focus:outline-none focus:ring-2 focus:ring-[#2b857a] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send enquiry
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>

              {/* Result feedback, announced to screen readers */}
              <div aria-live="polite" className="mt-4 min-h-[1.5rem]">
                {status === "success" && (
                  <p className="inline-flex items-start gap-2 text-sm font-medium text-[#2b857a]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    {message}
                  </p>
                )}
                {status === "error" && (
                  <p className="text-sm font-medium text-red-600 dark:text-red-400">
                    {message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
