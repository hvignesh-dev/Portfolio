"use client";

import { useCallback } from "react";

/**
 * Hook providing smooth scroll-to-section functionality.
 * Used by navigation links and CTA buttons.
 */
export function useSmoothScroll() {
  const scrollTo = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Account for fixed navigation
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  return { scrollTo };
}
