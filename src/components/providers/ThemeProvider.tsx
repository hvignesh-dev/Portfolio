"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { getTimeInfo, type TimeInfo, type TimePhase } from "@/lib/time";
import {
  interpolateTheme,
  applyThemeToCSSVariables,
  type PhaseTheme,
} from "@/lib/theme";

// ─── Context Types ─────────────────────────────────────────────────

interface ThemeContextValue {
  /** Current time information (phase, hour, interpolation) */
  timeInfo: TimeInfo;
  /** Fully interpolated theme for the current moment */
  theme: PhaseTheme;
  /** Current dominant phase name */
  phase: TimePhase;
  /** Force a specific hour (for testing/preview). Pass undefined to reset. */
  setOverrideHour: (hour: number | undefined) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

// ─── Provider Component ────────────────────────────────────────────

const UPDATE_INTERVAL_MS = 30_000; // Update every 30 seconds

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [overrideHour, setOverrideHour] = useState<number | undefined>(
    undefined,
  );
  const [timeInfo, setTimeInfo] = useState<TimeInfo>(() =>
    getTimeInfo(overrideHour),
  );
  const [theme, setTheme] = useState<PhaseTheme>(() =>
    interpolateTheme(getTimeInfo(overrideHour)),
  );

  const updateTheme = useCallback(() => {
    const info = getTimeInfo(overrideHour);
    const interpolated = interpolateTheme(info);

    setTimeInfo(info);
    setTheme(interpolated);
    applyThemeToCSSVariables(interpolated);
  }, [overrideHour]);

  // Initial application + periodic updates
  useEffect(() => {
    // Apply immediately
    updateTheme();

    // Set up periodic updates
    const interval = setInterval(updateTheme, UPDATE_INTERVAL_MS);

    return () => {
      clearInterval(interval);
    };
  }, [updateTheme]);

  const value: ThemeContextValue = {
    timeInfo,
    theme,
    phase: timeInfo.phase,
    setOverrideHour,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// ─── Hook ──────────────────────────────────────────────────────────

/**
 * Access the current Earth rotation theme.
 * Must be used within a ThemeProvider.
 */
export function useThemeContext(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeContext must be used within a ThemeProvider");
  }
  return context;
}
