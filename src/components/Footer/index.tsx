"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, ShieldCheck } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { SiX } from "react-icons/si";

import { siteConfig } from "@/lib/site";

const linkGroups = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Hire Developer", href: "/hire-developer" },
      { label: "Hire Team", href: "/hire-team" },
      { label: "Hourly Developer", href: "/hourly-developer" },
      { label: "Project Based", href: "/project-based" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Services", href: "/services" },
      { label: "Industries", href: "/industries" },
      { label: "Tools & Integrations", href: "/tools" },
      { label: "Use Cases", href: "/use-cases" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Help Center", href: "/support-help" },
      { label: "Open Ticket", href: "/open-support-ticket" },
    ],
  },
] as const;

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61580509365459",
    icon: FaFacebookF,
  },
  {
    label: "X",
    href: "https://x.com/wotholic",
    icon: SiX,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/wortholicai/",
    icon: FaInstagram,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/wortholic",
    icon: FaLinkedinIn,
  },
] as const;

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-[#e2eceb] bg-[#f7faf9] text-[#3f4f4e] dark:border-white/10 dark:bg-[#0b0f0f] dark:text-white/70">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2b857a]/40 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(43,133,122,0.06)_0%,rgba(255,255,255,0)_38%,rgba(43,133,122,0.05)_100%)] dark:opacity-40" />

      <div className="container relative">
        <div className="grid gap-10 border-b border-[#e2eceb] py-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:py-14 dark:border-white/10">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#2b857a]">
              Build with Wortholic
            </p>
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-[#101828] sm:text-4xl dark:text-white">
              Software teams, AI products, and cloud platforms delivered with
              care.
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#2b857a] px-6 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(43,133,122,0.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#236b62] focus:outline-none focus:ring-2 focus:ring-[#2b857a] focus:ring-offset-2 focus:ring-offset-[#f7faf9]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#d5e3e1] bg-white px-6 text-sm font-semibold text-[#101828] transition duration-300 hover:-translate-y-0.5 hover:border-[#2b857a]/60 hover:text-[#2b857a] focus:outline-none focus:ring-2 focus:ring-[#2b857a] focus:ring-offset-2 focus:ring-offset-[#f7faf9] dark:border-white/12 dark:bg-white/[0.04] dark:text-white"
            >
              Contact Us
              <Mail className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid gap-10 py-12 lg:grid-cols-[1.1fr_1.5fr] lg:gap-14 lg:py-14">
          <div className="max-w-xl">
            <Link href="/" className="inline-flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-lg border border-[#e2eceb] bg-white p-2 shadow-[0_8px_24px_rgba(16,24,40,0.06)] dark:border-white/10">
                <Image
                  src="/images/logo/wortholic-mark.svg"
                  alt="Wortholic"
                  width={120}
                  height={120}
                  className="h-full w-full object-contain"
                  priority={false}
                />
              </span>
              <span>
                <span className="block text-2xl font-semibold tracking-normal text-[#101828] dark:text-white">
                  {siteConfig.name}
                </span>
                <span className="mt-1 block text-sm font-medium text-[#2b857a]">
                  AI product engineering
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-md text-base leading-7 text-[#5b6b6b] dark:text-white/60">
              Professional software development for companies that need reliable
              systems, polished products, and delivery teams that stay close to
              the work.
            </p>

            <div className="mt-7 grid gap-3 text-sm text-[#3f4f4e] dark:text-white/70">
              <Link
                href="/contact"
                className="group inline-flex w-fit items-center gap-3 rounded-lg border border-[#e2eceb] bg-white px-4 py-3 transition hover:border-[#2b857a]/50 hover:text-[#2b857a] dark:border-white/10 dark:bg-white/[0.04]"
              >
                <Mail className="h-4 w-4 text-[#2b857a]" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </Link>
              <div className="inline-flex w-fit items-center gap-3 rounded-lg border border-[#e2eceb] bg-white px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
                <MapPin className="h-4 w-4 text-[#2b857a]" aria-hidden="true" />
                <span>Serving clients worldwide</span>
              </div>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#2b857a]">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-[#5b6b6b] transition hover:text-[#2b857a] dark:text-white/60 dark:hover:text-white"
                      >
                        <span className="h-px w-0 bg-[#2b857a] transition-all duration-300 group-hover:w-4" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col border-t border-[#e2eceb] py-7 text-center md:flex-row md:items-center md:justify-between dark:border-white/10">
          <div className="flex w-full flex-wrap items-center justify-center gap-3 text-sm text-[#778887] md:justify-start dark:text-white/50">
            <span>
              &copy; {year} {siteConfig.legalName}. All rights reserved.
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-[#2b857a]/60 md:block" />
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#2b857a]" aria-hidden="true" />
              AI products / Web platforms / Cloud delivery
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
