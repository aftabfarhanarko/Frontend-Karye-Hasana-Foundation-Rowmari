"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface CountUpNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  locale?: string;
  className?: string;
}

export function CountUpNumber({
  value,
  prefix = "",
  suffix = "",
  durationMs = 1100,
  locale = "bn-BD",
  className,
}: CountUpNumberProps) {
  const target = Math.round(Number.isFinite(value) ? value : 0);
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLSpanElement | null>(null);

  const formatter = useMemo(() => new Intl.NumberFormat(locale), [locale]);

  useEffect(() => {
    const node = elementRef.current;
    if (!node || hasAnimated) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;

    const runAnimation = () => {
      if (prefersReduced || target === 0) {
        setDisplayValue(target);
        setHasAnimated(true);
        return;
      }

      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // easeOutQuart for smooth deceleration
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(target * eased);
        setDisplayValue(current);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayValue(target);
          setHasAnimated(true);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          runAnimation();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [durationMs, hasAnimated, target]);

  // Keep synced if value prop updates dynamically after initial animation
  const shown = hasAnimated ? target : displayValue;

  return (
    <span ref={elementRef} className={className}>
      {prefix}
      {formatter.format(shown)}
      {suffix}
    </span>
  );
}
