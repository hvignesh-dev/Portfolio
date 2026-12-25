"use client";

import { Github, Linkedin, Twitter, Heart } from "lucide-react";
import { useThemeContext } from "@/components/providers/ThemeProvider";
import { getPhaseLabel } from "@/lib/time";

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

export function Footer() {
  const { phase } = useThemeContext();

  return (
    <footer
      className="relative py-12 px-6"
      style={{
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left - Copyright */}
          <p
            className="text-sm flex items-center gap-1"
            style={{ color: "var(--color-text-secondary)" }}
          >
            &copy; {new Date().getFullYear()} Portfolio. Built with
            <Heart size={14} style={{ color: "var(--color-accent)" }} />
            and attention to detail.
          </p>

          {/* Center - Phase indicator */}
          <div
            className="flex items-center gap-2 text-xs"
            style={{ color: "var(--color-text-secondary)" }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "var(--color-accent)" }}
            />
            Adapting to {getPhaseLabel(phase).toLowerCase()} phase
          </div>

          {/* Right - Social */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="p-2 rounded-lg transition-all duration-300 hover:scale-110"
                style={{
                  color: "var(--color-text-secondary)",
                }}
                data-cursor-magnetic
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
