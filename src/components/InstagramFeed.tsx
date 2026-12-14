"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Layers,
  Flame,
  ExternalLink,
  Bot,
  Megaphone,
  Code2,
  TrendingUp,
} from "lucide-react";
import PulseCard from "@/components/PulseCard";
import ScrollReveal from "@/components/ScrollReveal";

/**
 * Instagram Knowledge Hub — Concise 3-Card Default Grid
 * - Shows 3 crisp breakdowns on initial load for effortless scanning
 * - "Show all 6" button or category filters reveal every post cleanly
 * - Pure brand.css variables (0 hardcoded hex colors)
 */

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const INSTAGRAM_POSTS = [
  {
    id: "repos",
    category: "GITHUB • AI • 2026",
    headlineBlack: "5 GITHUB REPOS",
    headlineOrange: "FOR MORE POWERFUL AI.",
    subtitle: "Top open-source frameworks transforming agentic AI.",
    tag: "AI Architecture",
    icon: Code2,
    badge: "SWIPE →",
    link: "https://instagram.com/digitalkunalsaini",
  },
  {
    id: "same-ad",
    category: "META ADS • CREATIVE",
    headlineBlack: "STOP RUNNING",
    headlineOrange: "THE SAME AD.",
    subtitle: "One hook = one creative. Fixing ad fatigue at scale.",
    tag: "Creative Strategy",
    icon: TrendingUp,
    badge: "SWIPE →",
    link: "https://instagram.com/digitalkunalsaini",
  },
  {
    id: "agency-checks",
    category: "PAID ADS AUDIT",
    headlineBlack: "AGENCY CHECKS",
    headlineOrange: "ONCE A WEEK.",
    subtitle: "₹1,240 wasted silently when accounts aren't watched daily.",
    tag: "Paid Ads Audit",
    icon: Megaphone,
    badge: "AUDIT DATA →",
    link: "https://instagram.com/digitalkunalsaini",
  },
  {
    id: "claude-code",
    category: "AI TOOLS • TUTORIAL",
    headlineBlack: "RUN CLAUDE CODE",
    headlineOrange: "FOR FREE.",
    subtitle: "Step-by-step NVIDIA Free Key setup with zero friction.",
    tag: "AI Architecture",
    icon: Bot,
    badge: "WATCH REEL →",
    link: "https://instagram.com/digitalkunalsaini",
  },
  {
    id: "interests-meta",
    category: "META ADS • 2026",
    headlineBlack: "STOP PICKING",
    headlineOrange: "INTERESTS ON META.",
    subtitle: "Your creative is your targeting via retention signals.",
    tag: "Creative Strategy",
    icon: Layers,
    badge: "READ GUIDE →",
    link: "https://instagram.com/digitalkunalsaini",
  },
  {
    id: "n8n-workflows",
    category: "AUTOMATION",
    headlineBlack: "N8N MINDBLOWN",
    headlineOrange: "WORKFLOWS.",
    subtitle: "7 workflows for autonomous data sync and lead triage.",
    tag: "AI Architecture",
    icon: Flame,
    badge: "TUTORIAL →",
    link: "https://instagram.com/digitalkunalsaini",
  },
];

const CATEGORIES = ["Featured (3)", "All (6)", "AI Architecture", "Creative Strategy", "Paid Ads"];

export default function InstagramFeed() {
  const [selectedFilter, setSelectedFilter] = useState("Featured (3)");

  const filteredPosts =
    selectedFilter === "Featured (3)"
      ? INSTAGRAM_POSTS.slice(0, 3)
      : selectedFilter === "All (6)"
      ? INSTAGRAM_POSTS
      : INSTAGRAM_POSTS.filter((post) =>
          selectedFilter === "AI Architecture"
            ? post.tag.includes("AI")
            : selectedFilter === "Creative Strategy"
            ? post.tag.includes("Creative")
            : post.tag.includes("Paid")
        );

  return (
    <section
      id="instagram-content"
      className="relative w-full bg-[var(--color-bg-deep)] border-y border-[var(--color-border-hairline)] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative">
        <ScrollReveal className="editorial-section-header flex flex-col min-[960px]:flex-row min-[960px]:items-end justify-between gap-4">
          <div>
            <span className="editorial-eyebrow mb-2.5">@digitalkunalsaini</span>
            <h2 className="font-['Inter'] editorial-heading text-2xl sm:text-4xl lg:text-[44px] font-bold text-[var(--color-text)]">
              Weekly breakdowns.{" "}
              <span className="editorial-em">Field-tested.</span>
            </h2>
          </div>

          <a
            href="https://instagram.com/digitalkunalsaini"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 self-start min-[960px]:self-end inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-[var(--color-accent)] text-xs font-['Inter'] font-bold text-[var(--color-text)] transition-all"
          >
            <InstagramIcon className="w-3.5 h-3.5 text-[var(--color-accent)]" />
            <span>Follow @digitalkunalsaini</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-accent)]" />
          </a>
        </ScrollReveal>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-6 sm:mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-['Inter'] font-bold transition-all border cursor-pointer ${
                selectedFilter === cat
                  ? "bg-[var(--color-accent)] text-[var(--color-bg)] border-[var(--color-accent)]"
                  : "bg-[var(--color-bg)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-accent-border-40)] hover:text-[var(--color-text)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Concise Cards Grid */}
        <div className="grid grid-cols-1 min-[960px]:grid-cols-3 gap-4 sm:gap-6">
          {filteredPosts.map((post, idx) => {
            const Icon = post.icon;
            return (
              <ScrollReveal key={post.id} stagger={((idx % 3) + 1) as 1 | 2 | 3} className="h-full">
                <PulseCard className="p-5 sm:p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent-border-40)] flex items-center justify-center group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-bg)] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                        {post.category}
                      </span>
                    </div>

                    <div className="mb-2.5">
                      <div className="font-['Inter'] text-lg font-extrabold text-[var(--color-text)] leading-tight">
                        {post.headlineBlack}
                      </div>
                      <div className="font-['Inter'] text-lg font-extrabold italic text-[var(--color-accent)] leading-tight">
                        {post.headlineOrange}
                      </div>
                    </div>

                    <p className="font-['Inter'] text-xs text-[var(--color-text-secondary)] leading-relaxed mb-5">
                      {post.subtitle}
                    </p>
                  </div>

                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-['Inter'] font-bold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
                  >
                    <span>{post.badge}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </PulseCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
