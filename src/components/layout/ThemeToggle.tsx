"use client";

import { useEffect, useState } from "react";
import { applyTheme, saveTheme, type Theme } from "@/lib/theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  // The script in <head> has already chosen the theme; read it back.
  useEffect(() => {
    if (document.documentElement.dataset.theme === "light") setTheme("light");
  }, []);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const change = () => applyTheme(next);
    setTheme(next);
    saveTheme(next);

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) return change();
    const box = event.currentTarget.getBoundingClientRect();
    const root = document.documentElement.style;
    root.setProperty("--theme-x", `${box.left + box.width / 2}px`);
    root.setProperty("--theme-y", `${box.top + box.height / 2}px`);
    document.startViewTransition(change);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={theme === "light"}
      aria-label="Light theme"
      className="grid size-11 cursor-pointer place-items-center transition-[scale] duration-150 active:scale-95"
    >
      {/* Half filled disc: the same icon reads as "contrast" in both themes. */}
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="8.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" />
      </svg>
    </button>
  );
}
