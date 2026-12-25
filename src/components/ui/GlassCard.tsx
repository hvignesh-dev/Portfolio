"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  /** Enable card cursor morph on hover */
  cursorCard?: boolean;
  onClick?: () => void;
}

/**
 * Glassmorphism card component.
 *
 * Uses phase-aware CSS variables for surface, border, and glow.
 * Features:
 * - Subtle backdrop blur
 * - Phase-colored border
 * - Elevation on hover
 * - Soft glow effect
 */
export function GlassCard({
  children,
  className,
  hover = true,
  cursorCard = false,
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "relative rounded-2xl overflow-hidden",
        "backdrop-blur-md",
        className,
      )}
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        boxShadow: "0 8px 32px var(--color-shadow)",
      }}
      whileHover={
        hover
          ? {
              y: -4,
              boxShadow: "0 16px 48px var(--color-shadow)",
              transition: { duration: 0.3, ease: "easeOut" },
            }
          : undefined
      }
      onClick={onClick}
      data-cursor-card={cursorCard || undefined}
    >
      {/* Subtle top highlight */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-border), transparent)",
        }}
      />
      {children}
    </motion.div>
  );
}
