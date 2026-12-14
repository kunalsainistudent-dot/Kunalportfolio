"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building,
  ShoppingBag,
  Cpu,
  Quote,
  ChevronDown,
} from "lucide-react";
import PulseCard from "@/components/PulseCard";
import ScrollReveal from "@/components/ScrollReveal";

/**
 * Case Studies Showcase — Scannable Impact First
 * - Leads with Client, Result Headline, and 3 Hero Metric Tiles
 * - Concise Problem -> Solution summary + Quote watermark
 * - Optional "View Architecture & Stack" toggle keeps technical depth 1 click away
 *   without cluttering first-glance readability
 */

const CASE_STUDIES = [
  {
    id: "real-estate",
    num: "01",
    category: "Luxury Real Estate",
    client: "PrimeEstates Luxury Living",
    icon: Building,
    headline: "$14.2M Pipeline Generated via Autonomous WhatsApp Qualification",
    problem: "80%+ of paid leads were unqualified tire-kickers wasting broker hours.",
    solution: "Meta CAPI offline conversion feedback paired with an autonomous WhatsApp liquidity qualifier.",
    metrics: [
      { label: "Pipeline Value", value: "$14.2M" },
      { label: "Blended ROAS", value: "6.2x" },
      { label: "Tour CPA", value: "-54%" },
    ],
    strategy: [
      "Algorithmic audience exclusions filtering out sub-tier financial demographics",
      "Dynamic Meta CAPI offline conversion signal sync with CRM closures",
      "Autonomous WhatsApp AI bot verifying proof of liquidity and auto-scheduling tours",
    ],
    techStack: ["Meta Ads", "Google Search", "Meta CAPI", "WhatsApp AI", "HubSpot CRM"],
    quote: "Kunal eliminated tire-kickers entirely. Our sales directors only meet buyers who have passed algorithmic liquidity checks.",
  },
  {
    id: "ecommerce",
    num: "02",
    category: "D2C Apparel & Lifestyle",
    client: "Aura Botanicals & Lifestyle",
    icon: ShoppingBag,
    headline: "Scaled Revenue from $180k/mo to $650k/mo at 4.4x Blended ROAS",
    problem: "Ad fatigue capped scale at $180k/mo and compressed ROAS as spend increased.",
    solution: "Built a 30-angle weekly psychological UGC testing matrix with 1-click mobile upsells.",
    metrics: [
      { label: "Revenue Growth", value: "3.6x" },
      { label: "Blended ROAS", value: "4.4x" },
      { label: "3s Hook Rate", value: "+72%" },
    ],
    strategy: [
      "Deconstructed consumer cognitive purchase barriers through video objection destruction",
      "Iterated 30+ ad creatives weekly across Meta and TikTok Spark feeds",
      "Full mobile CRO redesign with friction-free one-click upsells",
    ],
    techStack: ["Meta Ads", "TikTok Ads", "Shopify Plus", "Creative Matrix", "Klaviyo"],
    quote: "Our blended ROAS held steady at 4.4x even as we quadrupled monthly spend. The creative matrix framework solved our ad fatigue.",
  },
  {
    id: "b2b-saas",
    num: "03",
    category: "B2B Enterprise SaaS",
    client: "NeuralScale AI Infrastructure",
    icon: Cpu,
    headline: "-68% Demo CPA via Commercial Search Intent Dominance",
    problem: "Enterprise demos cost $320 each with high abandonment on static capture forms.",
    solution: "Captured exact high-intent search terms with an interactive ROI calculator funnel.",
    metrics: [
      { label: "Demo CPA", value: "-68%" },
      { label: "Booked Demos", value: "380+" },
      { label: "Pipeline ACV", value: "$4.8M" },
    ],
    strategy: [
      "Hyper-targeted Google Search & YouTube campaigns targeting exact tech stack keywords",
      "Dynamic interactive ROI calculator lander eliminating tire-kickers",
      "Automated lead enrichment & routing directly into executive SDR calendars",
    ],
    techStack: ["Google Ads", "YouTube Ads", "Next.js Lander", "Clearbit", "Salesforce"],
    quote: "Kunal cut our cost per qualified enterprise demo by more than two-thirds within the first 60 days of taking over paid search.",
  },
];

