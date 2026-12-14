"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealOnScrollProps {
  children: React.ReactNode;
  delay?: number;
  variant?: "fade-up" | "scale" | "blur";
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
    variant === "scale"
      ? { opacity: 0, scale: 0.96, y: 16 }
      : variant === "blur"
      ? { opacity: 0, y: 18, filter: "blur(6px)" }
      : { opacity: 0, y: 24 };

  const target =
    variant === "scale"
      ? { opacity: 1, scale: 1, y: 0 }
      : variant === "blur"
      ? { opacity: 1, y: 0, filter: "blur(0px)" }
      : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
