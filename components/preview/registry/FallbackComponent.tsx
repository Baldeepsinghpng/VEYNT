"use client";

import React from "react";
import { HelpCircle } from "lucide-react";
import { UIComponentSpec } from "@/types/concept";
import { usePreviewTheme } from "../PreviewThemeProvider";

interface FallbackComponentProps {
  spec: UIComponentSpec;
}

export function FallbackComponent({ spec }: FallbackComponentProps) {
  const { density } = usePreviewTheme();

  return (
    <div
      className="border border-dashed p-4 space-y-2.5 transition-all"
      style={{
        backgroundColor: "var(--cp-surface)",
        borderColor: "var(--cp-border)",
        borderRadius: "var(--cp-radius)",
        padding: density === "compact" ? "10px" : "16px",
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <HelpCircle
            className="w-4 h-4"
            style={{ color: "var(--cp-accent)" }}
          />
          <span
            className="text-xs font-mono font-semibold"
            style={{ color: "var(--cp-primary)" }}
          >
            &lt;{spec.name} /&gt;
          </span>
        </div>
        <span
          className="text-[10px] font-mono px-1.5 py-0.5 rounded border uppercase"
          style={{
            borderColor: "var(--cp-border)",
            color: "var(--cp-secondary)",
          }}
        >
          {spec.category || "custom-atom"}
        </span>
      </div>

      <p
        className="text-xs font-sans leading-relaxed"
        style={{ color: "var(--cp-secondary)" }}
      >
        {spec.description}
      </p>

      {/* Property inspect pill */}
      <div
        className="text-[10px] font-mono p-2 rounded border"
        style={{
          backgroundColor: "var(--cp-bg)",
          borderColor: "var(--cp-border-subtle)",
          color: "var(--cp-secondary)",
        }}
      >
        <span className="font-semibold" style={{ color: "var(--cp-primary)" }}>
          Layout Rule:
        </span>{" "}
        {spec.layoutGuidance || "Default responsive container placement"}
      </div>
    </div>
  );
}
