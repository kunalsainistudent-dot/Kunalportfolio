"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Calendar } from "lucide-react";

/**
 * Editorial Sticky Glass Navigation
 * - Inspired by Kalam's crisp single-bar nav with tinted hover pills + circular arrow badge CTA
 * - Retains Pulse backdrop blur + bottom hairline & hidden center links under 600px
 * - Pure brand.css variables (0 hardcoded hex colors)
 */

const NAV_LINKS = [
  { name: "Services", href: "/#services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Instagram", href: "/#instagram-content" },
  { name: "Case Studies", href: "/#case-studies" },
  { name: "About Me", href: "/#about" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass-nav py-3 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <a href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <div className="relative shrink-0">
              <img
                src="/logo.png"
                alt="Kunal M Saini Logo"
                className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] ring-2 ring-[var(--color-bg)] shadow-[0_0_8px_var(--color-accent)]"></span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-['Inter'] text-sm sm:text-lg font-bold text-[var(--color-text)] tracking-tight group-hover:text-[var(--color-accent)] transition-colors truncate">
                Kunal M Saini
              </span>
              <span className="font-['Inter'] text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-[var(--color-text-secondary)] flex items-center gap-1.5 truncate">
                <span className="hidden min-[420px]:inline">Performance &amp; AI</span>
                <span className="hidden min-[420px]:inline-block w-1 h-1 rounded-full bg-[var(--color-accent)] shrink-0"></span>
                <span className="text-[var(--color-accent)] font-bold truncate">@digitalkunalsaini</span>
              </span>
            </div>
          </a>
        </div>

        {/* Center: Clean Editorial Nav Links with Tinted Hover Pills (Hidden under 600px) */}
        <nav className="hidden min-[600px]:flex items-center gap-0.5 lg:gap-1 shrink-0">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-2.5 lg:px-3.5 py-1.5 rounded-md font-['Inter'] text-xs lg:text-sm font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent-subtle)] transition-all duration-200 whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right: Full Action Buttons (Desktop >=960px) */}
        <div className="hidden min-[960px]:flex items-center gap-3 shrink-0">
          <a
            href="/pricing"
            className="px-4 py-2 rounded-full font-['Inter'] text-xs sm:text-sm font-bold text-[var(--color-text)] bg-[var(--color-card-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-200 shadow-xs"
          >
            <span>Rate Card</span>
          </a>
          <a
            href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full font-['Inter'] text-xs sm:text-sm font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] active:scale-95 transition-all duration-200 shadow-[0_4px_16px_var(--color-accent-glow)] group"
          >
            <span>Book Strategy Call</span>
            <span className="w-7 h-7 rounded-full bg-[var(--color-bg)] text-[var(--color-accent)] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </span>
          </a>
          <a
            href="/#about"
            className="relative block w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden ring-2 ring-[var(--color-accent-border-40)] hover:ring-[var(--color-accent)] transition-all bg-[var(--color-bg-darkest)]"
            title="About Kunal M Saini"
          >
            <img
              src="/hero-avatar.jpg"
              alt="Kunal M Saini Avatar"
              className="w-full h-full object-cover object-top"
            />
          </a>
        </div>

        {/* Tablet & Mobile Actions */}
        <div className="flex min-[960px]:hidden items-center gap-2 shrink-0">
          <a
            href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-full font-['Inter'] text-xs font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] shadow-xs whitespace-nowrap"
          >
            Book Call
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-[600px]:hidden p-2 rounded-xl bg-[var(--color-card-surface)] text-[var(--color-text)] hover:text-[var(--color-accent)] border border-[var(--color-border)] shadow-xs"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu Sheet (Under 600px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="min-[600px]:hidden px-6 pt-2 pb-6 bg-[var(--color-card-surface)] backdrop-blur-2xl border-b border-[var(--color-border)] shadow-xl overflow-hidden"
          >
            <nav className="flex flex-col divide-y divide-[var(--color-border-hairline)]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 text-base font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </a>
              ))}
              <div className="pt-4 mt-2 flex flex-col gap-2.5 border-t-0">
                <a
                  href="/pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-full font-['Inter'] text-xs font-bold text-[var(--color-text)] bg-[var(--color-bg)] border border-[var(--color-border)]"
                >
                  <span>View Rates &amp; Packages</span>
                </a>
                <a
                  href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-3 rounded-full font-['Inter'] text-sm font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] shadow-md"
                >
                  <span>Book Strategy Call</span>
                  <Calendar className="w-4 h-4" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
