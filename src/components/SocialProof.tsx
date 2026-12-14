"use client";

import React from "react";
import {
  ShieldCheck,
  BarChart3,
  Zap,
  Award,
  ArrowUpRight,
} from "lucide-react";
import PulseCard from "@/components/PulseCard";
import ScrollReveal from "@/components/ScrollReveal";

/**
 * Social Proof — High-Signal KPI Strip & Vertical Pills
 * - Inspired by Kalam's horizontal KPIs + "Industries Served" compact pill bar
 * - Eliminates dense paragraphs & duplicate boxes so every figure is grasped instantly
 * - Pure brand.css variables (0 hardcoded hex colors)
 */

const STATS = [
  {
    label: "Campaigns Managed",
    value: "100+",
    accent: true,
    subtext: "Meta, Google & full-funnel scale.",
    icon: ShieldCheck,
  },
  {
    label: "Portfolio ROAS",
    value: "4.8x",
    accent: false,
    subtext: "Verified via Meta CAPI & analytics.",
    icon: BarChart3,
  },
  {
    label: "Workflow Automation",
    value: "85%",
    accent: true,
    subtext: "Automated lead triage & CRM sync.",
    icon: Zap,
  },
  {
    label: "Client Retention",
    value: "94%",
    accent: false,
    subtext: "Sustained long-term growth partners.",
    icon: Award,
  },
];

const VERTICALS = [
  { name: "Luxury Real Estate", tag: "$14.2M Pipeline" },
  { name: "D2C Apparel & Wellness", tag: "4.4x Blended ROAS" },
  { name: "B2B Enterprise SaaS", tag: "-68% Demo CPA" },
  { name: "High-Ticket Coaching", tag: "99.4% Scored Leads" },
];

export default function SocialProof() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20">
      <ScrollReveal className="editorial-section-header flex flex-col min-[960px]:flex-row min-[960px]:items-end justify-between gap-4">
        <div>
          <span className="editorial-eyebrow mb-2.5">Verified Outcomes</span>
          <h2 className="font-['Inter'] editorial-heading text-2xl sm:text-4xl lg:text-[44px] font-bold text-[var(--color-text)]">
            Proven returns. <span className="editorial-em">By the numbers.</span>
          </h2>
        </div>

        <a
          href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-['Inter'] font-bold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
        >
          <span>Consult on Your Vertical</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </ScrollReveal>

      {/* 4 Clean KPI Cards (Compact horizontal layout on phones, full card on desktop) */}
      <div className="grid grid-cols-1 min-[960px]:grid-cols-4 gap-3.5 sm:gap-5 mb-6 sm:mb-8 w-full">
        {STATS.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <ScrollReveal key={stat.label} stagger={(idx + 1) as 1 | 2 | 3 | 4} className="h-full">
              <PulseCard className="p-4 sm:p-6 flex flex-row min-[960px]:flex-col items-center min-[960px]:items-stretch justify-between gap-4 h-full">
                <div className="min-[960px]:order-2">
                  <div
                    className={`font-['Inter'] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-none min-[960px]:mb-2.5 ${
                      stat.accent ? "text-[var(--color-accent)]" : "text-[var(--color-text)]"
                    }`}
                  >
                    {stat.value}
                  </div>
                </div>

                <div className="flex-1 min-[960px]:flex-none min-[960px]:order-1 text-right min-[960px]:text-left">
                  <div className="flex items-center justify-end min-[960px]:justify-between gap-2 mb-1 min-[960px]:mb-4">
                    <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[var(--color-text-muted)] uppercase tracking-wider">
                      {stat.label}
                    </span>
                    <Icon className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                  </div>
                  <p className="font-['Inter'] text-xs text-[var(--color-text-secondary)]">
                    {stat.subtext}
                  </p>
                </div>
              </PulseCard>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Kalam-Style Compact Verticals Strip */}
      <ScrollReveal stagger={2}>
        <div className="p-4 sm:p-6 rounded-2xl bg-[var(--color-card-surface)] border border-[var(--color-border)] flex flex-col min-[960px]:flex-row min-[960px]:items-center justify-between gap-3 sm:gap-4">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] shrink-0">
            Industries Served
          </span>
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 w-full min-[960px]:w-auto">
            {VERTICALS.map((v) => (
              <div
                key={v.name}
                className="px-3.5 py-2.5 sm:py-2 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-xs flex items-center justify-between sm:justify-start gap-2"
              >
                <span className="font-bold text-[var(--color-text)]">{v.name}</span>
                <span className="font-mono text-[11px] font-bold text-[var(--color-accent)]">
                  {v.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
