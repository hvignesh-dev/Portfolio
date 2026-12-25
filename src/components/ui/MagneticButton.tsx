"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

/**
 * Premium button with magnetic cursor attraction.
 *
 * Features:
 * - Magnetic pull effect (button moves toward cursor)
 * - Phase-aware accent colors via CSS variables
 * - Smooth spring physics
 * - Glow effect on hover
 */
export function MagneticButton({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.25;
    const deltaY = (e.clientY - centerY) * 0.25;
    x.set(deltaX);
    y.set(deltaY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sizeClasses = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-base",
    lg: "px-9 py-4.5 text-lg",
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <motion.button
        className={cn(
          "relative rounded-xl font-semibold tracking-wide",
          "transition-colors duration-300",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          "disabled:opacity-50 disabled:pointer-events-none",
          sizeClasses[size],
          className,
        )}
        style={{
          background:
            variant === "primary"
              ? "var(--color-accent)"
              : variant === "secondary"
                ? "var(--color-surface)"
                : "transparent",
          color:
            variant === "primary"
              ? "rgb(10, 10, 20)"
              : "var(--color-text-primary)",
          border:
            variant === "ghost"
              ? "1.5px solid var(--color-border)"
              : variant === "secondary"
                ? "1px solid var(--color-border)"
                : "none",
          boxShadow:
            variant === "primary"
              ? "0 0 20px var(--color-glow-alpha), 0 4px 12px var(--color-shadow)"
              : "0 4px 12px var(--color-shadow)",
        }}
        whileHover={{
          scale: 1.03,
          transition: { duration: 0.2 },
        }}
        whileTap={{ scale: 0.97 }}
        data-cursor-magnetic
        type={props.type}
        disabled={props.disabled}
        onClick={props.onClick}
      >
        {children}
      </motion.button>
    </motion.div>
  );
}
