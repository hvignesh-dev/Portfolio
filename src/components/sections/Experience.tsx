"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";

function formatDate(dateStr: string): string {
  const [year, month] = dateStr.split("-");
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${months[parseInt(month) - 1]} ${year}`;
}

export function Experience() {
  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey and the teams I've had the privilege to work with."
        />

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-[23px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px"
            style={{ background: "var(--color-border)" }}
          />

          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              className={`relative flex flex-col md:flex-row gap-8 mb-16 last:mb-0 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              viewport={{ once: true }}
            >
              {/* Timeline dot */}
              <div
                className="absolute left-[15px] md:left-1/2 md:-translate-x-1/2 top-1 w-[18px] h-[18px] rounded-full z-10"
                style={{
                  background: "var(--color-accent)",
                  boxShadow: "0 0 16px var(--color-glow-alpha)",
                  border: "3px solid var(--color-bg-start)",
                }}
              />

              {/* Spacer for mobile (accounting for timeline dot) */}
              <div className="md:hidden w-12" />

              {/* Content */}
              <div
                className={`flex-1 ml-12 md:ml-0 ${
                  i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                }`}
              >
                {/* Card */}
                <div
                  className="rounded-2xl p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                    boxShadow: "0 8px 32px var(--color-shadow)",
                  }}
                  data-cursor-card
                >
                  {/* Role & Company */}
                  <div
                    className={`flex items-start gap-3 mb-3 ${
                      i % 2 === 0 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className="p-2 rounded-lg shrink-0"
                      style={{
                        background: "var(--color-accent-soft)",
                        color: "var(--color-accent)",
                      }}
                    >
                      <Briefcase size={18} />
                    </div>
                    <div>
                      <h3
                        className="text-lg font-bold"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {exp.position}
                      </h3>
                      <p
                        className="text-sm font-medium"
                        style={{ color: "var(--color-accent)" }}
                      >
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  {/* Date */}
                  <div
                    className={`flex items-center gap-2 text-sm mb-4 ${
                      i % 2 === 0 ? "md:justify-end" : ""
                    }`}
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    <Calendar size={14} />
                    {formatDate(exp.startDate)} —{" "}
                    {exp.endDate ? formatDate(exp.endDate) : "Present"}
                  </div>

                  {/* Description */}
                  <ul
                    className={`space-y-2 ${i % 2 === 0 ? "md:text-right" : ""}`}
                  >
                    {exp.description.map((item, j) => (
                      <li
                        key={j}
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div
                    className={`flex flex-wrap gap-2 mt-4 ${
                      i % 2 === 0 ? "md:justify-end" : ""
                    }`}
                  >
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                        style={{
                          background: "var(--color-accent-soft)",
                          color: "var(--color-accent)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
