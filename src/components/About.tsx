"use client";

import React from "react";
import {
  CheckCircle2,
  Award,
  BadgeCheck,
  Cpu,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

/**
 * About Section — Clean Editorial Profile & KPIs
 * - Concise single-paragraph narrative + 3-stat hairline strip + 2 crisp pillars
 * - Uses /hero-avatar.jpg consistently with Hero & Navbar, certifications, and core positioning
 */

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20"
    >
      <div className="grid grid-cols-1 min-[960px]:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
        {/* Left: Portrait & Badges */}
        <ScrollReveal stagger={1} className="min-[960px]:col-span-5 relative flex justify-center">
          <div className="absolute inset-0 bg-[var(--color-accent)] opacity-[0.18] blur-[60px] rounded-3xl -z-10 transform -rotate-2 scale-95" />

          <div className="relative w-full max-w-md p-4 rounded-3xl bg-[var(--color-card-surface)] border border-[var(--color-border)] shadow-md space-y-3">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-inner bg-[var(--color-bg-darkest)]">
              <img
                src="/hero-avatar.jpg"
                alt="Kunal M Saini — Performance Marketing Specialist & AI Systems Expert"
                className="w-full h-auto object-cover object-top block [mask-image:radial-gradient(ellipse_95%_95%_at_50%_50%,black_82%,transparent_100%)]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[var(--color-bg-darkest)]/80 to-transparent" />
            </div>

            <div className="p-3.5 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] flex items-center justify-between">
              <div>
                <div className="font-['Inter'] text-xl font-bold text-[var(--color-text)]">
                  7+ Years
                </div>
                <div className="font-['Inter'] text-xs font-bold text-[var(--color-accent)]">
                  Digital Growth &amp; Systems
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-[var(--color-accent-subtle)] border border-[var(--color-accent-border-40)] flex items-center justify-center text-[var(--color-accent)]">
                <Award className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-4 p-1.5 sm:p-2 flex flex-wrap items-center justify-around gap-y-2 gap-x-2 font-['Inter'] text-[11px] sm:text-xs font-bold text-[var(--color-text-secondary)]">
              <div className="flex items-center gap-1.5">
                <BadgeCheck className="w-4 h-4 text-[var(--color-accent)]" />
                <span>Meta Certified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BadgeCheck className="w-4 h-4 text-[var(--color-accent)]" />
                <span>Google Ads Partner</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-[var(--color-accent)]" />
                <span>AI Architecture</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Right: Concise Narrative + KPI Strip */}
        <ScrollReveal stagger={2} className="min-[960px]:col-span-7 flex flex-col">
          <span className="editorial-eyebrow mb-2.5">About Kunal</span>

          <h2 className="font-['Inter'] editorial-heading text-2xl sm:text-4xl lg:text-[44px] font-bold text-[var(--color-text)] mb-4">
            Ruthless paid ads.{" "}
            <span className="editorial-em">Autonomous AI.</span>
          </h2>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[var(--color-text-muted)] pb-4 mb-5 border-b border-[var(--color-border-hairline)]">
            <span className="text-[var(--color-text)] font-bold">Kunal M Saini</span>
            <span>&bull;</span>
            <span>@digitalkunalsaini</span>
            <span>&bull;</span>
            <span>100+ Campaigns Across Real Estate, D2C &amp; B2B</span>
          </div>

          <p className="font-['Inter'] text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed mb-7">
            I partner directly with founders to eliminate lead leakage and scale profitable acquisition—combining data-backed paid media, cognitive psychology, and 24/7 AI workflows.
          </p>

          {/* 3-Column Horizontal KPI Strip */}
          <div className="grid grid-cols-3 divide-x divide-[var(--color-border-hairline)] py-4 sm:py-5 mb-6 sm:mb-7 border-y border-[var(--color-border-hairline)]">
            <div className="pr-2 sm:pr-4">
              <div className="font-['Inter'] text-xl sm:text-3xl font-extrabold text-[var(--color-text)] leading-none">
                7<span className="text-[var(--color-accent)]">+</span>
              </div>
              <div className="font-mono text-[10px] sm:text-xs text-[var(--color-text-muted)] uppercase tracking-wider mt-1.5">
                Years Exp
              </div>
            </div>
            <div className="px-2 sm:px-4">
              <div className="font-['Inter'] text-xl sm:text-3xl font-extrabold text-[var(--color-text)] leading-none">
                100<span className="text-[var(--color-accent)]">+</span>
              </div>
              <div className="font-mono text-[10px] sm:text-xs text-[var(--color-text-muted)] uppercase tracking-wider mt-1.5">
                Campaigns
              </div>
            </div>
            <div className="pl-2 sm:pl-4">
              <div className="font-['Inter'] text-xl sm:text-3xl font-extrabold text-[var(--color-text)] leading-none">
                4.8<span className="text-[var(--color-accent)]">x</span>
              </div>
              <div className="font-mono text-[10px] sm:text-xs text-[var(--color-text-muted)] uppercase tracking-wider mt-1.5">
                Avg ROAS
              </div>
            </div>
          </div>

          {/* 2 Crisp Clean Pillars (Zero heavy extra cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 text-sm font-['Inter'] font-bold italic text-[var(--color-text)] mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                <span>First-Principles Media Buying</span>
              </div>
              <p className="font-['Inter'] text-xs text-[var(--color-text-secondary)] leading-relaxed">
                Every rupee targeted toward validated audience segments and server-side conversion signals.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm font-['Inter'] font-bold italic text-[var(--color-text)] mb-1.5">
                <Cpu className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                <span>Autonomous LLM Ops</span>
              </div>
              <p className="font-['Inter'] text-xs text-[var(--color-text-secondary)] leading-relaxed">
                Conversational AI agents filtering tire-kickers and booking meetings 24/7 automatically.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
