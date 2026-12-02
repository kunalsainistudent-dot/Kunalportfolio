"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Megaphone,
  BrainCircuit,
  TrendingUp,
  ArrowRight,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import PulseCard from "@/components/PulseCard";
import ScrollReveal from "@/components/ScrollReveal";

/**
 * Services & Execution Architecture — Scannable First-Glance Design
 * - 3 concise numbered service cards (01, 02, 03) with short scannable bullets
 * - Clean Rate Card conversion banner
 * - Horizontal 4-step "How It Works" timeline joined by a scroll-drawn line
 *   with an optional expandable Live AI Runtime inspector (keeps first-glance clean!)
 */

const AI_TOUR_STEPS = [
  {
    id: "step-1",
    stepNumber: "01",
    shortTitle: "Autonomous Lead Triage",
    shortDesc: "24/7 WhatsApp & web AI scores buyer intent and books calls in 2.4s.",
    title: "Autonomous LLM Lead Qualification Agent",
    description:
      "Conversational AI interfaces with paid traffic on WhatsApp & Web, scores buyer intent, and books verified meetings 24/7.",
    stats: "2.4s Response • 99.4% Accuracy",
    codePreview: {
      type: "whatsapp",
      messages: [
        { sender: "Lead", text: "Hi, I saw your ad on Meta about scaling our brand's acquisition." },
        { sender: "Kunal AI Agent", text: "Glad you reached out! What is your current monthly ad spend across Meta and Google?" },
        { sender: "Lead", text: "Currently at $35,000/month, looking to scale to $100k/mo." },
        { sender: "Kunal AI Agent", text: "Verified: Enterprise Tier. Routing directly to Kunal's priority calendar...", highlight: true },
      ],
      status: "Lead Qualified • Tier A ($35k/mo) • Calendar Scheduled",
    },
  },
  {
    id: "step-2",
    stepNumber: "02",
    shortTitle: "Offline Signal Sync",
    shortDesc: "Feeds closed CRM revenue back to Meta CAPI & Google Ads (+32% signal).",
    title: "Meta CAPI & Google Offline Conversion Engine",
    description:
      "Feeds high-value closed CRM deals directly back to Meta and Google algorithms via server webhooks.",
    stats: "+32% Signal Fidelity • Zero Bleed",
    codePreview: {
      type: "terminal",
      lines: [
        "[webhook] CRM stage_changed -> 'Contract Signed: $14,200'",
        "[capi_sync] SHA256 hashed payload -> Meta Conversions API 200 OK",
        "[google_enhanced] Google Ads Enhanced Conversion... Synced",
        "[attribution] ROAS adjusted dynamically: 4.8x -> 6.2x",
      ],
      status: "Server-side event confirmed: 100% Attribution Accuracy",
    },
  },
  {
    id: "step-3",
    stepNumber: "03",
    shortTitle: "Creative Matrix",
    shortDesc: "30+ weekly ad hooks engineered across 4 proven buyer archetypes.",
    title: "Rapid-Iteration AI Creative Testing Matrix",
    description:
      "Systematic testing producing 30+ weekly ad hooks across FOMO, Greed, Social Proof, and Risk Inversion.",
    stats: "30+ Weekly Angles • 72% Hook Rate",
    codePreview: {
      type: "matrix",
      variants: [
        { angle: "Angle A: 'Stop Running The Same Ad'", hookRate: "78.4%", status: "Winner" },
        { angle: "Angle B: 'Agency Checks Once A Week'", hookRate: "69.2%", status: "Iterating" },
        { angle: "Angle C: '5 AI Repos For Growth'", hookRate: "82.1%", status: "Winner" },
      ],
      status: "Budget automatically shifted toward winning creatives",
    },
  },
  {
    id: "step-4",
    stepNumber: "04",
    shortTitle: "Multi-Channel Recovery",
    shortDesc: "Automated WhatsApp, SMS & email follow-up recovering lost checkouts.",
    title: "Zero-Dropoff Multi-Channel Nurture Workflows",
    description:
      "Automated sequences re-engage warm drop-offs on WhatsApp, SMS, and Email based on exact funnel behavior.",
    stats: "92.6% Recovery Rate • Sub-second Trigger",
    codePreview: {
      type: "terminal",
      lines: [
        "[trigger] Checkout drop-off detected at Step 2",
        "[dispatch] WhatsApp personalized voucher sent (8 min delay)",
        "[action] Payment completed via UPI -> Drive access granted",
      ],
      status: "Abandoned revenue salvaged and attributed automatically",
    },
  },
];

