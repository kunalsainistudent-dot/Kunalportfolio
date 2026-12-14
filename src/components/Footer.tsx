"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, ArrowUp } from "lucide-react";

/**
 * Editorial Footer + Back-to-Top Utility
 * - Inspired by Kalam's 4-column footer with 2px orange heading accent underlines
 *   and subtle floating circular back-to-top button
 * - Retains all capability links, booking links, and contact channels
 * - Pure brand.css variables (0 hardcoded hex colors)
 */

const FOOTER_COLUMNS = [
  {
    title: "Capabilities",
    links: [
      { text: "Meta & Google Ads Funnels", href: "/#services" },
      { text: "AI Systems & LLM Triage", href: "/#services" },
      { text: "Creative Strategy & Hook Matrix", href: "/#services" },
      { text: "Mobile CRO & Funnel Audits", href: "/#services" },
      { text: "Instagram Content & Tutorials", href: "/#instagram-content" },
    ],
  },
  {
    title: "Engagement",
    links: [
      { text: "Official Rate Card & Pricing", href: "/pricing" },
      { text: "10% Token Deposit Option", href: "/pricing" },
      { text: "Case Studies & Attribution", href: "/#case-studies" },
      { text: "About Kunal M Saini", href: "/#about" },
      { text: "Diagnostic Audit Form", href: "/#audit-form" },
    ],
  },
  {
    title: "Connect",
    links: [
      { text: "Book Strategy Call (Google Calendar)", href: "https://calendar.app.google/gAb9osZfSYNnnoLa8", external: true },
      { text: "Instagram: @digitalkunalsaini", href: "https://instagram.com/digitalkunalsaini", external: true },
      { text: "LinkedIn Profile", href: "https://linkedin.com/in/digitalkunalsaini786", external: true },
      { text: "Webmail: contact@digitalkunalsaini.com", href: "mailto:contact@digitalkunalsaini.com" },
    ],
  },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 450);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <>
      <footer className="relative z-10 w-full bg-[var(--color-bg-darkest)] border-t border-[var(--color-border-hairline)] mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-10 pb-24 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pb-12 border-b border-[var(--color-border)]">
            {/* Brand Identity & Mission */}
            <div className="sm:col-span-2 flex flex-col justify-between space-y-4">
              <div>
                <a href="/" className="flex items-center gap-3 group mb-3">
                  <img
                    src="/logo.png"
                    alt="Kunal M Saini Logo"
                    className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
                  />
                  <div className="flex flex-col">
                    <span className="font-['Inter'] text-lg font-bold text-[var(--color-text)]">
                      Kunal M Saini
                    </span>
                    <span className="font-['Inter'] text-xs font-bold text-[var(--color-accent)]">
                      @digitalkunalsaini
                    </span>
                  </div>
                </a>

                <p className="font-['Inter'] text-xs sm:text-sm text-[var(--color-text-secondary)] max-w-sm leading-relaxed mb-4">
                  Architecting hyper-scaled acquisition funnels, algorithmic ad execution, and
                  bespoke enterprise AI systems for visionary founders.
                </p>
              </div>

              {/* System Status Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-bg)] border border-[var(--color-border)] text-[11px] font-['Inter'] font-bold text-[var(--color-text)] w-fit shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent)]"></span>
                </span>
                <span>All Systems Nominal &bull; Global Availability</span>
              </div>
            </div>

            {/* Navigation Columns with Kalam's 2px Orange Heading Accent Underline */}
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="flex flex-col space-y-3.5">
                <div>
                  <h4 className="font-['Inter'] text-xs font-bold uppercase tracking-wider text-[var(--color-text)] pb-2 inline-block border-b-2 border-[var(--color-accent)]">
                    {column.title}
                  </h4>
                </div>
                <ul className="flex flex-col space-y-2.5 font-['Inter'] text-xs text-[var(--color-text-secondary)]">
                  {column.links.map((link) => (
                    <li key={link.text}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="hover:text-[var(--color-accent)] transition-colors inline-flex items-center gap-1"
                      >
                        <span>{link.text}</span>
                        {link.external && <ArrowUpRight className="w-3 h-3 text-[var(--color-accent)]" />}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Sub-Footer */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-['Inter'] text-[var(--color-text-secondary)]">
            <div className="flex flex-wrap items-center gap-2">
              <span>&copy; {new Date().getFullYear()} Kunal M Saini. All Rights Reserved.</span>
              <span className="hidden sm:inline">&bull;</span>
              <span className="font-medium">Performance Marketing &amp; AI Engineering</span>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <a href="/pricing" className="hover:text-[var(--color-accent)] transition-colors">
                Terms &amp; Rates
              </a>
              <span>&bull;</span>
              <a
                href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-accent-hover)] font-bold text-[var(--color-accent)] transition-colors"
              >
                Book Strategy Call
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Utility (Desktop/tablet only so it never overlaps mobile sticky bar or card headings) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`hidden md:flex fixed right-6 bottom-6 z-40 w-10 h-10 rounded-full bg-[var(--color-card-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] text-[var(--color-text)] hover:text-[var(--color-accent)] shadow-lg items-center justify-center transition-all duration-300 cursor-pointer ${
          showTop ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-4 h-4 stroke-[2.5]" />
      </button>
    </>
  );
}
