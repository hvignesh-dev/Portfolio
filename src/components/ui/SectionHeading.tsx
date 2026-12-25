"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

/**
 * Consistent section heading with animated reveal.
 * Typography adapts to phase colors via CSS variables.
 */
export function SectionHeading({
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-16 ${align === "center" ? "text-center" : "text-left"}`}
    >
      <motion.h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
        style={{ color: "var(--color-text-primary)" }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true, margin: "-50px" }}
      >
        {title}
        <span
          className="inline-block w-2 h-2 rounded-full ml-2 align-super"
          style={{ background: "var(--color-accent)" }}
        />
      </motion.h2>

      {subtitle && (
        <motion.p
          className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          style={{ color: "var(--color-text-secondary)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
        >
          {subtitle}
        </motion.p>
      )}

      {/* Accent line */}
      <motion.div
        className={`h-px mt-6 ${align === "center" ? "mx-auto" : ""}`}
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
          maxWidth: "200px",
        }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        viewport={{ once: true }}
      />
    </div>
  );
}
