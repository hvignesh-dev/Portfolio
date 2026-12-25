"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom Pointer System
 *
 * Premium animated cursor with:
 * - Smooth following with depth illusion (outer ring follows slower)
 * - Phase-aware glow effect via CSS variables
 * - Magnetic effect on buttons and interactive elements
 * - Morph animation on card hover
 * - Hidden on mobile/touch devices
 *
 * No lag. No jitter. Uses requestAnimationFrame for maximum smoothness.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringPos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const mousePos = useRef({ x: 0, y: 0 });
  const magnetTarget = useRef<{ x: number; y: number } | null>(null);
  const [cursorState, setCursorState] = useState<
    "default" | "hover" | "magnetic" | "card"
  >("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device
    const touch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(touch);
    if (touch) return;

    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Magnetic buttons
      const magneticEl = target.closest(
        "[data-cursor-magnetic]",
      ) as HTMLElement;
      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        magnetTarget.current = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
        setCursorState("magnetic");
        return;
      }

      // Interactive cards
      if (target.closest("[data-cursor-card]")) {
        setCursorState("card");
        return;
      }

      // Generic interactive elements
      if (target.closest('button, a, input, textarea, [role="button"]')) {
        setCursorState("hover");
        return;
      }
    };

    const handleElementLeave = () => {
      setCursorState("default");
      magnetTarget.current = null;
    };

    const animate = () => {
      const ringLerp = 0.12;
      const dotLerp = 0.25;

      // Target position (magnetic pull if active)
      let targetX = mousePos.current.x;
      let targetY = mousePos.current.y;

      if (magnetTarget.current && cursorState === "magnetic") {
        const pull = 0.35;
        targetX += (magnetTarget.current.x - targetX) * pull;
        targetY += (magnetTarget.current.y - targetY) * pull;
      }

      // Smooth follow - ring (slower, creates depth)
      ringPos.current.x += (targetX - ringPos.current.x) * ringLerp;
      ringPos.current.y += (targetY - ringPos.current.y) * ringLerp;

      // Smooth follow - dot (faster, more precise)
      dotPos.current.x += (mousePos.current.x - dotPos.current.x) * dotLerp;
      dotPos.current.y += (mousePos.current.y - dotPos.current.y) * dotLerp;

      // Apply transforms (GPU-accelerated via transform)
      if (ringRef.current) {
        const scale =
          cursorState === "magnetic"
            ? 2.2
            : cursorState === "card"
              ? 2.5
              : cursorState === "hover"
                ? 1.6
                : 1;

        const borderRadius = cursorState === "card" ? "12px" : "50%";

        ringRef.current.style.transform = `translate3d(${ringPos.current.x - 24}px, ${ringPos.current.y - 24}px, 0) scale(${scale})`;
        ringRef.current.style.borderRadius = borderRadius;
        ringRef.current.style.opacity = isVisible ? "1" : "0";
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x - 4}px, ${dotPos.current.y - 4}px, 0)`;
        dotRef.current.style.opacity = isVisible
          ? cursorState === "card"
            ? "0"
            : "1"
          : "0";
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleElementHover, {
      passive: true,
    });
    document.addEventListener("mouseout", handleElementLeave, {
      passive: true,
    });

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleElementHover);
      document.removeEventListener("mouseout", handleElementLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible, cursorState]);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  return (
    <>
      {/* Outer ring - glow effect */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 48,
          height: 48,
          pointerEvents: "none",
          zIndex: 99999,
          willChange: "transform",
          transition: "border-radius 0.4s ease, opacity 0.3s ease",
          border: "1.5px solid var(--color-accent)",
          background: "var(--color-glow-alpha)",
          backdropFilter: "blur(1px)",
          mixBlendMode: "screen",
          opacity: 0,
        }}
      />
      {/* Inner dot - precise */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99999,
          willChange: "transform",
          background: "var(--color-accent)",
          boxShadow: "0 0 12px var(--color-glow-alpha)",
          opacity: 0,
        }}
      />
    </>
  );
}
