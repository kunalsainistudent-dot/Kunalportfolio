"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Lock,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Copy,
  Check,
  Mail,
} from "lucide-react";
import PulseCard from "@/components/PulseCard";
import ScrollReveal from "@/components/ScrollReveal";

/**
 * Contact & Diagnostic Audit Flow
 * - Inspired by Kalam's /contact-us/ 2-column brief + "What Happens Next" 3-step dark guide card
 *   and centered final conversion metadata
 * - Retains exact 2-step audit form fields, labels, Web3Forms integration, and Google Calendar link
 * - Pure brand.css variables (0 hardcoded hex colors)
 */

const VERTICAL_OPTIONS = [
  "eCommerce / D2C",
  "B2B SaaS / Tech",
  "Luxury Real Estate",
  "High-Ticket Services",
];

const BUDGET_OPTIONS = [
  "Under $5,000 / mo",
  "$5,000 - $20,000 / mo",
  "$20,000 - $50,000 / mo",
  "$50,000+ / mo",
];

const BOTTLENECK_OPTIONS = [
  "High CPA & Ad Creative Fatigue",
  "Attribution & CAPI Signal Loss",
  "Slow Lead Triage & Qualification",
  "Lander Drop-off & Checkout Friction",
];

const NEXT_STEPS = [
  {
    num: "01",
    title: "Account & Funnel Triage",
    desc: "Kunal reviews your diagnostic telemetry personally — no junior account managers.",
  },
  {
    num: "02",
    title: "Questions or Strategy Slot",
    desc: "Direct reply within 24 hours with clarifying questions or a priority calendar slot.",
  },
  {
    num: "03",
    title: "Actionable Growth Plan",
    desc: "Clear acquisition & AI automation roadmap tailored to your exact unit economics.",
  },
];

