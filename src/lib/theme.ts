/**
 * Earth Rotation Theme Engine
 *
 * Centralized theme configuration for all 5 time phases.
 * Colors are stored as RGB triplets for smooth mathematical interpolation.
 *
 * NO component should ever hardcode color values.
 * All colors flow through this system → CSS variables → components.
 *
 * To modify the theme globally, edit the PHASE_THEMES object below.
 * Every color in the entire application derives from this single source.
 */

import { type TimePhase, type TimeInfo, PHASE_ORDER } from "./time";

// ─── Type Definitions ──────────────────────────────────────────────

export type RGB = [number, number, number];
export type Vec3 = [number, number, number];

export interface PhaseTheme {
  // ── Background ──
  bgStart: RGB;
  bgEnd: RGB;

  // ── Surfaces (cards, panels) ──
  surface: RGB;
  surfaceAlpha: number;
  surfaceHover: RGB;
  surfaceHoverAlpha: number;

  // ── Accent Colors ──
  accent: RGB;
  accentSoft: RGB;
  accentSoftAlpha: number;

  // ── Typography ──
  textPrimary: RGB;
  textSecondary: RGB;

  // ── Borders & Effects ──
  border: RGB;
  borderAlpha: number;
  glow: RGB;
  glowAlpha: number;
  shadow: RGB;
  shadowIntensity: number;

  // ── 3D Scene Lighting ──
  ambientColor: RGB;
  ambientIntensity: number;
  directionalColor: RGB;
  directionalIntensity: number;
  directionalPosition: Vec3;
  geometryColor: RGB;

  // ── Special Effects ──
  starOpacity: number;
  particleColor: RGB;
}

// ─── Phase Theme Definitions ───────────────────────────────────────
//
// MODIFY COLORS HERE to update the entire application.
// Each phase defines a complete visual identity.
//

export const PHASE_THEMES: Record<TimePhase, PhaseTheme> = {
  // ━━━ Dawn: Warm peach + soft lavender ━━━
  dawn: {
    bgStart: [28, 19, 30],
    bgEnd: [48, 30, 52],
    surface: [255, 200, 180],
    surfaceAlpha: 0.07,
    surfaceHover: [255, 200, 180],
    surfaceHoverAlpha: 0.13,
    accent: [240, 148, 124],
    accentSoft: [240, 168, 144],
    accentSoftAlpha: 0.15,
    textPrimary: [248, 235, 228],
    textSecondary: [195, 162, 148],
    border: [240, 168, 144],
    borderAlpha: 0.16,
    glow: [240, 148, 124],
    glowAlpha: 0.3,
    shadow: [20, 10, 15],
    shadowIntensity: 0.3,
    ambientColor: [255, 200, 180],
    ambientIntensity: 0.4,
    directionalColor: [255, 180, 150],
    directionalIntensity: 0.7,
    directionalPosition: [-5, 3, 5],
    geometryColor: [240, 148, 124],
    starOpacity: 0.12,
    particleColor: [240, 168, 144],
  },

  // ━━━ Morning: Fresh blue sky tones ━━━
  morning: {
    bgStart: [12, 22, 40],
    bgEnd: [18, 32, 56],
    surface: [130, 185, 240],
    surfaceAlpha: 0.07,
    surfaceHover: [130, 185, 240],
    surfaceHoverAlpha: 0.13,
    accent: [96, 168, 250],
    accentSoft: [96, 165, 250],
    accentSoftAlpha: 0.15,
    textPrimary: [235, 242, 252],
    textSecondary: [145, 180, 212],
    border: [96, 165, 250],
    borderAlpha: 0.16,
    glow: [96, 168, 250],
    glowAlpha: 0.25,
    shadow: [8, 14, 30],
    shadowIntensity: 0.25,
    ambientColor: [200, 220, 255],
    ambientIntensity: 0.6,
    directionalColor: [255, 250, 240],
    directionalIntensity: 0.9,
    directionalPosition: [5, 8, 5],
    geometryColor: [96, 168, 250],
    starOpacity: 0,
    particleColor: [150, 200, 255],
  },

  // ━━━ Afternoon: Neutral daylight balance ━━━
  afternoon: {
    bgStart: [16, 18, 24],
    bgEnd: [22, 25, 32],
    surface: [180, 200, 220],
    surfaceAlpha: 0.07,
    surfaceHover: [180, 200, 220],
    surfaceHoverAlpha: 0.13,
    accent: [72, 202, 190],
    accentSoft: [72, 202, 190],
    accentSoftAlpha: 0.15,
    textPrimary: [240, 242, 248],
    textSecondary: [152, 166, 182],
    border: [160, 180, 200],
    borderAlpha: 0.14,
    glow: [72, 202, 190],
    glowAlpha: 0.22,
    shadow: [10, 12, 18],
    shadowIntensity: 0.22,
    ambientColor: [240, 240, 250],
    ambientIntensity: 0.7,
    directionalColor: [255, 255, 248],
    directionalIntensity: 1.0,
    directionalPosition: [0, 10, 5],
    geometryColor: [72, 202, 190],
    starOpacity: 0,
    particleColor: [130, 220, 210],
  },

  // ━━━ Evening: Golden/orange warm gradients ━━━
  evening: {
    bgStart: [30, 20, 14],
    bgEnd: [42, 28, 18],
    surface: [255, 195, 130],
    surfaceAlpha: 0.07,
    surfaceHover: [255, 195, 130],
    surfaceHoverAlpha: 0.13,
    accent: [250, 178, 70],
    accentSoft: [250, 178, 70],
    accentSoftAlpha: 0.15,
    textPrimary: [252, 242, 228],
    textSecondary: [205, 172, 135],
    border: [250, 178, 70],
    borderAlpha: 0.16,
    glow: [250, 178, 70],
    glowAlpha: 0.32,
    shadow: [18, 12, 6],
    shadowIntensity: 0.35,
    ambientColor: [255, 200, 140],
    ambientIntensity: 0.45,
    directionalColor: [255, 160, 80],
    directionalIntensity: 0.75,
    directionalPosition: [-6, 2, 4],
    geometryColor: [250, 178, 70],
    starOpacity: 0.08,
    particleColor: [255, 200, 120],
  },

  // ━━━ Night: Deep navy/indigo + star particles ━━━
  night: {
    bgStart: [8, 10, 26],
    bgEnd: [14, 18, 40],
    surface: [100, 112, 205],
    surfaceAlpha: 0.06,
    surfaceHover: [100, 112, 205],
    surfaceHoverAlpha: 0.11,
    accent: [142, 152, 248],
    accentSoft: [130, 142, 248],
    accentSoftAlpha: 0.15,
    textPrimary: [226, 230, 245],
    textSecondary: [125, 132, 175],
    border: [130, 142, 248],
    borderAlpha: 0.13,
    glow: [142, 152, 248],
    glowAlpha: 0.38,
    shadow: [4, 6, 18],
    shadowIntensity: 0.42,
    ambientColor: [100, 120, 200],
    ambientIntensity: 0.25,
    directionalColor: [150, 160, 240],
    directionalIntensity: 0.4,
    directionalPosition: [2, 5, 8],
    geometryColor: [142, 152, 248],
    starOpacity: 1.0,
    particleColor: [180, 190, 255],
  },
};

