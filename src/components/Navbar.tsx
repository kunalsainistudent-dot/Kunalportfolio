"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Calendar } from "lucide-react";

/**
 * Calm Editorial Sticky Glass Navigation
 * - Inspired by mynameiskalam.com's quiet single-row bar:
 *   Left brand identity, crisp center links, single primary Book Call CTA on desktop
 * - Center nav links hidden under 600px
 * - Pure brand.css variables (0 hardcoded hex colors)
 */

const NAV_LINKS = [
  { name: "Services", href: "/#services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Instagram", href: "/#instagram-content" },
  { name: "Case Studies", href: "/#case-studies" },
  { name: "About", href: "/#about" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass-nav py-3 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Left: Clean Brand Identity */}
        <a href="/" className="flex items-center gap-2.5 group min-w-0">
          <img
            src="/logo.png"
            alt="Kunal M Saini Logo"
            className="h-8 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col min-w-0">
            <span className="font-['Inter'] text-sm sm:text-base font-bold text-[var(--color-text)] tracking-tight group-hover:text-[var(--color-accent)] transition-colors truncate">
              Kunal M Saini
            </span>
            <span className="font-['Inter'] text-[10px] font-semibold tracking-wider uppercase text-[var(--color-accent)] truncate">
              @digitalkunalsaini
            </span>
          </div>
        </a>

        {/* Right/Center: Quiet Navigation Links (Hidden under 600px) */}
        <div className="flex items-center gap-4 lg:gap-6 shrink-0">
          <nav className="hidden min-[600px]:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 rounded-md font-['Inter'] text-xs lg:text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent-subtle)] transition-all duration-200 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Single Clean Primary CTA on >=960px */}
          <a
            href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-[960px]:inline-flex items-center justify-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full font-['Inter'] text-xs font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] active:scale-95 transition-all duration-200 group"
          >
            <span>Book Strategy Call</span>
            <span className="w-6 h-6 rounded-full bg-[var(--color-bg)] text-[var(--color-accent)] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </span>
          </a>

          {/* Mobile Actions (<600px hamburger + compact Book Call) */}
          <div className="flex min-[960px]:hidden items-center gap-2">
            <a
              href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full font-['Inter'] text-xs font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] whitespace-nowrap"
            >
              Book Call
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-[600px]:hidden p-2 rounded-lg bg-[var(--color-card-surface)] text-[var(--color-text)] hover:text-[var(--color-accent)] border border-[var(--color-border)]"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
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
                  className="py-3.5 text-sm font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </a>
              ))}
              <div className="pt-4 mt-2 flex flex-col gap-2.5 border-t-0">
                <a
                  href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-3 rounded-full font-['Inter'] text-sm font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)]"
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
