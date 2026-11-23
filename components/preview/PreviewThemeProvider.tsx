"use client";

import React, { createContext, useContext } from "react";
import { StructuredDesignConcept } from "@/types/concept";

interface PreviewThemeContextType {
  concept: StructuredDesignConcept;
  density: "compact" | "balanced" | "spacious";
}

const PreviewThemeContext = createContext<PreviewThemeContextType | null>(null);

export function usePreviewTheme() {
  const context = useContext(PreviewThemeContext);
  if (!context) {
    throw new Error(
      "usePreviewTheme must be used within a PreviewThemeProvider"
    );
  }
  return context;
}

interface PreviewThemeProviderProps {
  concept: StructuredDesignConcept;
  children: React.ReactNode;
  className?: string;
}

export function PreviewThemeProvider({
  concept,
  children,
  className,
}: PreviewThemeProviderProps) {
  const density = concept.designDirection.spatialDensity || "balanced";
  const radius = density === "compact" ? "4px" : density === "spacious" ? "12px" : "8px";

  // Dynamic CSS variables derived directly from the concept's tokens
  const styleVariables = {
    "--cp-bg": concept.palette.background.hex,
    "--cp-surface": concept.palette.surface.hex,
    "--cp-primary": concept.palette.primary.hex,
    "--cp-secondary": concept.palette.secondary.hex,
    "--cp-accent": concept.palette.accent.hex,
    "--cp-border": "rgba(24, 24, 22, 0.12)",
    "--cp-border-subtle": "rgba(24, 24, 22, 0.06)",
    "--cp-radius": radius,
    "--cp-success": concept.palette.semantic.success,
    "--cp-warning": concept.palette.semantic.warning,
    "--cp-danger": concept.palette.semantic.danger,
    "--cp-info": concept.palette.semantic.info,
    "--cp-font-heading": concept.typography.headingFont,
    "--cp-font-body": concept.typography.bodyFont,
    "--cp-font-mono": concept.typography.monoFont,
  } as React.CSSProperties;

  return (
    <PreviewThemeContext.Provider value={{ concept, density }}>
      <div
        className={className}
        style={{
          ...styleVariables,
          backgroundColor: "var(--cp-bg)",
          color: "var(--cp-primary)",
          fontFamily: "var(--cp-font-body), sans-serif",
        }}
      >
        {children}
      </div>
    </PreviewThemeContext.Provider>
  );
}
