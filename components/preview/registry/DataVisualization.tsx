"use client";

import React from "react";
import { usePreviewTheme } from "../PreviewThemeProvider";

interface DataVisualizationProps {
  title?: string;
  subtitle?: string;
}

export function DataVisualization({
  title = "Real-Time Volatility Matrix",
  subtitle = "Dynamic frequency distribution across 12 node channels",
}: DataVisualizationProps) {
  const { density } = usePreviewTheme();

  // 12 data bars
  const bars = [40, 65, 85, 30, 95, 75, 45, 60, 88, 52, 70, 90];

  return (
    <div
      className="border shadow-sm space-y-3"
      style={{
        backgroundColor: "var(--cp-surface)",
        borderColor: "var(--cp-border)",
        borderRadius: "var(--cp-radius)",
        padding: density === "compact" ? "12px" : "16px",
      }}
    >
      <div className="flex items-center justify-between">
        <div>
          <h4
            className="text-xs font-semibold"
            style={{
              fontFamily: "var(--cp-font-heading)",
              color: "var(--cp-primary)",
            }}
          >
            {title}
          </h4>
          <p
            className="text-[11px] font-sans"
            style={{ color: "var(--cp-secondary)" }}
          >
            {subtitle}
          </p>
        </div>
        <span
          className="text-[10px] font-mono px-1.5 py-0.5 rounded border"
          style={{
            borderColor: "var(--cp-border)",
            color: "var(--cp-accent)",
          }}
        >
          LIVE STREAM
        </span>
      </div>

      {/* SVG Bar Chart Spectrum */}
      <div className="h-20 w-full flex items-end gap-1.5 pt-2">
        {bars.map((height, i) => (
          <div
            key={i}
            className="flex-1 flex flex-col items-center gap-1 group"
          >
            <div
              className="w-full rounded-t transition-all group-hover:opacity-80"
              style={{
                height: `${height}%`,
                backgroundColor:
                  i === 4 || i === 8
                    ? "var(--cp-accent)"
                    : "rgba(24, 24, 22, 0.15)",
              }}
            />
          </div>
        ))}
      </div>

      <div
        className="flex items-center justify-between text-[10px] font-mono pt-1 border-t"
        style={{
          borderColor: "var(--cp-border-subtle)",
          color: "var(--cp-secondary)",
        }}
      >
        <span>Ch 01 &rarr; Ch 12</span>
        <span>Peak: 96.4 dB / 0.12ms</span>
      </div>
    </div>
  );
}
