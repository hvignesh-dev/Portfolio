/**
 * Time Calculation Utility
 *
 * Determines the current Earth rotation phase based on the viewer's
 * local browser time. Provides continuous interpolation data for
 * smooth transitions between phases.
 *
 * Phases:
 *   Dawn      05:00 – 08:00
 *   Morning   08:00 – 12:00
 *   Afternoon 12:00 – 16:00
 *   Evening   16:00 – 19:00
 *   Night     19:00 – 05:00
 */

export type TimePhase = "dawn" | "morning" | "afternoon" | "evening" | "night";

export interface TimeInfo {
  /** Current phase name */
  phase: TimePhase;
  /** Current hour as float (e.g., 14.5 = 2:30 PM) */
  hour: number;
  /** 0–1 progress between current phase keyframe and next phase keyframe */
  interpolationFactor: number;
  /** Index into PHASE_ORDER for current phase */
  currentPhaseIndex: number;
  /** Index into PHASE_ORDER for next phase */
  nextPhaseIndex: number;
}

/** Ordered list of phases in chronological sequence */
export const PHASE_ORDER: TimePhase[] = [
  "dawn",
  "morning",
  "afternoon",
  "evening",
  "night",
];

/** Phase boundary hours (start of each phase) */
export const PHASE_START_HOURS: Record<TimePhase, number> = {
  dawn: 5,
  morning: 8,
  afternoon: 12,
  evening: 16,
  night: 19,
};

/** Duration of each phase in hours */
export const PHASE_DURATIONS: Record<TimePhase, number> = {
  dawn: 3, // 05:00 – 08:00
  morning: 4, // 08:00 – 12:00
  afternoon: 4, // 12:00 – 16:00
  evening: 3, // 16:00 – 19:00
  night: 10, // 19:00 – 05:00 (next day)
};

/**
 * Get the current fractional hour from the browser's local time.
 * Returns a value like 14.75 for 2:45 PM.
 */
export function getCurrentHour(): number {
  const now = new Date();
  return now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
}

/**
 * Compute complete time information for the given hour (or current time).
 * The interpolationFactor smoothly goes from 0 to 1 across the entire
 * phase duration, ensuring seamless blending between adjacent phases.
 */
export function getTimeInfo(hour?: number): TimeInfo {
  const h = hour ?? getCurrentHour();

  if (h >= 5 && h < 8) {
    return {
      phase: "dawn",
      hour: h,
      interpolationFactor: (h - 5) / 3,
      currentPhaseIndex: 0,
      nextPhaseIndex: 1,
    };
  }

  if (h >= 8 && h < 12) {
    return {
      phase: "morning",
      hour: h,
      interpolationFactor: (h - 8) / 4,
      currentPhaseIndex: 1,
      nextPhaseIndex: 2,
    };
  }

  if (h >= 12 && h < 16) {
    return {
      phase: "afternoon",
      hour: h,
      interpolationFactor: (h - 12) / 4,
      currentPhaseIndex: 2,
      nextPhaseIndex: 3,
    };
  }

  if (h >= 16 && h < 19) {
    return {
      phase: "evening",
      hour: h,
      interpolationFactor: (h - 16) / 3,
      currentPhaseIndex: 3,
      nextPhaseIndex: 4,
    };
  }

  // Night: 19:00 – 05:00 (wraps around midnight)
  const nightProgress = h >= 19 ? (h - 19) / 10 : (h + 5) / 10;
  return {
    phase: "night",
    hour: h,
    interpolationFactor: nightProgress,
    currentPhaseIndex: 4,
    nextPhaseIndex: 0,
  };
}

/**
 * Get a human-readable label for a phase.
 */
export function getPhaseLabel(phase: TimePhase): string {
  const labels: Record<TimePhase, string> = {
    dawn: "Dawn",
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
    night: "Night",
  };
  return labels[phase];
}

/**
 * Get a greeting message appropriate for the current phase.
 */
export function getPhaseGreeting(phase: TimePhase): string {
  const greetings: Record<TimePhase, string> = {
    dawn: "Early riser? Let's build something.",
    morning: "Good morning. Ready to explore?",
    afternoon: "Good afternoon. Take a look around.",
    evening: "Good evening. Winding down?",
    night: "Burning the midnight oil?",
  };
  return greetings[phase];
}
