"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RazorpayModal from "@/components/RazorpayModal";
import PulseCard from "@/components/PulseCard";
import ScrollReveal from "@/components/ScrollReveal";
import {
  PRICING_SERVICES,
  THREE_PHASE_MODEL,
  AD_SPEND_FRAMEWORK,
  COMMERCIAL_TERMS,
  ServiceItem,
} from "@/data/pricingData";
import {
  CircleCheckBig,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  HelpCircle,
  FileText,
  Clock,
  ChevronDown,
} from "lucide-react";

/**
 * Organized & Scannable Rate Card Page
 * - Grouped cleanly into symmetrical sections:
 *   01 · Monthly Retainers (3 tiers, middle highlighted)
 *   02 · AI Growth Systems & Consultation (3 items, middle highlighted)
 *   03 · Funnel & Ads Audits (2x2 grid, Funnel X-Ray highlighted)
 * - Compact 3-deliverable initial view with "+ Show all deliverables" toggle
 *   so cards stay uniform in height with zero internal empty gaps
 * - Collapsible Terms & FAQ accordions to minimize visual clutter
 * - Pure brand.css variables (0 hardcoded hex colors)
 */

const CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "retainers", label: "Monthly Retainers" },
  { id: "ai-systems", label: "AI Systems" },
  { id: "audits", label: "Funnel & Ads Audits" },
  { id: "consultation", label: "1-on-1 Consultation" },
];

const FAQS = [
  {
    q: "How does the 10% booking deposit work?",
    a: "When you select any service, you have the option to pay a 10% token deposit upfront. This secures your priority spot on Kunal's calendar, initiates preliminary account and tracking analysis, and locks in the agreed scope. The remaining 90% balance is invoiced as per the signed project milestone agreement.",
  },
  {
    q: "Which payment methods are supported via Razorpay?",
    a: "Through Razorpay, you can pay via UPI (Google Pay, PhonePe, Paytm, BHIM), Indian & International Debit/Credit Cards (Visa, MasterCard, RuPay, Amex), NetBanking across 50+ banks, and popular digital wallets.",
  },
  {
    q: "Are advertising media budgets included in these fees?",
    a: "No. Advertising spend is paid directly by your business to the advertising platforms (Meta, Google, YouTube). Management and audit fees cover strategic architecture, media buying execution, creative engineering, tracking, and daily algorithmic optimization.",
  },
  {
    q: "What happens immediately after I complete my booking?",
    a: "You will receive an instant digital receipt and reference ID. Within minutes, you'll be prompted to connect directly on WhatsApp with Kunal to schedule your kickoff call and share secure ad account delegate access.",
  },
];

