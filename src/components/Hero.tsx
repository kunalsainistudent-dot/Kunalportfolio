"use client";

import React from "react";
import {
  Calendar,
  BadgeCheck,
  TrendingUp,
  Bot,
  CreditCard,
  ArrowUpRight,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

/**
 * Hero Section — Inspired by mynameiskalam.com
 * - Left: Eyebrow, crisp 2-line headline, 1-sentence value prop, 2 primary CTAs, 3 trust markers
 * - Right: Founder graphic avatar (/hero-avatar.jpg) framed with floating top-right availability pill
 *   and bottom-left metric badge, eliminating text density above the fold
 * - Bottom: Clean dark stack marquee strip
 * - Pure brand.css variables (0 hardcoded hex colors)
 */

const PLATFORM_STACK = [
  "Meta Ads",
  "Google Ads",
  "Meta CAPI",
  "WhatsApp AI",
  "Shopify Plus",
  "HubSpot",
  "YouTube Ads",
  "Salesforce",
  "Klaviyo",
];

export default function Hero() {
  return (
    <>
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-6 sm:pt-14 lg:pt-20 pb-10 sm:pb-16 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hero-grid-bg -z-10" />
        <div className="pointer-events-none absolute -top-20 left-1/4 w-[520px] h-[320px] bg-[var(--color-accent)] opacity-[0.18] blur-[150px] rounded-full -z-10" />

        <div className="grid grid-cols-1 min-[960px]:grid-cols-12 gap-y-5 min-[960px]:gap-y-6 min-[960px]:gap-x-10 lg:gap-x-12 items-center">
          {/* Block 1 (Headline & Subheadline): 1st on phone & desktop Row 1 Left */}
          <div className="order-1 min-[960px]:order-none min-[960px]:col-span-6 lg:col-span-7 min-[960px]:col-start-1 min-[960px]:row-start-1 min-[960px]:self-end flex flex-col items-start text-left">
            <ScrollReveal>
              <span className="editorial-eyebrow mb-3 sm:mb-4">
                Performance Marketing &bull; AI Systems
              </span>
            </ScrollReveal>

            <ScrollReveal stagger={1}>
              <h1 className="font-['Inter'] editorial-heading text-[32px] min-[390px]:text-[38px] sm:text-5xl lg:text-[64px] font-extrabold text-[var(--color-text)] mb-3 sm:mb-4 max-w-[15ch]">
                STOP RUNNING BLIND.{" "}
                <span className="editorial-em block">
                  SCALE WITH DATA &amp; AI.
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal stagger={2}>
              <p className="font-['Inter'] text-sm sm:text-lg font-medium text-[var(--color-text-secondary)] leading-relaxed max-w-[42ch]">
                Acquiring high-intent buyers &amp; compounding eCommerce revenue across{" "}
                <span className="text-[var(--color-text)] font-bold">100+ Meta &amp; Google campaigns</span>.
              </p>
            </ScrollReveal>
          </div>

          {/* Block 2 (Founder Avatar Showcase): 2nd on phone (between text & CTAs), Right Column span-2 on desktop */}
          <div className="order-2 min-[960px]:order-none min-[960px]:col-span-6 lg:col-span-5 min-[960px]:col-start-7 lg:col-start-8 min-[960px]:row-start-1 min-[960px]:row-span-2 min-[960px]:self-center w-full max-w-[340px] sm:max-w-md min-[960px]:max-w-none mx-auto relative py-1 sm:py-3 sm:px-2">
            <ScrollReveal stagger={2}>
              {/* Ambient orange radial glow behind avatar */}
              <div className="pointer-events-none absolute inset-4 rounded-full bg-[var(--color-accent)] opacity-[0.18] blur-[80px] -z-10" />

              {/* Top-Right Floating Availability Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-bg-darkest)] border border-[var(--color-border)] shadow-xl absolute top-2.5 right-2.5 sm:top-1 sm:right-2 z-20 sm:rotate-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent)]"></span>
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--color-text)]">
                  Available For Projects
                </span>
              </div>

              {/* Clean Framed Avatar Showcase */}
              <div className="hero-tilted-window relative rounded-3xl bg-[var(--color-bg-darkest)] border border-[var(--color-border)] shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden">
                <img
                  src="/hero-avatar.jpg"
                  alt="Kunal M Saini — Performance Marketing & AI Systems"
                  className="w-full h-auto object-cover object-top block [mask-image:radial-gradient(ellipse_95%_95%_at_50%_50%,black_82%,transparent_100%)]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--color-bg-darkest)]/85 to-transparent" />
              </div>

              {/* Bottom-Left Proof Badge: Stacked cleanly below avatar on phones (<640px), floating corner on sm+ */}
              <a
                href="#case-studies"
                className="mt-3 sm:mt-0 w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3 px-4 py-3 rounded-2xl bg-[var(--color-card-surface)]/95 border border-[var(--color-border)] backdrop-blur-xl shadow-2xl sm:absolute sm:-bottom-2 sm:-left-2 z-20 hover:border-[var(--color-accent-border-40)] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="font-['Inter'] text-2xl font-extrabold text-[var(--color-accent)] leading-none pr-3 border-r border-[var(--color-border-hairline)]">
                    4.8x
                  </div>
                  <div className="text-left">
                    <div className="font-['Inter'] text-xs font-bold text-[var(--color-text)] flex items-center gap-1">
                      <span>Blended ROAS</span>
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                      100+ Campaigns Managed
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
              </a>
            </ScrollReveal>
          </div>

          {/* Block 3 (CTAs & Trust Strip): 3rd on phone (below avatar), desktop Row 2 Left */}
          <div className="order-3 min-[960px]:order-none min-[960px]:col-span-6 lg:col-span-7 min-[960px]:col-start-1 min-[960px]:row-start-2 min-[960px]:self-start flex flex-col items-start text-left">
            <ScrollReveal stagger={3} className="w-full sm:w-auto">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto mb-6 sm:mb-7">
                <a
                  href="/pricing"
                  className="inline-flex items-center justify-between sm:justify-center gap-3 pl-6 pr-2 py-2 rounded-full font-['Inter'] text-sm sm:text-base font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] active:scale-95 transition-all shadow-[0_6px_22px_var(--color-accent-glow)] group"
                >
                  <span>View Pricing &amp; Book</span>
                  <span className="w-8 h-8 rounded-full bg-[var(--color-bg)] text-[var(--color-accent)] flex items-center justify-center transition-transform group-hover:translate-x-0.5 shrink-0">
                    <CreditCard className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </a>

                <a
                  href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-['Inter'] text-sm sm:text-base font-bold text-[var(--color-text)] bg-[var(--color-card-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] active:scale-95 transition-all"
                >
                  <span>Book Strategy Call</span>
                  <Calendar className="w-4 h-4 stroke-[2.2]" />
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal stagger={4} className="w-full pt-4 sm:pt-5 border-t border-[var(--color-border-hairline)]">
              <div className="flex flex-wrap items-center gap-y-2 gap-x-4 sm:gap-x-6">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <BadgeCheck className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                  <span className="font-['Inter'] text-xs sm:text-sm font-bold text-[var(--color-text)]">
                    100+ Campaigns
                  </span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <TrendingUp className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                  <span className="font-['Inter'] text-xs sm:text-sm font-bold text-[var(--color-text)]">
                    Lead Gen &amp; eCommerce
                  </span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Bot className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                  <span className="font-['Inter'] text-xs sm:text-sm font-bold text-[var(--color-text)]">
                    Psychology &amp; AI Systems
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Clean Dark Stack Marquee Strip */}
      <div className="w-full bg-[var(--color-bg-darkest)] border-y border-[var(--color-border-hairline)] py-3.5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center gap-6">
          <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-text-muted)] hidden sm:inline-block">
            Core Stack
          </span>
          <div className="flex-1 overflow-hidden relative">
            <div className="marquee-track gap-3">
              {[...PLATFORM_STACK, ...PLATFORM_STACK].map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="shrink-0 px-3.5 py-1 rounded-lg bg-[var(--color-card-surface)] border border-[var(--color-border)] font-['Inter'] text-xs font-semibold text-[var(--color-text-secondary)] flex items-center gap-2 whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
