"use client";

import React, { useState } from "react";
import { LayoutDashboard, Layers, Activity, Sliders, Shield } from "lucide-react";
import { usePreviewTheme } from "../PreviewThemeProvider";

export function NavigationSidebar() {
  const { density } = usePreviewTheme();
  const [activeItem, setActiveItem] = useState("Telemetry");

  const items = [
    { label: "Telemetry", icon: LayoutDashboard, count: "12" },
    { label: "Entity Ledger", icon: Layers, count: "4" },
    { label: "Signals", icon: Activity },
    { label: "Parameters", icon: Sliders },
    { label: "Security & Audit", icon: Shield },
  ];

  return (
    <aside
      className="border-r flex flex-col justify-between p-3"
      style={{
        backgroundColor: "var(--cp-surface)",
        borderColor: "var(--cp-border)",
        width: density === "compact" ? "180px" : "210px",
      }}
    >
      <div className="space-y-3">
        <div
          className="text-[10px] font-mono uppercase tracking-wider px-2 font-medium"
          style={{ color: "var(--cp-secondary)" }}
        >
          Navigation
        </div>

        <nav className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.label;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setActiveItem(item.label)}
                className="w-full flex items-center justify-between px-2.5 py-1.5 rounded text-xs font-medium transition-colors text-left"
                style={{
                  backgroundColor: isActive ? "var(--cp-bg)" : "transparent",
                  color: isActive ? "var(--cp-primary)" : "var(--cp-secondary)",
                }}
              >
                <div className="flex items-center space-x-2">
                  <Icon
                    className="w-3.5 h-3.5"
                    style={{
                      color: isActive ? "var(--cp-accent)" : "var(--cp-secondary)",
                    }}
                  />
                  <span>{item.label}</span>
                </div>

                {item.count && (
                  <span
                    className="text-[10px] font-mono px-1 rounded"
                    style={{
                      backgroundColor: "rgba(24, 24, 22, 0.05)",
                      color: "var(--cp-secondary)",
                    }}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div
        className="p-2.5 rounded border text-[10px] font-mono space-y-1"
        style={{
          backgroundColor: "var(--cp-bg)",
          borderColor: "var(--cp-border-subtle)",
          color: "var(--cp-secondary)",
        }}
      >
        <div className="flex items-center justify-between">
          <span className="font-semibold" style={{ color: "var(--cp-primary)" }}>
            Engine Status
          </span>
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: "var(--cp-success)" }}
          />
        </div>
        <div>Sub-millisecond Latency</div>
      </div>
    </aside>
  );
}