function ServicePricingCard({
  service,
  paymentPreference,
  onBook,
  index,
}: {
  service: ServiceItem;
  paymentPreference: "deposit" | "full";
  onBook: (service: ServiceItem) => void;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const depositAmount = Math.round(service.basePrice * 0.1);
  const isFeatured = Boolean(
    service.highlight ||
      service.badge ||
      service.id.includes("growth") ||
      service.id.includes("xray")
  );

  const hasExtra = service.deliverables.length > 3;
  const visibleDeliverables = expanded
    ? service.deliverables
    : service.deliverables.slice(0, 3);

  return (
    <ScrollReveal
      stagger={((index % 3) + 1) as 1 | 2 | 3}
      className="h-full"
    >
      <PulseCard
        highlight={isFeatured}
        className="p-5 sm:p-6 flex flex-col justify-between gap-4 h-full"
      >
        <div>
          {/* Top Tag & Featured Badge Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[10px] font-bold text-[var(--color-text-secondary)] uppercase tracking-wider bg-[var(--color-bg)] px-2.5 py-1 rounded-full border border-[var(--color-border)]">
              {service.typicalEngagement || "Standard Engagement"}
            </span>
            {isFeatured && (
              <span className="bg-[var(--color-accent)] text-[var(--color-bg)] text-[10px] font-['Inter'] font-extrabold uppercase tracking-wider py-1 px-2.5 rounded-full">
                {service.badge || "Most Popular"}
              </span>
            )}
          </div>

          <h3 className="font-['Inter'] text-lg font-extrabold text-[var(--color-text)] mb-1.5 leading-snug">
            {service.title}
          </h3>

          {/* Price Block */}
          <div className="mb-3.5 pb-3.5 border-b border-[var(--color-border-hairline)]">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-['Inter'] text-2xl sm:text-3xl font-extrabold text-[var(--color-text)]">
                {paymentPreference === "deposit"
                  ? `₹${depositAmount.toLocaleString("en-IN")}`
                  : service.priceDisplay}
              </span>
              <span className="font-['Inter'] text-[11px] font-bold text-[var(--color-accent)]">
                {paymentPreference === "deposit"
                  ? `(10% deposit • Full: ${service.priceDisplay})`
                  : service.billingPeriod && service.billingPeriod !== "one-time"
                  ? service.billingPeriod
                  : "(Full Price)"}
              </span>
            </div>
            <p className="font-['Inter'] text-xs text-[var(--color-text-secondary)] mt-2 leading-relaxed line-clamp-2">
              {service.description}
            </p>
          </div>

          {/* Concise Deliverables (3 by default, expandable for full list) */}
          <div>
            <ul className="flex flex-col gap-2 font-['Inter'] text-xs text-[var(--color-text-secondary)]">
              {visibleDeliverables.map((del, dIdx) => (
                <li key={dIdx} className="flex items-start gap-2">
                  <CircleCheckBig className="w-3.5 h-3.5 mt-0.5 text-[var(--color-accent)] shrink-0" />
                  <span className="leading-snug">{del}</span>
                </li>
              ))}
            </ul>

            {hasExtra && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-2.5 text-[11px] font-mono font-bold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] inline-flex items-center gap-1 cursor-pointer"
              >
                <span>
                  {expanded
                    ? "Show less"
                    : `+ ${service.deliverables.length - 3} more deliverables`}
                </span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform ${
                    expanded ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="pt-3 border-t border-[var(--color-border-hairline)]">
          <button
            onClick={() => onBook(service)}
            className="w-full py-3 px-4 rounded-xl font-['Inter'] text-xs sm:text-sm font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] active:scale-[0.98] transition-all shadow-[0_4px_16px_var(--color-accent-glow)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {paymentPreference === "deposit"
                ? `Book 10% Deposit (₹${depositAmount.toLocaleString("en-IN")})`
                : `Book Now (${service.priceDisplay})`}
            </span>
            <ArrowRight className="w-4 h-4 stroke-[2.5] shrink-0" />
          </button>
        </div>
      </PulseCard>
    </ScrollReveal>
  );
}

export default function PricingPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [paymentPreference, setPaymentPreference] = useState<"deposit" | "full">("deposit");
  const [showTerms, setShowTerms] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleOpenBooking = (service: ServiceItem) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const retainerServices = PRICING_SERVICES.filter((s) => s.category === "retainers");
  const aiAndConsultServices = PRICING_SERVICES.filter(
    (s) => s.category === "consultation" || s.category === "ai-systems"
  );
  const auditServices = PRICING_SERVICES.filter((s) => s.category === "audits");
  const aiOnlyServices = PRICING_SERVICES.filter((s) => s.category === "ai-systems");
  const consultationServices = PRICING_SERVICES.filter(
    (s) => s.category === "consultation"
  );

  return (
    <div className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] flex flex-col overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[var(--color-accent)] opacity-[0.18] blur-[150px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 rounded-full bg-[var(--color-accent)] opacity-[0.10] blur-[140px]" />
      </div>

      <Navbar />

      <main className="relative z-10 w-full flex-1 pt-8 sm:pt-14 pb-16 sm:pb-24">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center mb-8 sm:mb-10">
          <ScrollReveal>
            <span className="editorial-eyebrow-centered mb-3">
              Official Rate Card
            </span>
          </ScrollReveal>

          <ScrollReveal stagger={1}>
            <h1 className="font-['Inter'] editorial-heading text-[32px] min-[390px]:text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[var(--color-text)] max-w-4xl mx-auto mb-3 sm:mb-4">
              EMPIRICAL ACQUISITION.{" "}
              <span className="editorial-em block sm:inline">ZERO FLUFF PRICING.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal stagger={2}>
            <p className="font-['Inter'] text-sm sm:text-base font-medium text-[var(--color-text-secondary)] max-w-xl mx-auto mb-6">
              Reserve any audit, AI system, or monthly retainer with a 10% deposit or full checkout via Razorpay.
            </p>
          </ScrollReveal>

          {/* Compact Trust Pill */}
          <ScrollReveal stagger={3}>
            <div className="inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-2.5 px-5 rounded-2xl sm:rounded-full bg-[var(--color-card-surface)] border border-[var(--color-border)] text-xs font-['Inter'] text-[var(--color-text)] font-bold">
              <span className="flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                Razorpay Verified
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                10% Token Deposit
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                Direct Founder Execution
              </span>
            </div>
          </ScrollReveal>
        </section>

        {/* CONTROLS: DEPOSIT TOGGLE + CATEGORY PILLS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-10 sm:mb-12 space-y-5">
          <div className="max-w-sm mx-auto p-1 rounded-full bg-[var(--color-card-surface)] border border-[var(--color-border)] flex items-center text-xs font-['Inter'] font-bold">
            <button
              onClick={() => setPaymentPreference("deposit")}
              className={`flex-1 py-2 px-3 rounded-full transition-all cursor-pointer ${
                paymentPreference === "deposit"
                  ? "bg-[var(--color-accent)] text-[var(--color-bg)] shadow-[0_4px_16px_var(--color-accent-glow)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
              }`}
            >
              10% Token Deposit
            </button>
            <button
              onClick={() => setPaymentPreference("full")}
              className={`flex-1 py-2 px-3 rounded-full transition-all cursor-pointer ${
                paymentPreference === "full"
                  ? "bg-[var(--color-accent)] text-[var(--color-bg)] shadow-[0_4px_16px_var(--color-accent-glow)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
              }`}
            >
              100% Full Upfront
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full font-['Inter'] text-xs font-bold transition-all border cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[var(--color-accent)] text-[var(--color-bg)] border-[var(--color-accent)]"
                    : "bg-[var(--color-card-surface)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-accent-border-40)] hover:text-[var(--color-text)]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* ORGANIZED COMPACT SERVICE SECTIONS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-12 sm:space-y-16 mb-16">
          {/* 01: MONTHLY RETAINERS */}
          {(selectedCategory === "all" || selectedCategory === "retainers") && (
            <div>
              <div className="editorial-section-header flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span className="editorial-eyebrow mb-1.5">01 &bull; Ongoing Growth</span>
                  <h2 className="font-['Inter'] editorial-heading text-2xl sm:text-3xl font-extrabold text-[var(--color-text)]">
                    Monthly <span className="editorial-em">Performance Retainers</span>
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 min-[960px]:grid-cols-3 gap-5 items-stretch">
                {retainerServices.map((service, idx) => (
                  <ServicePricingCard
                    key={service.id}
                    service={service}
                    paymentPreference={paymentPreference}
                    onBook={handleOpenBooking}
                    index={idx}
                  />
                ))}
              </div>
            </div>
          )}

          {/* 02: AI SYSTEMS & CONSULTATION */}
          {(selectedCategory === "all" ||
            selectedCategory === "ai-systems" ||
            selectedCategory === "consultation") && (
            <div>
              <div className="editorial-section-header flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span className="editorial-eyebrow mb-1.5">
                    {selectedCategory === "consultation"
                      ? "Private Session"
                      : selectedCategory === "ai-systems"
                      ? "Custom Builds"
                      : "02 • Automation & Strategy"}
                  </span>
                  <h2 className="font-['Inter'] editorial-heading text-2xl sm:text-3xl font-extrabold text-[var(--color-text)]">
                    {selectedCategory === "consultation" ? (
                      <>1-on-1 <span className="editorial-em">Consultation</span></>
                    ) : selectedCategory === "ai-systems" ? (
                      <>AI-Integrated <span className="editorial-em">Growth Systems</span></>
                    ) : (
                      <>AI Systems &amp; <span className="editorial-em">Consultation</span></>
                    )}
                  </h2>
                </div>
              </div>

              {selectedCategory === "consultation" ? (
                <div className="max-w-md mx-auto">
                  {consultationServices.map((service, idx) => (
                    <ServicePricingCard
                      key={service.id}
                      service={service}
                      paymentPreference={paymentPreference}
                      onBook={handleOpenBooking}
                      index={idx}
                    />
                  ))}
                </div>
              ) : selectedCategory === "ai-systems" ? (
                <div className="grid grid-cols-1 min-[960px]:grid-cols-2 gap-5 max-w-4xl mx-auto items-stretch">
                  {aiOnlyServices.map((service, idx) => (
                    <ServicePricingCard
                      key={service.id}
                      service={service}
                      paymentPreference={paymentPreference}
                      onBook={handleOpenBooking}
                      index={idx}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 min-[960px]:grid-cols-3 gap-5 items-stretch">
                  {aiAndConsultServices.map((service, idx) => (
                    <ServicePricingCard
                      key={service.id}
                      service={service}
                      paymentPreference={paymentPreference}
                      onBook={handleOpenBooking}
                      index={idx}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 03: FUNNEL & ADS AUDITS */}
          {(selectedCategory === "all" || selectedCategory === "audits") && (
            <div>
              <div className="editorial-section-header flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span className="editorial-eyebrow mb-1.5">
                    {selectedCategory === "audits" ? "Diagnostic Reviews" : "03 • Diagnostics & Setup"}
                  </span>
                  <h2 className="font-['Inter'] editorial-heading text-2xl sm:text-3xl font-extrabold text-[var(--color-text)]">
                    Funnel &amp; Ads <span className="editorial-em">Audits &amp; Setup</span>
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 min-[960px]:grid-cols-2 gap-5 items-stretch">
                {auditServices.map((service, idx) => (
                  <ServicePricingCard
                    key={service.id}
                    service={service}
                    paymentPreference={paymentPreference}
                    onBook={handleOpenBooking}
                    index={idx}
                  />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* COMPACT 3-PHASE ENGAGEMENT MODEL */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-14">
          <ScrollReveal>
            <div className="p-5 sm:p-8 rounded-3xl bg-[var(--color-card-surface)] border border-[var(--color-border)]">
              <div className="mb-6">
                <span className="editorial-eyebrow mb-2">Strategic Roadmap</span>
                <h2 className="font-['Inter'] editorial-heading text-2xl sm:text-3xl font-extrabold text-[var(--color-text)]">
                  3-Phase <span className="editorial-em">Engagement Model</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 min-[960px]:grid-cols-3 gap-4">
                {THREE_PHASE_MODEL.map((phase) => (
                  <div
                    key={phase.phase}
                    className="p-4 sm:p-5 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)]"
                  >
                    <span className="font-mono text-[10px] font-bold text-[var(--color-accent)] uppercase tracking-wider block mb-1">
                      {phase.phase}
                    </span>
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h3 className="font-['Inter'] text-base font-bold text-[var(--color-text)]">
                        {phase.title}
                      </h3>
                      <span className="font-['Inter'] text-xs font-extrabold text-[var(--color-accent)]">
                        {phase.fee}
                      </span>
                    </div>
                    <p className="font-['Inter'] text-xs text-[var(--color-text-secondary)] leading-relaxed">
                      {phase.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* COMPACT AD-SPEND GUIDELINES + COLLAPSIBLE TERMS */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 mb-14 space-y-6">
          <ScrollReveal>
            <div className="rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card-surface)]">
              <div className="px-5 py-4 border-b border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="font-['Inter'] text-base font-bold text-[var(--color-text)]">
                  Suggested Ad-Spend Framework
                </h3>
                <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                  Retainer vs Hybrid Guidelines
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-['Inter'] text-xs sm:text-sm min-w-[500px]">
                  <thead>
                    <tr className="bg-[var(--color-bg)] border-b border-[var(--color-border)] text-[var(--color-text)] uppercase tracking-wider text-[11px] font-bold">
                      <th className="py-3 px-5">Monthly Ad Spend</th>
                      <th className="py-3 px-5">Management Model</th>
                      <th className="py-3 px-5">Strategic Focus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)] text-[var(--color-text-secondary)]">
                    {AD_SPEND_FRAMEWORK.map((row) => (
                      <tr key={row.spendTier}>
                        <td className="py-3 px-5 font-bold text-[var(--color-text)]">
                          {row.spendTier}
                        </td>
                        <td className="py-3 px-5 text-[var(--color-accent)] font-bold">
                          {row.model}
                        </td>
                        <td className="py-3 px-5">{row.suitability}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>

          {/* Collapsible Terms Accordion */}
          <div className="rounded-2xl bg-[var(--color-card-surface)] border border-[var(--color-border)] overflow-hidden">
            <button
              type="button"
              onClick={() => setShowTerms((v) => !v)}
              className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-[var(--color-bg)]/50 transition-colors"
            >
              <span className="flex items-center gap-2 font-['Inter'] text-sm font-bold text-[var(--color-text)]">
                <FileText className="w-4 h-4 text-[var(--color-accent)]" />
                <span>Terms &amp; Commercial Notes ({COMMERCIAL_TERMS.length})</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[var(--color-accent)] transition-transform ${
                  showTerms ? "rotate-180" : ""
                }`}
              />
            </button>
            {showTerms && (
              <div className="px-5 pb-5 pt-2 border-t border-[var(--color-border-hairline)]">
                <ul className="flex flex-col gap-2 font-['Inter'] text-xs text-[var(--color-text-secondary)] leading-relaxed">
                  {COMMERCIAL_TERMS.map((term, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2">
                      <span className="text-[var(--color-accent)] font-bold">&bull;</span>
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* COMPACT FAQ ACCORDION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 mb-8">
          <div className="text-center mb-6">
            <span className="editorial-eyebrow-centered mb-2">Common Inquiries</span>
            <h2 className="font-['Inter'] editorial-heading text-2xl sm:text-3xl font-extrabold text-[var(--color-text)]">
              Frequently Asked <span className="editorial-em">Questions</span>
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {FAQS.map((faq, fIdx) => {
              const isOpen = openFaq === fIdx;
              return (
                <div
                  key={fIdx}
                  className="rounded-2xl bg-[var(--color-card-surface)] border border-[var(--color-border)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : fIdx)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 font-['Inter'] text-sm font-bold text-[var(--color-text)]">
                      <HelpCircle className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                      <span>{faq.q}</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--color-accent)] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 border-t border-[var(--color-border-hairline)] font-['Inter'] text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <RazorpayModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        service={selectedService}
      />

      <Footer />
    </div>
  );
}
