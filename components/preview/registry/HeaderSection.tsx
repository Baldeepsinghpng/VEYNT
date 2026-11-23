"use client";

import React from "react";
import { Search, Bell, Plus } from "lucide-react";
import { usePreviewTheme } from "../PreviewThemeProvider";

export function HeaderSection() {
  const { concept, density } = usePreviewTheme();

  return (
    <header
      className="border-b flex items-center justify-between px-4"
      style={{
        backgroundColor: "var(--cp-surface)",
        borderColor: "var(--cp-border)",
        height: density === "compact" ? "48px" : "56px",
      }}
    >
      {/* Brand Mark */}
      <div className="flex items-center space-x-3">
        <span
          className="h-6 w-6 rounded flex items-center justify-center font-mono font-bold text-xs"
          style={{
            backgroundColor: "var(--cp-accent)",
            color: "#FFFFFF",
          }}
        >
          {concept.brandIdentity.name.charAt(0) || "F"}
        </span>
        <div className="flex flex-col">
          <span
            className="text-xs font-semibold tracking-tight leading-tight"
            style={{
              fontFamily: "var(--cp-font-heading)",
              color: "var(--cp-primary)",
            }}
          >
            {concept.brandIdentity.name}
          </span>
          <span
            className="text-[9px] font-mono leading-tight truncate max-w-[180px]"
            style={{ color: "var(--cp-secondary)" }}
          >
            {concept.brandIdentity.tagline}
          </span>
        </div>
      </div>

      {/* Center Search Pill */}
      <div className="hidden sm:flex items-center space-x-2 px-3 py-1 rounded border text-xs w-64"
        style={{
          backgroundColor: "var(--cp-bg)",
          borderColor: "var(--cp-border)",
          color: "var(--cp-secondary)",
        }}
      >
        <Search className="w-3.5 h-3.5" />
        <span className="text-[11px] font-mono">Quick search (Cmd+K)...</span>
      </div>

      {/* Right Actions */}
      <div className="flex items-center space-x-2.5">
        <button
          type="button"
          className="p-1.5 rounded border"
          style={{
            borderColor: "var(--cp-border)",
            color: "var(--cp-secondary)",
          }}
          aria-label="Notifications"
        >
          <Bell className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1 px-3 py-1 rounded text-xs font-medium font-sans shadow-sm"
          style={{
            backgroundColor: "var(--cp-primary)",
            color: "var(--cp-surface)",
          }}
        >
          <Plus className="w-3.5 h-3.5" style={{ color: "var(--cp-accent)" }} />
          <span>New Entry</span>
        </button>

        {/* Avatar */}
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-semibold border"
          style={{
            backgroundColor: "var(--cp-bg)",
            borderColor: "var(--cp-border)",
            color: "var(--cp-primary)",
          }}
        >
          OP
        </div>
      </div>
    </header>
  );
}
