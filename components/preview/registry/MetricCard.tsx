"use client";

import React from "react";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { usePreviewTheme } from "../PreviewThemeProvider";

interface MetricCardProps {
  title?: string;
  value?: string;
  change?: string;
  sublabel?: string;
  showSparkline?: boolean;
}

export function MetricCard({
  title = "Telemetry Index",
  value = "94.8%",
  change = "+4.2%",
  sublabel = "vs baseline average",
  showSparkline = true,
}: MetricCardProps) {
  const { density } = usePreviewTheme();

  return (
    <div
      className="border shadow-sm flex flex-col justify-between transition-all"
      style={{
        backgroundColor: "var(--cp-surface)",
        borderColor: "var(--cp-border)",
        borderRadius: "var(--cp-radius)",
        padding: density === "compact" ? "12px" : "16px",
      }}
    >
      <div className="flex items-center justify-between">
        <span
          className="text-[11px] font-mono uppercase tracking-wider font-medium"
          style={{ color: "var(--cp-secondary)" }}
        >
          {title}
        </span>
        <span
          className="inline-flex items-center gap-0.5 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded"
          style={{
            backgroundColor: "rgba(5, 150, 105, 0.1)",
            color: "var(--cp-success)",
          }}
        >
          <TrendingUp className="w-3 h-3" />
          <span>{change}</span>
        </span>
      </div>

      <div className="my-2 flex items-baseline justify-between">
        <div
          className="text-2xl font-bold tracking-tight"
          style={{
            fontFamily: "var(--cp-font-heading)",
            color: "var(--cp-primary)",
          }}
        >
          {value}
        </div>

        {showSparkline && (
          <svg className="w-16 h-6 overflow-visible" viewBox="0 0 64 24">
            <path
              d="M 0 18 Q 16 22, 28 12 T 48 8 T 64 2"
              fill="none"
              stroke="var(--cp-accent)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>

      <div
        className="text-[11px] font-sans flex items-center justify-between"
        style={{ color: "var(--cp-secondary)" }}
      >
        <span>{sublabel}</span>
        <ArrowUpRight
          className="w-3 h-3"
          style={{ color: "var(--cp-secondary)" }}
        />
      </div>
    </div>
  );
}
