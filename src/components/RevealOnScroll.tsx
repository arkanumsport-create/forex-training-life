"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealOnScrollProps {
  children: React.ReactNode;
  delay?: number;
  variant?: "fade-up" | "scale" | "blur" | "module-open";
  className?: string;
}

export default function RevealOnScroll({
  children,
  delay = 0,
  variant = "fade-up",
  className = "",
}: RevealOnScrollProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initial =
    variant === "module-open"
      ? { opacity: 0, scale: 0.93, y: 34 }
      : variant === "scale"
      ? { opacity: 0, scale: 0.95, y: 18 }
      : variant === "blur"
      ? { opacity: 0, y: 18, filter: "blur(6px)" }
      : { opacity: 0, y: 24 };

  const target =
    variant === "module-open"
      ? { opacity: 1, scale: 1, y: 0 }
      : variant === "scale"
      ? { opacity: 1, scale: 1, y: 0 }
      : variant === "blur"
      ? { opacity: 1, y: 0, filter: "blur(0px)" }
      : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: variant === "module-open" ? 0.62 : 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
