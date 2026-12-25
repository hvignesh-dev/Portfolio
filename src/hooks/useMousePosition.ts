"use client";

import { useEffect, useRef, useState } from "react";

interface MousePosition {
  x: number;
  y: number;
  /** Normalized X position (0-1, left to right) */
  nx: number;
  /** Normalized Y position (0-1, top to bottom) */
  ny: number;
}

/**
 * Track mouse position with smooth interpolation via requestAnimationFrame.
 * Returns both raw pixel coordinates and normalized 0-1 values.
 */
export function useMousePosition(): MousePosition {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    nx: 0.5,
    ny: 0.5,
  });

  const rawRef = useRef({ x: 0, y: 0 });
  const smoothRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      rawRef.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      // Smooth lerp toward raw position
      const lerp = 0.15;
      smoothRef.current.x += (rawRef.current.x - smoothRef.current.x) * lerp;
      smoothRef.current.y += (rawRef.current.y - smoothRef.current.y) * lerp;

      setPosition({
        x: smoothRef.current.x,
        y: smoothRef.current.y,
        nx: smoothRef.current.x / window.innerWidth,
        ny: smoothRef.current.y / window.innerHeight,
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return position;
}

/**
 * Track raw mouse position without interpolation (for cursor dot).
 */
export function useRawMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return position;
}
