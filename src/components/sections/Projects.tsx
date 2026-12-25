"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/data";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Selected Projects"
          subtitle="A curated collection of projects that showcase my technical range and design thinking."
        />

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-0 h-full group" cursorCard>
                {/* Project Image Placeholder */}
                <div
                  className="h-48 relative overflow-hidden rounded-t-2xl"
                  style={{
                    background: `linear-gradient(135deg, var(--color-accent-soft), var(--color-surface))`,
                  }}
                >
                  {/* Featured badge */}
                  <div
                    className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: "var(--color-accent)",
                      color: "rgb(10, 10, 20)",
                    }}
                  >
                    <Star size={12} />
                    Featured
                  </div>

                  {/* Floating accent shape */}
                  <div
                    className="absolute bottom-4 left-6 w-16 h-16 rounded-xl rotate-12 opacity-40 group-hover:rotate-45 transition-transform duration-700"
                    style={{ background: "var(--color-accent)" }}
                  />
                  <div
                    className="absolute top-8 left-1/2 w-10 h-10 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-700"
                    style={{ background: "var(--color-glow)" }}
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-xl font-bold mb-3"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: "var(--color-accent-soft)",
                          color: "var(--color-accent)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    {project.githubUrl && project.githubUrl !== "#" && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105"
                        style={{
                          color: "var(--color-text-secondary)",
                          background: "var(--color-surface)",
                          border: "1px solid var(--color-border)",
                        }}
                        data-cursor-magnetic
                      >
                        <Github size={16} />
                        Code
                      </a>
                    )}
                    {project.liveUrl && project.liveUrl !== "#" && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105"
                        style={{
                          background: "var(--color-accent)",
                          color: "rgb(10, 10, 20)",
                        }}
                        data-cursor-magnetic
                      >
                        <ExternalLink size={16} />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Other Projects */}
        {other.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {other.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <GlassCard className="p-6 h-full" cursorCard>
                  <h3
                    className="text-lg font-semibold mb-2"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-xs"
                        style={{
                          color: "var(--color-accent)",
                          background: "var(--color-accent-soft)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
