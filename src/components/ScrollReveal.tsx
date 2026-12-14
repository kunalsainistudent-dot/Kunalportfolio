"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: 1 | 2 | 3 | 4 | 5 | 6;
  threshold?: number;
}

/**
 * ScrollReveal: Safe IntersectionObserver scroll reveal
 * - Never leaves elements stuck invisible: immediately reveals elements in/near viewport
 *   on mount or fast scroll, plus triggers before entering viewport (rootMargin: 120px)
 * - Animates only transform and opacity, respecting prefers-reduced-motion
 */
export default function ScrollReveal({
  children,
  className = "",
  stagger,
  threshold = 0.01,
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsRevealed(true);
      return;
    }

    const currentEl = elementRef.current;
    if (!currentEl) return;

    // Immediate viewport check so already-visible or fast-scrolled elements show at once
    const checkPosition = () => {
      const rect = currentEl.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120) {
        setIsRevealed(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 120) {
            setIsRevealed(true);
            observer.unobserve(currentEl);
          }
        });
      },
      {
        threshold,
        rootMargin: "120px 0px 120px 0px",
      }
    );

    observer.observe(currentEl);

    const onScrollFallback = () => {
      if (checkPosition()) {
        observer.unobserve(currentEl);
        window.removeEventListener("scroll", onScrollFallback);
      }
    };
    window.addEventListener("scroll", onScrollFallback, { passive: true });

    return () => {
      observer.unobserve(currentEl);
      window.removeEventListener("scroll", onScrollFallback);
    };
  }, [threshold]);

  const staggerClass = stagger ? `stagger-${stagger}` : "";

  return (
    <div
      ref={elementRef}
      className={`scroll-reveal ${isRevealed ? "is-revealed" : ""} ${staggerClass} ${className}`}
    >
      {children}
    </div>
  );
}
