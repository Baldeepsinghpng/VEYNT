"use client";

import React from "react";
import {
  Sliders,
  Sparkles,
  Layers,
  Eye,
  Type,
  Palette,
  X,
} from "lucide-react";
import { StructuredDesignConcept } from "@/types/concept";
import { WorkspaceLayer } from "./LayerNavigator";
import { useWorkspace } from "./WorkspaceContext";
import { cn } from "@/lib/utils";

interface PropertiesInspectorProps {
  className?: string;
}

export function PropertiesInspector({ className }: PropertiesInspectorProps) {
  const ws = useWorkspace();

  const selectedLayer = ws.layers.find((l) => l.id === ws.selectedLayerId) || null;
  const concept = ws.concept;

  // ── No layer selected → Global Design System Inspector ──────────────────────
  if (!selectedLayer) {
    return (
      <aside
        className={cn(
          "border-l border-charcoal-200 bg-warm-white p-4 overflow-y-auto text-xs space-y-5",
          className
        )}
      >
        <div className="flex items-center justify-between border-b border-charcoal-200 pb-3">
          <div className="flex items-center space-x-2 font-mono uppercase text-[10px] tracking-wider text-charcoal-600 font-semibold">
            <Sliders className="w-3.5 h-3.5 text-brand-orange" />
            <span>Global Inspector</span>
          </div>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-warm-100 text-charcoal-600">
            Concept Root
          </span>
        </div>

        {/* Brand Details */}
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-charcoal-500">
              Brand Title
            </label>
            <input
              type="text"
              value={concept.brandIdentity.name}
              onChange={(e) =>
                ws.updateConcept({
                  ...concept,
                  brandIdentity: { ...concept.brandIdentity, name: e.target.value },
                })
              }
              className="w-full p-2 bg-warm-50 border border-charcoal-200 rounded text-xs text-charcoal-900 focus:outline-none focus:border-brand-orange"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-charcoal-500">
              Tagline
            </label>
            <input
              type="text"
              value={concept.brandIdentity.tagline}
              onChange={(e) =>
                ws.updateConcept({
                  ...concept,
                  brandIdentity: { ...concept.brandIdentity, tagline: e.target.value },
                })
              }
              className="w-full p-2 bg-warm-50 border border-charcoal-200 rounded text-xs text-charcoal-900 focus:outline-none focus:border-brand-orange"
            />
          </div>
        </div>

        {/* Palette Accent Swatch */}
        <div className="space-y-2 pt-2 border-t border-charcoal-100">
          <label className="text-[10px] font-mono uppercase text-charcoal-500 flex items-center justify-between">
            <span>Primary Brand Accent</span>
            <span className="font-mono">{concept.palette.accent.hex}</span>
          </label>
          <div className="flex items-center space-x-2">
            <input
              type="color"
              value={concept.palette.accent.hex}
              onChange={(e) =>
                ws.updateConcept({
                  ...concept,
                  palette: {
                    ...concept.palette,
                    accent: { ...concept.palette.accent, hex: e.target.value },
                  },
                })
              }
              className="w-8 h-8 rounded border border-charcoal-200 cursor-pointer"
            />
            <div className="flex-1 flex gap-1.5">
              {["#FF4F00", "#E65100", "#181816", "#0D9488", "#2563EB"].map(
                (hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() =>
                      ws.updateConcept({
                        ...concept,
                        palette: {
                          ...concept.palette,
                          accent: { ...concept.palette.accent, hex },
                        },
                      })
                    }
                    className="h-6 w-6 rounded border border-charcoal-200 transition-transform hover:scale-105"
                    style={{ backgroundColor: hex }}
                    aria-label={`Set accent color to ${hex}`}
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* Density Controls */}
        <div className="space-y-1.5 pt-2 border-t border-charcoal-100">
          <label className="text-[10px] font-mono uppercase text-charcoal-500">
            Spatial Density
          </label>
          <div className="grid grid-cols-3 gap-1.5 font-mono text-xs">
            {(["compact", "balanced", "spacious"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() =>
                  ws.updateConcept({
                    ...concept,
                    designDirection: { ...concept.designDirection, spatialDensity: d },
                  })
                }
                className={cn(
                  "py-1.5 rounded border capitalize text-[11px] transition-colors",
                  concept.designDirection.spatialDensity === d
                    ? "bg-charcoal-900 text-warm-50 border-charcoal-900"
                    : "bg-warm-50 text-charcoal-700 border-charcoal-200 hover:bg-warm-100"
                )}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-lg bg-warm-100 text-[10px] text-charcoal-600 font-mono space-y-1">
          <div className="font-semibold text-charcoal-800">Direct Selection</div>
          <p className="font-sans leading-relaxed">
            Click any component on the canvas or in the layer navigator to inspect and edit its specific parameters.
          </p>
        </div>
      </aside>
    );
  }

  // ── Selected Layer Inspector ─────────────────────────────────────────────────

  // Resolve editable properties for the selected layer
  const getLayerEditableProps = (): Record<string, string | number | boolean> => {
    if (selectedLayer.id.startsWith("layer-comp-")) {
      const compId = selectedLayer.id.replace("layer-comp-", "");
      const comp = concept.components.find((c) => c.id === compId);
      return comp?.editableProps ? { ...comp.editableProps } : {};
    }
    // Static layers get category-appropriate defaults
    switch (selectedLayer.category) {
      case "metric":
        return { title: selectedLayer.name, value: "—", change: "+0%", showSparkline: true };
      case "chart":
        return { title: selectedLayer.name, subtitle: "Real-time visualization" };
      case "header":
        return { brandName: concept.brandIdentity.name, tagline: concept.brandIdentity.tagline };
      default:
        return { title: selectedLayer.name };
    }
  };

  const editableProps = getLayerEditableProps();

  return (
    <aside
      className={cn(
        "border-l border-charcoal-200 bg-warm-white p-4 overflow-y-auto text-xs space-y-5",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-charcoal-200 pb-3">
        <div className="space-y-0.5">
          <div className="flex items-center space-x-1.5 font-mono font-semibold text-charcoal-950 text-xs">
            <span className="text-brand-orange">&lt;</span>
            <span>{selectedLayer.name}</span>
            <span className="text-brand-orange">/&gt;</span>
          </div>
          <span className="text-[10px] font-mono uppercase text-charcoal-400">
            {selectedLayer.category} Layer
          </span>
        </div>
        <button
          type="button"
          onClick={() => ws.selectLayer(null)}
          className="p-1 rounded hover:bg-warm-100 text-charcoal-400 hover:text-charcoal-700"
          title="Deselect"
          aria-label="Deselect layer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Visibility Toggle */}
      <div className="flex items-center justify-between p-2.5 rounded bg-warm-50 border border-charcoal-200">
        <div className="flex items-center gap-2">
          <Eye className="w-3.5 h-3.5 text-charcoal-500" />
          <span className="text-xs text-charcoal-800">Visibility</span>
        </div>
        <button
          type="button"
          onClick={() => ws.toggleLayerVisibility(selectedLayer.id)}
          className={cn(
            "px-2 py-0.5 rounded text-[10px] font-mono font-semibold transition-colors",
            selectedLayer.isVisible
              ? "bg-emerald-100 text-emerald-800"
              : "bg-charcoal-200 text-charcoal-600"
          )}
          aria-label={selectedLayer.isVisible ? "Hide layer" : "Show layer"}
        >
          {selectedLayer.isVisible ? "VISIBLE" : "HIDDEN"}
        </button>
      </div>

      {/* Editable Properties */}
      <div className="space-y-3 pt-2 border-t border-charcoal-100">
        <div className="text-[10px] font-mono uppercase text-charcoal-400 flex items-center gap-1">
          <Sliders className="w-3 h-3 text-brand-orange" />
          <span>Editable Properties</span>
        </div>

        {Object.entries(editableProps).map(([key, val]) => (
          <div key={key} className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-charcoal-500">
              {key.replace(/([A-Z])/g, " $1").trim()}
            </label>
            {typeof val === "boolean" ? (
              <button
                type="button"
                onClick={() =>
                  ws.updateLayerProps(selectedLayer.id, key, !val)
                }
                className={cn(
                  "px-2.5 py-1 rounded text-xs font-mono font-medium",
                  val
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-charcoal-200 text-charcoal-600"
                )}
              >
                {String(val)}
              </button>
            ) : (
              <input
                type="text"
                value={String(val)}
                onChange={(e) =>
                  ws.updateLayerProps(selectedLayer.id, key, e.target.value)
                }
                className="w-full p-2 bg-warm-50 border border-charcoal-200 rounded text-xs text-charcoal-900 focus:outline-none focus:border-brand-orange"
              />
            )}
          </div>
        ))}
      </div>

      {/* Layer Actions */}
      <div className="pt-4 border-t border-charcoal-200 space-y-2">
        <button
          type="button"
          onClick={() => ws.selectLayer(null)}
          className="w-full py-1.5 px-3 rounded border border-charcoal-200 bg-warm-50 hover:bg-warm-100 text-charcoal-700 text-xs font-mono transition-colors"
        >
          Deselect Layer
        </button>
      </div>
    </aside>
  );
}
