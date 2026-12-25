"use client";

import { useState } from "react";
import { useThemeContext } from "@/components/providers/ThemeProvider";
import { PHASE_ORDER, PHASE_START_HOURS } from "@/lib/time";

/**
 * Floating theme debug panel.
 * Allows switching between all 5 Earth rotation phases
 * and scrubbing the hour with a slider.
 *
 * Only renders in development mode (process.env.NODE_ENV === 'development').
 */

const PHASE_META: Record<
  string,
  { label: string; emoji: string; midHour: number }
> = {
  dawn: { label: "Dawn", emoji: "🌅", midHour: 6.5 },
  morning: { label: "Morning", emoji: "☀️", midHour: 10 },
  afternoon: { label: "Afternoon", emoji: "🌤️", midHour: 14 },
  evening: { label: "Evening", emoji: "🌇", midHour: 17.5 },
  night: { label: "Night", emoji: "🌙", midHour: 0 },
};

function formatHour(h: number): string {
  const hours = Math.floor(h) % 24;
  const minutes = Math.round((h - Math.floor(h)) * 60);
  const period = hours >= 12 ? "PM" : "AM";
  const display = hours % 12 || 12;
  return `${display}:${minutes.toString().padStart(2, "0")} ${period}`;
}

export function ThemeSwitcher() {
  const { timeInfo, phase, setOverrideHour } = useThemeContext();
  const [isOpen, setIsOpen] = useState(false);
  const [isOverriding, setIsOverriding] = useState(false);

  // Don't render in production
  if (process.env.NODE_ENV !== "development") return null;

  const handlePhaseClick = (phaseName: string) => {
    const meta = PHASE_META[phaseName];
    setOverrideHour(meta.midHour);
    setIsOverriding(true);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const hour = parseFloat(e.target.value);
    setOverrideHour(hour);
    setIsOverriding(true);
  };

  const handleReset = () => {
    setOverrideHour(undefined);
    setIsOverriding(false);
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        zIndex: 99999,
        fontFamily: "system-ui, sans-serif",
        cursor: "auto",
      }}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          border: "2px solid rgba(255,255,255,0.2)",
          background: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(12px)",
          color: "#fff",
          fontSize: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          marginLeft: "auto",
          transition: "transform 0.2s",
          transform: isOpen ? "rotate(45deg)" : "none",
        }}
        title="Theme Debugger"
      >
        🎨
      </button>

      {/* Panel */}
      {isOpen && (
        <div
          style={{
            position: "absolute",
            bottom: 56,
            right: 0,
            width: 280,
            background: "rgba(10, 12, 30, 0.92)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 14,
            padding: 16,
            boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
            color: "#e2e6f5",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontWeight: 600,
                fontSize: 13,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                opacity: 0.7,
              }}
            >
              Theme Debugger
            </span>
            <span
              style={{
                fontSize: 11,
                padding: "2px 8px",
                borderRadius: 6,
                background: isOverriding
                  ? "rgba(248,180,80,0.2)"
                  : "rgba(100,220,120,0.2)",
                color: isOverriding ? "#f8b450" : "#64dc78",
                fontWeight: 500,
              }}
            >
              {isOverriding ? "Override" : "Live"}
            </span>
          </div>

          {/* Current Info */}
          <div
            style={{
              background: "rgba(255,255,255,0.05)",
              borderRadius: 10,
              padding: "10px 12px",
              marginBottom: 12,
              fontSize: 13,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 4,
              }}
            >
              <span style={{ opacity: 0.6 }}>Phase</span>
              <span style={{ fontWeight: 600 }}>
                {PHASE_META[phase].emoji} {PHASE_META[phase].label}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 4,
              }}
            >
              <span style={{ opacity: 0.6 }}>Time</span>
              <span style={{ fontWeight: 500 }}>
                {formatHour(timeInfo.hour)}
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ opacity: 0.6 }}>Blend</span>
              <span style={{ fontWeight: 500 }}>
                {Math.round(timeInfo.interpolationFactor * 100)}%
              </span>
            </div>
          </div>

          {/* Phase Buttons */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 6,
              marginBottom: 14,
            }}
          >
            {PHASE_ORDER.map((p) => {
              const meta = PHASE_META[p];
              const isActive = phase === p;
              return (
                <button
                  key={p}
                  onClick={() => handlePhaseClick(p)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 3,
                    padding: "8px 2px",
                    borderRadius: 8,
                    border: isActive
                      ? "1.5px solid rgba(142,152,248,0.6)"
                      : "1px solid rgba(255,255,255,0.08)",
                    background: isActive
                      ? "rgba(142,152,248,0.15)"
                      : "rgba(255,255,255,0.03)",
                    color: isActive ? "#8e98f8" : "#e2e6f5",
                    cursor: "pointer",
                    fontSize: 10,
                    fontWeight: isActive ? 600 : 400,
                    transition: "all 0.15s ease",
                  }}
                >
                  <span style={{ fontSize: 16 }}>{meta.emoji}</span>
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>

          {/* Hour Slider */}
          <div style={{ marginBottom: 14 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 11,
                opacity: 0.5,
                marginBottom: 6,
              }}
            >
              <span>Hour Scrubber</span>
              <span>{formatHour(timeInfo.hour)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="23.99"
              step="0.25"
              value={timeInfo.hour}
              onChange={handleSliderChange}
              style={{
                width: "100%",
                accentColor: "#8e98f8",
                height: 6,
                cursor: "pointer",
              }}
            />
            {/* Phase markers */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 9,
                opacity: 0.35,
                marginTop: 4,
              }}
            >
              <span>12 AM</span>
              <span>6 AM</span>
              <span>12 PM</span>
              <span>6 PM</span>
              <span>12 AM</span>
            </div>
          </div>

          {/* Reset Button */}
          {isOverriding && (
            <button
              onClick={handleReset}
              style={{
                width: "100%",
                padding: "8px 0",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.05)",
                color: "#e2e6f5",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 500,
                transition: "background 0.15s ease",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.background =
                  "rgba(255,255,255,0.1)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.background =
                  "rgba(255,255,255,0.05)";
              }}
            >
              ↩ Reset to Live Time
            </button>
          )}
        </div>
      )}
    </div>
  );
}
