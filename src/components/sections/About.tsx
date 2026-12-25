"use client";

import { motion } from "framer-motion";
import { Code2, Palette, Zap, Globe } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const highlights = [
  {
    icon: Code2,
    title: "Clean Architecture",
    description:
      "Modular, maintainable code with clear separation of concerns.",
  },
  {
    icon: Palette,
    title: "Design Systems",
    description: "Thoughtful, scalable design tokens and component libraries.",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimized builds, lazy loading, and efficient rendering.",
  },
  {
    icon: Globe,
    title: "Full Stack",
    description: "End-to-end development from database to deployment.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="About Me"
          subtitle="Passionate about crafting digital experiences that are both technically refined and visually compelling."
        />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p
              className="text-lg leading-relaxed"
              style={{ color: "var(--color-text-secondary)" }}
            >
              I&apos;m a software developer with a deep appreciation for the
              intersection of engineering and design. I specialize in building
              modern web applications that are performant, accessible, and
              beautiful.
            </p>
            <p
              className="text-lg leading-relaxed"
              style={{ color: "var(--color-text-secondary)" }}
            >
              My approach combines strong technical fundamentals with an eye for
              detail — from smooth animations and responsive layouts to clean
              architecture and optimized performance. I believe great software
              should feel as good as it works.
            </p>
            <p
              className="text-lg leading-relaxed"
              style={{ color: "var(--color-text-secondary)" }}
            >
              When I&apos;m not coding, I&apos;m exploring new technologies,
              contributing to open source projects, and continuously pushing the
              boundaries of what&apos;s possible on the web.
            </p>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              {[
                { value: "3+", label: "Years Experience" },
                { value: "20+", label: "Projects Built" },
                { value: "10+", label: "Technologies" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div
                    className="text-3xl font-bold"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-sm mt-1"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <GlassCard className="p-6 h-full" cursorCard>
                  <item.icon
                    size={28}
                    className="mb-4"
                    style={{ color: "var(--color-accent)" }}
                  />
                  <h3
                    className="font-semibold mb-2"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
