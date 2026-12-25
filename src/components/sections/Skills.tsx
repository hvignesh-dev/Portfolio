"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/lib/data";

// ─── Tech Icon Map ─────────────────────────────────────────────────
// Brand-colored badges that adapt glow to the current phase

const TECH_BRANDS: Record<string, { abbr: string; brandColor: string }> = {
  React: { abbr: "Re", brandColor: "#61DAFB" },
  "Next.js": { abbr: "Nx", brandColor: "#FFFFFF" },
  TypeScript: { abbr: "TS", brandColor: "#3178C6" },
  JavaScript: { abbr: "JS", brandColor: "#F7DF1E" },
  "Three.js": { abbr: "3D", brandColor: "#FFFFFF" },
  "Tailwind CSS": { abbr: "Tw", brandColor: "#06B6D4" },
  "Node.js": { abbr: "Nd", brandColor: "#339933" },
  Python: { abbr: "Py", brandColor: "#3776AB" },
  PostgreSQL: { abbr: "Pg", brandColor: "#4169E1" },
  MongoDB: { abbr: "Mg", brandColor: "#47A248" },
  AWS: { abbr: "Aw", brandColor: "#FF9900" },
  Docker: { abbr: "Dk", brandColor: "#2496ED" },
  Git: { abbr: "Gt", brandColor: "#F05032" },
  Figma: { abbr: "Fg", brandColor: "#F24E1E" },
  GraphQL: { abbr: "Gq", brandColor: "#E10098" },
  Redis: { abbr: "Rd", brandColor: "#DC382D" },
  "Vue.js": { abbr: "Vu", brandColor: "#4FC08D" },
  Angular: { abbr: "Ng", brandColor: "#DD0031" },
  Rust: { abbr: "Rs", brandColor: "#CE422B" },
  Go: { abbr: "Go", brandColor: "#00ADD8" },
};

function TechIcon({ name }: { name: string }) {
  const brand = TECH_BRANDS[name] || {
    abbr: name.slice(0, 2),
    brandColor: "#888",
  };

  return (
    <div
      className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 transition-all duration-300"
      style={{
        background: `${brand.brandColor}18`,
        color: brand.brandColor,
        border: `1px solid ${brand.brandColor}30`,
        boxShadow: `0 0 12px ${brand.brandColor}15`,
      }}
    >
      {brand.abbr}
    </div>
  );
}

// ─── Skill Level Bar ───────────────────────────────────────────────

function SkillLevel({ level, max = 5 }: { level: number; max?: number }) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: max }).map((_, i) => (
        <motion.div
          key={i}
          className="h-1.5 rounded-full"
          style={{
            width: "100%",
            background:
              i < level ? "var(--color-accent)" : "var(--color-surface)",
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.05 * i }}
          viewport={{ once: true }}
        />
      ))}
    </div>
  );
}

// ─── Main Skills Section ───────────────────────────────────────────

const categoryLabels: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  tools: "Tools & DevOps",
  other: "Other",
};

const categoryOrder = ["frontend", "backend", "tools", "other"];

export function Skills() {
  const groupedSkills = categoryOrder
    .map((cat) => ({
      category: cat,
      label: categoryLabels[cat],
      items: skills.filter((s) => s.category === cat),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="Tools and technologies I work with to build exceptional digital experiences."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {groupedSkills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-6 h-full">
                <h3
                  className="text-lg font-semibold mb-6"
                  style={{ color: "var(--color-accent)" }}
                >
                  {group.label}
                </h3>

                <div className="space-y-5">
                  {group.items.map((skill, si) => (
                    <motion.div
                      key={skill.name}
                      className="flex items-center gap-4"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: gi * 0.1 + si * 0.05,
                      }}
                      viewport={{ once: true }}
                    >
                      <TechIcon name={skill.name} />
                      <div className="flex-1 min-w-0">
                        <div
                          className="text-sm font-medium mb-1.5"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {skill.name}
                        </div>
                        <SkillLevel level={skill.level} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