// ─── Interpolation Utilities ───────────────────────────────────────

/** Linearly interpolate between two RGB colors */
export function lerpRGB(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

/** Linearly interpolate between two numbers */
export function lerpNumber(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Linearly interpolate between two 3D vectors */
export function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

// ─── Color Format Converters ───────────────────────────────────────

/** RGB array → CSS rgb() string */
export function rgbToCss(rgb: RGB): string {
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

/** RGB array → comma-separated string for use in rgba() */
export function rgbToString(rgb: RGB): string {
  return `${rgb[0]}, ${rgb[1]}, ${rgb[2]}`;
}

/** RGB array → hex string */
export function rgbToHex(rgb: RGB): string {
  return "#" + rgb.map((c) => c.toString(16).padStart(2, "0")).join("");
}

/** RGB array → Three.js compatible hex number */
export function rgbToThreeColor(rgb: RGB): number {
  return (rgb[0] << 16) | (rgb[1] << 8) | rgb[2];
}

// ─── Theme Interpolation Engine ────────────────────────────────────

/**
 * Compute a fully interpolated theme for the given time info.
 * This produces smooth, continuous transitions between phases
 * with no sudden jumps or flickers.
 */
export function interpolateTheme(timeInfo: TimeInfo): PhaseTheme {
  const {
    currentPhaseIndex,
    nextPhaseIndex,
    interpolationFactor: t,
  } = timeInfo;
  const current = PHASE_THEMES[PHASE_ORDER[currentPhaseIndex]];
  const next = PHASE_THEMES[PHASE_ORDER[nextPhaseIndex]];

  return {
    bgStart: lerpRGB(current.bgStart, next.bgStart, t),
    bgEnd: lerpRGB(current.bgEnd, next.bgEnd, t),
    surface: lerpRGB(current.surface, next.surface, t),
    surfaceAlpha: lerpNumber(current.surfaceAlpha, next.surfaceAlpha, t),
    surfaceHover: lerpRGB(current.surfaceHover, next.surfaceHover, t),
    surfaceHoverAlpha: lerpNumber(
      current.surfaceHoverAlpha,
      next.surfaceHoverAlpha,
      t,
    ),
    accent: lerpRGB(current.accent, next.accent, t),
    accentSoft: lerpRGB(current.accentSoft, next.accentSoft, t),
    accentSoftAlpha: lerpNumber(
      current.accentSoftAlpha,
      next.accentSoftAlpha,
      t,
    ),
    textPrimary: lerpRGB(current.textPrimary, next.textPrimary, t),
    textSecondary: lerpRGB(current.textSecondary, next.textSecondary, t),
    border: lerpRGB(current.border, next.border, t),
    borderAlpha: lerpNumber(current.borderAlpha, next.borderAlpha, t),
    glow: lerpRGB(current.glow, next.glow, t),
    glowAlpha: lerpNumber(current.glowAlpha, next.glowAlpha, t),
    shadow: lerpRGB(current.shadow, next.shadow, t),
    shadowIntensity: lerpNumber(
      current.shadowIntensity,
      next.shadowIntensity,
      t,
    ),
    ambientColor: lerpRGB(current.ambientColor, next.ambientColor, t),
    ambientIntensity: lerpNumber(
      current.ambientIntensity,
      next.ambientIntensity,
      t,
    ),
    directionalColor: lerpRGB(
      current.directionalColor,
      next.directionalColor,
      t,
    ),
    directionalIntensity: lerpNumber(
      current.directionalIntensity,
      next.directionalIntensity,
      t,
    ),
    directionalPosition: lerpVec3(
      current.directionalPosition,
      next.directionalPosition,
      t,
    ),
    geometryColor: lerpRGB(current.geometryColor, next.geometryColor, t),
    starOpacity: lerpNumber(current.starOpacity, next.starOpacity, t),
    particleColor: lerpRGB(current.particleColor, next.particleColor, t),
  };
}

// ─── CSS Variable Application ──────────────────────────────────────

/**
 * Apply an interpolated theme to the document's CSS custom properties.
 * This is the bridge between the theme engine and the UI.
 *
 * CSS Variables Set:
 *   --color-bg-start, --color-bg-end
 *   --color-surface, --color-surface-hover
 *   --color-accent, --color-accent-rgb, --color-accent-soft
 *   --color-text-primary, --color-text-secondary
 *   --color-border, --color-glow, --color-glow-alpha
 *   --color-shadow, --star-opacity
 */
export function applyThemeToCSSVariables(theme: PhaseTheme): void {
  const root = document.documentElement;
  const set = (prop: string, value: string) =>
    root.style.setProperty(prop, value);

  // Background gradient
  set("--color-bg-start", rgbToCss(theme.bgStart));
  set("--color-bg-end", rgbToCss(theme.bgEnd));

  // Surfaces
  set(
    "--color-surface",
    `rgba(${rgbToString(theme.surface)}, ${theme.surfaceAlpha})`,
  );
  set(
    "--color-surface-hover",
    `rgba(${rgbToString(theme.surfaceHover)}, ${theme.surfaceHoverAlpha})`,
  );
  set("--color-surface-solid", rgbToCss(theme.surface));

  // Accents
  set("--color-accent", rgbToCss(theme.accent));
  set("--color-accent-rgb", rgbToString(theme.accent));
  set(
    "--color-accent-soft",
    `rgba(${rgbToString(theme.accentSoft)}, ${theme.accentSoftAlpha})`,
  );

  // Typography
  set("--color-text-primary", rgbToCss(theme.textPrimary));
  set("--color-text-secondary", rgbToCss(theme.textSecondary));

  // Borders & Effects
  set(
    "--color-border",
    `rgba(${rgbToString(theme.border)}, ${theme.borderAlpha})`,
  );
  set("--color-glow", rgbToCss(theme.glow));
  set("--color-glow-rgb", rgbToString(theme.glow));
  set(
    "--color-glow-alpha",
    `rgba(${rgbToString(theme.glow)}, ${theme.glowAlpha})`,
  );
  set(
    "--color-shadow",
    `rgba(${rgbToString(theme.shadow)}, ${theme.shadowIntensity})`,
  );

  // Special
  set("--star-opacity", theme.starOpacity.toFixed(3));
}

// ─── CSS Variable Definitions (for globals.css defaults) ───────────
//
// Default values (Night phase) applied server-side to prevent flash.
// ThemeProvider overrides these client-side based on actual time.
//
export const DEFAULT_CSS_VARIABLES = `
  --color-bg-start: rgb(8, 10, 26);
  --color-bg-end: rgb(14, 18, 40);
  --color-surface: rgba(100, 112, 205, 0.06);
  --color-surface-hover: rgba(100, 112, 205, 0.11);
  --color-surface-solid: rgb(100, 112, 205);
  --color-accent: rgb(142, 152, 248);
  --color-accent-rgb: 142, 152, 248;
  --color-accent-soft: rgba(130, 142, 248, 0.15);
  --color-text-primary: rgb(226, 230, 245);
  --color-text-secondary: rgb(125, 132, 175);
  --color-border: rgba(130, 142, 248, 0.13);
  --color-glow: rgb(142, 152, 248);
  --color-glow-rgb: 142, 152, 248;
  --color-glow-alpha: rgba(142, 152, 248, 0.38);
  --color-shadow: rgba(4, 6, 18, 0.42);
  --star-opacity: 1;
`;
