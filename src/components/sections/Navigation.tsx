"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useThemeContext } from "@/components/providers/ThemeProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { getPhaseLabel } from "@/lib/time";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navigation() {
  const { phase } = useThemeContext();
  const activeSection = useActiveSection(SECTION_IDS);
  const { scrollTo } = useSmoothScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    scrollTo(id);
    setMobileOpen(false);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-[1000]"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div
        className="transition-all duration-500"
        style={{
          background: isScrolled
            ? "rgba(var(--color-accent-rgb), 0.03)"
            : "transparent",
          backdropFilter: isScrolled ? "blur(20px) saturate(1.5)" : "none",
          borderBottom: isScrolled
            ? "1px solid var(--color-border)"
            : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo / Name */}
          <button
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-3 group"
            data-cursor-magnetic
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold transition-transform group-hover:scale-110"
              style={{
                background: "var(--color-accent)",
                color: "rgb(10, 10, 20)",
              }}
            >
              P
            </div>
            <span
              className="text-lg font-semibold hidden sm:block"
              style={{ color: "var(--color-text-primary)" }}
            >
              Portfolio
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-300"
                style={{
                  color:
                    activeSection === item.id
                      ? "var(--color-accent)"
                      : "var(--color-text-secondary)",
                }}
                data-cursor-magnetic
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                    style={{ background: "var(--color-accent)" }}
                    layoutId="activeNav"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}

            {/* Phase indicator */}
            <div
              className="ml-4 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-2"
              style={{
                background: "var(--color-surface)",
                color: "var(--color-accent)",
                border: "1px solid var(--color-border)",
              }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "var(--color-accent)" }}
              />
              {getPhaseLabel(phase)}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg"
            style={{ color: "var(--color-text-primary)" }}
            data-cursor-magnetic
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
            style={{
              background: "rgba(var(--color-accent-rgb), 0.05)",
              backdropFilter: "blur(20px)",
              borderBottom: "1px solid var(--color-border)",
            }}
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="text-left px-4 py-3 rounded-lg text-base font-medium transition-colors"
                  style={{
                    color:
                      activeSection === item.id
                        ? "var(--color-accent)"
                        : "var(--color-text-secondary)",
                    background:
                      activeSection === item.id
                        ? "var(--color-accent-soft)"
                        : "transparent",
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