export default function Services() {
  const [activeTourIndex, setActiveTourIndex] = useState(0);
  const [showDemo, setShowDemo] = useState(false);
  const activeStep = AI_TOUR_STEPS[activeTourIndex];

  const lineSectionRef = useRef<HTMLDivElement>(null);
  const [isLineDrawn, setIsLineDrawn] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsLineDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsLineDrawn(true);
        });
      },
      { threshold: 0.2 }
    );

    const currentEl = lineSectionRef.current;
    if (currentEl) observer.observe(currentEl);
    return () => {
      if (currentEl) observer.unobserve(currentEl);
    };
  }, []);

  return (
    <section
      id="services"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-24"
    >
      {/* Header */}
      <ScrollReveal className="editorial-section-header flex flex-col min-[960px]:flex-row min-[960px]:items-end justify-between gap-4">
        <div>
          <span className="editorial-eyebrow mb-3">Services &amp; Capabilities</span>
          <h2 className="font-['Inter'] editorial-heading text-3xl sm:text-5xl font-extrabold text-[var(--color-text)]">
            GROWTH ENGINES. <span className="editorial-em">BUILT TO SCALE.</span>
          </h2>
        </div>
        <p className="font-['Inter'] text-sm sm:text-base text-[var(--color-text-secondary)] max-w-md">
          Empirical paid acquisition, consumer psychology, and automated AI workflows.
        </p>
      </ScrollReveal>

      {/* 3 Scannable Service Cards */}
      <div className="grid grid-cols-1 min-[960px]:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {/* 01 */}
        <ScrollReveal stagger={1} className="h-full">
          <PulseCard className="p-5 sm:p-7 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-start justify-between mb-5">
                <span className="font-['Inter'] text-2xl font-extrabold italic text-[var(--color-accent)]">01</span>
                <div className="w-11 h-11 rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent-border-40)] flex items-center justify-center">
                  <Megaphone className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-['Inter'] text-xl font-extrabold text-[var(--color-text)] mb-2">
                Meta &amp; Google Ads Funnels
              </h3>
              <p className="font-['Inter'] text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5">
                High-converting paid acquisition and scaling for eCommerce &amp; Lead Gen.
              </p>
              <ul className="space-y-2 mb-5 text-xs font-['Inter'] font-semibold text-[var(--color-text)]">
                <li className="flex items-center gap-2"><span className="text-[var(--color-accent)]">&mdash;</span> Multi-tier cold &amp; VIP retargeting</li>
                <li className="flex items-center gap-2"><span className="text-[var(--color-accent)]">&mdash;</span> Search &amp; PMax intent capture</li>
                <li className="flex items-center gap-2"><span className="text-[var(--color-accent)]">&mdash;</span> Server-side Meta CAPI signals</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-[var(--color-border-hairline)]">
              <a href="/pricing" className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]">
                <span>View rates</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </PulseCard>
        </ScrollReveal>

        {/* 02 */}
        <ScrollReveal stagger={2} className="h-full">
          <PulseCard className="p-5 sm:p-7 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-start justify-between mb-5">
                <span className="font-['Inter'] text-2xl font-extrabold italic text-[var(--color-accent)]">02</span>
                <div className="w-11 h-11 rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent-border-40)] flex items-center justify-center">
                  <BrainCircuit className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-['Inter'] text-xl font-extrabold text-[var(--color-text)] mb-2">
                Psychology &amp; Creative Matrix
              </h3>
              <p className="font-['Inter'] text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5">
                High-CTR ad angles and objection scripts that convert cold skeptics.
              </p>
              <ul className="space-y-2 mb-5 text-xs font-['Inter'] font-semibold text-[var(--color-text)]">
                <li className="flex items-center gap-2"><span className="text-[var(--color-accent)]">&mdash;</span> 3-second hook retention tuning</li>
                <li className="flex items-center gap-2"><span className="text-[var(--color-accent)]">&mdash;</span> Risk-reversal &amp; cognitive framing</li>
                <li className="flex items-center gap-2"><span className="text-[var(--color-accent)]">&mdash;</span> High-velocity UGC testing</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-[var(--color-border-hairline)]">
              <a href="/pricing" className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]">
                <span>View rates</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </PulseCard>
        </ScrollReveal>

        {/* 03 */}
        <ScrollReveal stagger={3} className="h-full">
          <PulseCard className="p-5 sm:p-7 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-start justify-between mb-5">
                <span className="font-['Inter'] text-2xl font-extrabold italic text-[var(--color-accent)]">03</span>
                <div className="w-11 h-11 rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent-border-40)] flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-['Inter'] text-xl font-extrabold text-[var(--color-text)] mb-2">
                CRO &amp; Frictionless Funnels
              </h3>
              <p className="font-['Inter'] text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5">
                Removing checkout drop-offs from ad click to post-purchase upsell.
              </p>
              <ul className="space-y-2 mb-5 text-xs font-['Inter'] font-semibold text-[var(--color-text)]">
                <li className="flex items-center gap-2"><span className="text-[var(--color-accent)]">&mdash;</span> Heatmap &amp; drop-off diagnostics</li>
                <li className="flex items-center gap-2"><span className="text-[var(--color-accent)]">&mdash;</span> Sub-second mobile landing speed</li>
                <li className="flex items-center gap-2"><span className="text-[var(--color-accent)]">&mdash;</span> 1-click upsells &amp; downsells</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-[var(--color-border-hairline)]">
              <a href="/pricing" className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]">
                <span>View rates</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </PulseCard>
        </ScrollReveal>
      </div>

      {/* Compact Rate Card Callout Banner */}
      <ScrollReveal stagger={4} className="mb-12 sm:mb-16">
        <PulseCard highlight className="p-5 sm:p-8 flex flex-col min-[960px]:flex-row items-center justify-between gap-4 sm:gap-5">
          <div className="text-center min-[960px]:text-left">
            <span className="font-mono text-[10px] font-bold text-[var(--color-accent)] uppercase tracking-widest flex items-center gap-1.5 justify-center min-[960px]:justify-start mb-1">
              <Sparkles className="w-3 h-3" /> Official Rate Card
            </span>
            <h4 className="font-['Inter'] text-lg sm:text-xl font-extrabold text-[var(--color-text)]">
              Transparent Retainers &amp; 10% Token Deposit Checkout
            </h4>
          </div>
          <a
            href="/pricing"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-between sm:justify-center gap-3 pl-6 pr-2 py-2 rounded-full font-['Inter'] text-sm font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] active:scale-95 transition-all shadow-[0_4px_16px_var(--color-accent-glow)] group"
          >
            <span>View Pricing &amp; Packages</span>
            <span className="w-8 h-8 rounded-full bg-[var(--color-bg)] text-[var(--color-accent)] flex items-center justify-center transition-transform group-hover:translate-x-0.5 shrink-0">
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </span>
          </a>
        </PulseCard>
      </ScrollReveal>

      {/* Horizontal "How It Works" 4-Stage Pipeline */}
      <div ref={lineSectionRef}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-10">
          <div>
            <span className="editorial-eyebrow mb-2">How It Works</span>
            <h3 className="font-['Inter'] editorial-heading text-2xl sm:text-3xl font-extrabold text-[var(--color-text)]">
              THE 4-STAGE <span className="editorial-em">AI SYSTEM</span>
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowDemo((v) => !v)}
            className="self-start sm:self-end inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-card-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] text-xs font-['Inter'] font-bold text-[var(--color-text)] transition-colors cursor-pointer"
          >
            <span>{showDemo ? "Hide Live Runtime Preview" : "Inspect Live AI Runtime"}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-[var(--color-accent)] transition-transform ${showDemo ? "rotate-180" : ""}`} />
          </button>
        </div>

        <div className="relative">
          <div className="hidden min-[960px]:block absolute top-6 left-12 right-12 h-[2px] bg-[var(--color-border)] z-0 overflow-hidden">
            <div
              className={`how-it-works-line h-full w-full bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent)] to-[var(--color-link)] ${
                isLineDrawn ? "is-drawn" : ""
              }`}
            />
          </div>

          <div className="grid grid-cols-1 min-[960px]:grid-cols-4 gap-3.5 sm:gap-4 relative z-10 border-l-2 border-[var(--color-accent-border-40)] pl-4 min-[960px]:border-l-0 min-[960px]:pl-0">
            {AI_TOUR_STEPS.map((step, idx) => (
              <div
                key={step.id}
                onClick={() => {
                  setActiveTourIndex(idx);
                  setShowDemo(true);
                }}
                className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                  showDemo && activeTourIndex === idx
                    ? "bg-[var(--color-card-surface)] border-[var(--color-accent)] shadow-[0_8px_24px_var(--color-accent-glow)]"
                    : "bg-[var(--color-card-surface)] border-[var(--color-border)] hover:border-[var(--color-accent-border-40)]"
                }`}
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-extrabold ${
                      showDemo && activeTourIndex === idx
                        ? "bg-[var(--color-accent)] text-[var(--color-bg)]"
                        : "bg-[var(--color-bg)] text-[var(--color-accent)] border border-[var(--color-border)]"
                    }`}
                  >
                    {step.stepNumber}
                  </div>
                  <h4 className="font-['Inter'] text-sm font-bold text-[var(--color-text)]">
                    {step.shortTitle}
                  </h4>
                </div>
                <p className="font-['Inter'] text-xs text-[var(--color-text-secondary)] leading-relaxed">
                  {step.shortDesc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Expandable Live Runtime Inspector (Hidden by default for clean first-glance scannability) */}
        {showDemo && (
          <div className="mt-6 p-5 sm:p-8 rounded-3xl bg-[var(--color-card-surface)] border border-[var(--color-border)] shadow-xl grid grid-cols-1 min-[960px]:grid-cols-12 gap-6 items-center">
            <div className="min-[960px]:col-span-5 space-y-3 text-left">
              <span className="font-mono text-[11px] font-bold text-[var(--color-accent)]">
                {activeStep.stats}
              </span>
              <h4 className="font-['Inter'] text-lg sm:text-xl font-extrabold text-[var(--color-text)]">
                {activeStep.title}
              </h4>
              <p className="font-['Inter'] text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {activeStep.description}
              </p>
              <a
                href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-['Inter'] text-xs font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] transition-all"
              >
                <span>Deploy This System</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="min-[960px]:col-span-7 rounded-2xl bg-[var(--color-bg-darkest)] p-4 sm:p-5 border border-[var(--color-border)] font-mono text-xs overflow-x-auto">
              {activeStep.codePreview.type === "whatsapp" && (
                <div className="space-y-2.5 font-sans">
                  {activeStep.codePreview.messages?.map((msg, mIdx) => (
                    <div
                      key={mIdx}
                      className={`p-2.5 rounded-xl text-xs break-words ${
                        msg.sender === "Lead"
                          ? "bg-[var(--color-bg)] text-[var(--color-text-secondary)]"
                          : msg.highlight
                          ? "bg-[var(--color-accent)] text-[var(--color-bg)] font-semibold"
                          : "bg-[var(--color-card-surface)] text-[var(--color-text)] border border-[var(--color-border)]"
                      }`}
                    >
                      <span className="text-[10px] opacity-70 font-mono mr-2">{msg.sender}:</span>
                      {msg.text}
                    </div>
                  ))}
                </div>
              )}

              {activeStep.codePreview.type === "terminal" && (
                <div className="space-y-2 text-[var(--color-text-secondary)] break-words">
                  {activeStep.codePreview.lines?.map((line, lIdx) => (
                    <div key={lIdx} className="flex items-start gap-2">
                      <span className="text-[var(--color-accent)] shrink-0">&gt;</span>
                      <span className="break-all sm:break-words">{line}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeStep.codePreview.type === "matrix" && (
                <div className="space-y-2 font-sans">
                  {activeStep.codePreview.variants?.map((v, vIdx) => (
                    <div key={vIdx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)]">
                      <span className="font-semibold text-[var(--color-text)]">{v.angle}</span>
                      <span className="text-[var(--color-accent)] font-mono font-bold">{v.hookRate} &bull; {v.status}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-3 pt-2.5 border-t border-[var(--color-border)] text-[11px] text-[var(--color-text-muted)] font-sans">
                {activeStep.codePreview.status}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
