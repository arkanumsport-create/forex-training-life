"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface AnimatedMetricValueProps {
  value: string;
  className?: string;
  durationMs?: number;
}

/**
 * Плавно прокручивает числовые значения в строке от 0 (или близкого числа для 4-значных годов)
 * до целевого значения при появлении элемента в области видимости.
 */
export function AnimatedMetricValue({
  value,
  className = "",
  durationMs = 950,
}: AnimatedMetricValueProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(prefersReduced ? 1 : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setProgress(1);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [inView, prefersReduced, durationMs]);

  const tokens = value.split(/(\d+)/g);

  return (
    <span ref={ref} className={className}>
      {tokens.map((token, idx) => {
        if (!/^\d+$/.test(token)) {
          return <React.Fragment key={idx}>{token}</React.Fragment>;
        }

        const target = parseInt(token, 10);
        if (prefersReduced || progress >= 1) {
          return <React.Fragment key={idx}>{token}</React.Fragment>;
        }

        // Для 4-значных годов (напр. 2008) стартуем ближе, чтобы перебор выглядел аккуратно
        const startVal = target >= 1000 ? Math.max(0, target - 12) : 0;
        const current = Math.round(startVal + (target - startVal) * progress);

        return <React.Fragment key={idx}>{current}</React.Fragment>;
      })}
    </span>
  );
}