export default function ContactForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [result, setResult] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Step 1 State
  const [vertical, setVertical] = useState("eCommerce / D2C");
  const [budget, setBudget] = useState("$5,000 - $20,000 / mo");
  const [bottleneck, setBottleneck] = useState("High CPA & Ad Creative Fatigue");

  // Step 2 State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("contact@digitalkunalsaini.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setResult("");

    const formData = new FormData();
    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
      "9877d527-dab2-42dc-9488-76ebb9a38df4";
    formData.append("access_key", accessKey);
    formData.append("subject", `New 2-Step Growth Audit: ${name} (${vertical})`);
    formData.append("from_name", "Kunal Portfolio Diagnostic Form");
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("website", website || "N/A");
    formData.append("business_vertical", vertical);
    formData.append("monthly_ad_budget", budget);
    formData.append("primary_bottleneck", bottleneck);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setResult("Diagnostic submitted! Kunal will review your account telemetry and reach out within 24 hours.");
      } else {
        setStatus("error");
        setResult(data.message || "Failed to submit. Please try again or book directly via Google Calendar.");
      }
    } catch {
      setStatus("error");
      setResult("Network connection error. Please try again or book directly via Google Calendar.");
    }
  };

  return (
    <section
      id="audit-form"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-24"
    >
      {/* Background ambient light at 18% opacity */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-[var(--color-accent)] opacity-[0.12] blur-[150px] rounded-full -z-10" />

      {/* Centered Double-Barred Editorial Header (Kalam Final CTA Pattern) */}
      <ScrollReveal className="max-w-3xl mx-auto flex flex-col items-center text-center mb-8 sm:mb-12">
        <span className="editorial-eyebrow-centered mb-3 sm:mb-4">
          Accelerate Growth &bull; Diagnostic Audit
        </span>
        <h2 className="font-['Inter'] editorial-heading text-3xl sm:text-5xl font-extrabold text-[var(--color-text)]">
          LET&apos;S SCALE YOUR ACQUISITION. <br />
          <span className="editorial-em">CLAIM YOUR AUDIT.</span>
        </h2>
        <p className="font-['Inter'] text-sm sm:text-lg font-medium text-[var(--color-text-secondary)] mt-3 sm:mt-4 leading-relaxed">
          Complete the 2-step diagnostic below for your forensic performance audit, or{" "}
          <a
            href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-link)] hover:underline font-bold inline-flex items-center gap-1"
          >
            book your call directly on Google Calendar &rarr;
          </a>
        </p>
      </ScrollReveal>

      {/* Kalam-Inspired 2-Column Layout: Left 2-Step Diagnostic Brief + Right "What Happens Next" Sidebar */}
      <div className="grid grid-cols-1 min-[960px]:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Column: 2-Step Diagnostic Form */}
        <ScrollReveal stagger={1} className="min-[960px]:col-span-7">
          <PulseCard className="p-5 sm:p-10">
            {/* Stepper Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs font-['Inter'] font-bold text-[var(--color-text-secondary)] uppercase mb-2">
                <span className={step === 1 ? "text-[var(--color-accent)]" : "text-[var(--color-text)]"}>
                  Step 1: Growth Profile
                </span>
                <span className={step === 2 ? "text-[var(--color-accent)]" : "text-[var(--color-text-secondary)]"}>
                  Step 2: Contact &amp; Schedule
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--color-bg)] overflow-hidden border border-[var(--color-border)]">
                <div
                  className="h-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-hover)] transition-all duration-300 rounded-full"
                  style={{ width: step === 1 ? "50%" : "100%" }}
                />
              </div>
            </div>

            {status === "success" ? (
              <div className="p-8 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-accent-border-40)] text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-accent)] text-[var(--color-bg)] mx-auto flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
                </div>
                <h3 className="font-['Inter'] text-2xl font-bold text-[var(--color-text)]">
                  Diagnostic Received!
                </h3>
                <p className="font-['Inter'] text-sm text-[var(--color-text-secondary)] max-w-md mx-auto">
                  {result}
                </p>
                <div className="pt-4">
                  <a
                    href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-['Inter'] text-xs font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] transition-all shadow-[0_4px_16px_var(--color-accent-glow)]"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Lock In Calendar Slot Now</span>
                  </a>
                </div>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                {step === 1 ? (
                  /* STEP 1: Diagnostic Profile */
                  <motion.form
                    key="step-1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    onSubmit={handleNextStep}
                    className="space-y-6 text-left"
                  >
                    {/* Business Vertical */}
                    <div className="space-y-2">
                      <label className="font-['Inter'] text-xs font-bold text-[var(--color-text)] uppercase tracking-wider block">
                        1. Primary Business Vertical
                      </label>
                      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2">
                        {VERTICAL_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setVertical(opt)}
                            className={`p-3 rounded-xl text-xs font-['Inter'] font-semibold text-left transition-all border ${
                              vertical === opt
                                ? "bg-[var(--color-accent-subtle)] border-[var(--color-accent)] text-[var(--color-text)] font-bold shadow-2xs"
                                : "bg-[var(--color-bg)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-border-40)]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Monthly Ad Budget */}
                    <div className="space-y-2">
                      <label className="font-['Inter'] text-xs font-bold text-[var(--color-text)] uppercase tracking-wider block">
                        2. Current Monthly Ad Budget
                      </label>
                      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2">
                        {BUDGET_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setBudget(opt)}
                            className={`p-3 rounded-xl text-xs font-['Inter'] font-semibold text-left transition-all border ${
                              budget === opt
                                ? "bg-[var(--color-accent-subtle)] border-[var(--color-accent)] text-[var(--color-text)] font-bold shadow-2xs"
                                : "bg-[var(--color-bg)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-border-40)]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Primary Growth Bottleneck */}
                    <div className="space-y-2">
                      <label className="font-['Inter'] text-xs font-bold text-[var(--color-text)] uppercase tracking-wider block">
                        3. Primary Growth Bottleneck
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {BOTTLENECK_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setBottleneck(opt)}
                            className={`p-3 rounded-xl text-xs font-['Inter'] font-semibold text-left transition-all border ${
                              bottleneck === opt
                                ? "bg-[var(--color-accent-subtle)] border-[var(--color-accent)] text-[var(--color-text)] font-bold shadow-2xs"
                                : "bg-[var(--color-bg)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-border-40)]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl font-['Inter'] text-sm font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] transition-all flex items-center justify-center gap-2 shadow-[0_4px_16px_var(--color-accent-glow)] cursor-pointer"
                    >
                      <span>Proceed to Step 2: Contact Details</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </motion.form>
                ) : (
                  /* STEP 2: Founder Details & Submit */
                  <motion.form
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    onSubmit={handleSubmit}
                    className="space-y-5 text-left"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="font-['Inter'] text-xs font-bold text-[var(--color-text)] uppercase tracking-wider block">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Kunal Saini"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-base sm:text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-hidden focus:border-[var(--color-accent)] transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-['Inter'] text-xs font-bold text-[var(--color-text)] uppercase tracking-wider block">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-base sm:text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-hidden focus:border-[var(--color-accent)] transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="font-['Inter'] text-xs font-bold text-[var(--color-text)] uppercase tracking-wider block">
                          WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-base sm:text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-hidden focus:border-[var(--color-accent)] transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-['Inter'] text-xs font-bold text-[var(--color-text)] uppercase tracking-wider block">
                          Website / Ad Account URL
                        </label>
                        <input
                          type="text"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          placeholder="https://yourbrand.com"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-base sm:text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-hidden focus:border-[var(--color-accent)] transition-all"
                        />
                      </div>
                    </div>

                    {status === "error" && (
                      <div className="p-3.5 rounded-xl bg-[var(--color-bg)] border border-red-500/30 text-red-400 text-xs font-medium flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{result}</span>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="py-3.5 px-5 rounded-xl font-['Inter'] text-xs font-bold text-[var(--color-text-secondary)] bg-[var(--color-bg)] border border-[var(--color-border)] hover:text-[var(--color-text)] flex items-center justify-center gap-1.5 transition-all"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Step 1</span>
                      </button>

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="flex-1 py-3.5 px-6 rounded-xl font-['Inter'] text-sm font-bold text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-[0_4px_16px_var(--color-accent-glow)] cursor-pointer"
                      >
                        {status === "loading" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-[var(--color-bg)]" />
                            <span>Transmitting Telemetry...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Diagnostic &amp; Claim Audit</span>
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            )}

            {/* Privacy & Fast Lane Alternative */}
            <div className="mt-6 pt-5 border-t border-[var(--color-border-hairline)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-text-secondary)]">
              <div className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                <span>Strict NDA Confidentiality &bull; Zero Spam</span>
              </div>
              <a
                href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-link)] hover:underline font-bold inline-flex items-center gap-1"
              >
                <span>Instant Google Calendar Booking &rarr;</span>
              </a>
            </div>
          </PulseCard>
        </ScrollReveal>

        {/* Right Column: Kalam-Inspired "What Happens Next" 3-Step Dark Guide Sidebar */}
        <ScrollReveal stagger={2} className="min-[960px]:col-span-5">
          <div className="p-5 sm:p-9 rounded-3xl bg-[var(--color-bg-darkest)] border border-[var(--color-border)] shadow-xl space-y-6">
            <div className="flex items-center gap-3.5">
              <img
                src="/hero-avatar.jpg"
                alt="Kunal M Saini"
                className="w-12 h-12 rounded-full object-cover object-top ring-2 ring-[var(--color-accent)] bg-[var(--color-bg-darkest)] shrink-0"
              />
              <div>
                <span className="editorial-eyebrow mb-1">
                  Direct Founder Review
                </span>
                <h3 className="font-['Inter'] text-2xl font-extrabold text-[var(--color-text)] leading-tight">
                  What happens <span className="editorial-em">next?</span>
                </h3>
              </div>
            </div>

            <div className="space-y-5 divide-y divide-[var(--color-border-hairline)]">
              {NEXT_STEPS.map((item, idx) => (
                <div key={item.num} className={idx > 0 ? "pt-5" : ""}>
                  <div className="flex items-start gap-3.5">
                    <span className="font-['Inter'] text-base font-extrabold italic text-[var(--color-accent)] shrink-0 mt-0.5">
                      {item.num}
                    </span>
                    <div>
                      <h4 className="font-['Inter'] text-sm font-bold text-[var(--color-text)] mb-1">
                        {item.title}
                      </h4>
                      <p className="font-['Inter'] text-xs text-[var(--color-text-secondary)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Channels & Copy Email Utility (Inspired by Kalam contact options) */}
            <div className="pt-5 border-t border-[var(--color-border-hairline)] space-y-3">
              <a
                href="https://calendar.app.google/gAb9osZfSYNnnoLa8"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[var(--color-card-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent-border-40)] flex items-center justify-between text-xs font-['Inter'] font-bold text-[var(--color-text)] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[var(--color-accent)]" />
                  <span>Book Strategy Call (Google Calendar)</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--color-accent)]" />
              </a>

              <div className="p-3 rounded-xl bg-[var(--color-card-surface)] border border-[var(--color-border)] flex items-center justify-between gap-2">
                <a
                  href="mailto:contact@digitalkunalsaini.com"
                  className="flex items-center gap-2 text-xs font-mono text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] truncate"
                >
                  <Mail className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                  <span className="truncate">contact@digitalkunalsaini.com</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 px-2.5 py-1 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-[var(--color-accent)] text-[10px] font-mono font-bold text-[var(--color-text)] flex items-center gap-1 transition-colors"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-[var(--color-accent)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 3-Column Micro-Trust Strip (Kalam Final CTA Bottom Bar) */}
            <div className="pt-4 border-t border-[var(--color-border-hairline)] grid grid-cols-2 gap-3 text-[11px] font-mono">
              <div>
                <span className="text-[var(--color-text-muted)] block text-[10px] uppercase">Response Time</span>
                <span className="text-[var(--color-text)] font-bold">Within 24 Hours</span>
              </div>
              <div>
                <span className="text-[var(--color-text-muted)] block text-[10px] uppercase">Availability</span>
                <span className="text-[var(--color-accent)] font-bold">Global Mandates</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