export default function CaseStudies() {
  const [activeTab, setActiveTab] = useState(0);
  const [showTech, setShowTech] = useState(false);
  const activeStudy = CASE_STUDIES[activeTab];
  const Icon = activeStudy.icon;

  return (
    <section
      id="case-studies"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20"
    >
      <ScrollReveal className="editorial-section-header flex flex-col min-[1080px]:flex-row min-[1080px]:items-end justify-between gap-4">
        <div>
          <span className="editorial-eyebrow mb-2.5">Case Studies</span>
          <h2 className="font-['Inter'] editorial-heading text-2xl sm:text-4xl lg:text-[44px] font-bold text-[var(--color-text)]">
            Selected work. <span className="editorial-em">Verified impact.</span>
          </h2>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 shrink-0 max-w-full">
          {CASE_STUDIES.map((study, idx) => (
            <button
              key={study.id}
              onClick={() => setActiveTab(idx)}
              className={`shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full font-['Inter'] text-xs font-bold transition-all border cursor-pointer ${
                activeTab === idx
                  ? "bg-[var(--color-accent)] text-[var(--color-bg)] border-[var(--color-accent)] shadow-[0_4px_14px_var(--color-accent-glow)]"
                  : "bg-[var(--color-card-surface)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-accent-border-40)] hover:text-[var(--color-text)]"
              }`}
            >
              {study.category}
            </button>
          ))}
        </div>
      </ScrollReveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStudy.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
        >
          <PulseCard className="p-5 sm:p-10">
            <div className="grid grid-cols-1 min-[960px]:grid-cols-12 gap-6 sm:gap-8 items-start">
              {/* Left: Client + Big Headline + 3 Big Metrics + Problem/Solution */}
              <div className="min-[960px]:col-span-7 space-y-5 sm:space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[var(--color-bg)] text-[var(--color-accent)] border border-[var(--color-border)]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-['Inter'] font-bold uppercase tracking-wider border border-[var(--color-accent-border-40)] bg-[var(--color-accent-subtle)] text-[var(--color-accent)]">
                    {activeStudy.client}
                  </span>
                </div>

                <h3 className="font-['Inter'] text-xl sm:text-3xl font-extrabold text-[var(--color-text)] leading-tight tracking-tight">
                  {activeStudy.headline}
                </h3>

                {/* 3 Big Result Numbers Front & Center */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {activeStudy.metrics.map((m) => (
                    <div key={m.label} className="p-2.5 sm:p-4 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] text-center">
                      <span className="font-['Inter'] text-lg min-[400px]:text-xl sm:text-3xl font-extrabold text-[var(--color-accent)] block">
                        {m.value}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-['Inter'] font-semibold text-[var(--color-text-secondary)] block mt-0.5 sm:mt-1 leading-tight">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Concise Problem -> Solution */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)]">
                    <span className="font-mono text-[10px] font-bold text-[var(--color-text-muted)] uppercase block mb-1">
                      Bottleneck
                    </span>
                    <p className="text-[var(--color-text-secondary)] leading-relaxed">{activeStudy.problem}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-accent-border-40)]">
                    <span className="font-mono text-[10px] font-bold text-[var(--color-accent)] uppercase block mb-1">
                      Solution
                    </span>
                    <p className="text-[var(--color-text)] font-medium leading-relaxed">{activeStudy.solution}</p>
                  </div>
                </div>
              </div>

              {/* Right: Client Quote + Expandable Technical Breakdown */}
              <div className="min-[960px]:col-span-5 flex flex-col space-y-4 min-[960px]:border-l border-[var(--color-border-hairline)] min-[960px]:pl-8">
                <div className="p-6 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] relative overflow-hidden">
                  <Quote className="w-10 h-10 text-[var(--color-accent)] opacity-15 absolute top-3 right-3 pointer-events-none" />
                  <p className="font-['Inter'] text-xs sm:text-sm italic text-[var(--color-text)] leading-relaxed mb-4 pr-6">
                    &ldquo;{activeStudy.quote}&rdquo;
                  </p>
                  <div className="pt-3 border-t border-[var(--color-border-hairline)]">
                    <span className="font-['Inter'] text-xs font-bold text-[var(--color-accent)] block">
                      Executive Leadership
                    </span>
                    <span className="font-mono text-[10px] text-[var(--color-text-muted)] block">
                      {activeStudy.client}
                    </span>
                  </div>
                </div>

                {/* Expandable Stack & Strategy Details */}
                <div>
                  <button
                    type="button"
                    onClick={() => setShowTech((v) => !v)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-[var(--color-accent-border-40)] flex items-center justify-between text-xs font-['Inter'] font-bold text-[var(--color-text)] transition-colors cursor-pointer"
                  >
                    <span>{showTech ? "Hide Stack & Execution Details" : "View Stack & Execution Details"}</span>
                    <ChevronDown className={`w-4 h-4 text-[var(--color-accent)] transition-transform ${showTech ? "rotate-180" : ""}`} />
                  </button>

                  {showTech && (
                    <div className="mt-3 p-4 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] space-y-3">
                      <ul className="space-y-2">
                        {activeStudy.strategy.map((item, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2 text-xs text-[var(--color-text-secondary)]">
                            <span className="text-[var(--color-accent)] font-bold shrink-0">&mdash;</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--color-border-hairline)]">
                        {activeStudy.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[var(--color-card-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </PulseCard>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
