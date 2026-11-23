"use client";

import React from "react";
import {
  Monitor,
  Tablet,
  Smartphone,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Undo2,
  Redo2,
  Sparkles,
  Layers,
} from "lucide-react";
import { StructuredDesignConcept } from "@/types/concept";
import { PreviewThemeProvider } from "./PreviewThemeProvider";
import { HeaderSection } from "./registry/HeaderSection";
import { NavigationSidebar } from "./registry/NavigationSidebar";
import { MetricCard } from "./registry/MetricCard";
import { DataTable } from "./registry/DataTable";
import { DataVisualization } from "./registry/DataVisualization";
import { FormControls } from "./registry/FormControls";
import { componentRegistry } from "./registry/ComponentRegistry";
import { useWorkspace, ViewportMode } from "./WorkspaceContext";
import { cn } from "@/lib/utils";

/**
 * Selectable wrapper: wraps a preview component and provides click-to-select
 * with a visible selection outline.
 */
function SelectableComponent({
  layerId,
  children,
  className,
}: {
  layerId: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { selectedLayerId, selectLayer, visibilityMap } = useWorkspace();
  const isSelected = selectedLayerId === layerId;
  const isVisible = visibilityMap[layerId] !== undefined ? visibilityMap[layerId] : true;

  if (!isVisible) return null;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        selectLayer(layerId);
      }}
      className={cn(
        "relative cursor-pointer transition-all duration-150",
        isSelected && "ring-2 ring-[#FF4F00] ring-offset-1 rounded-md",
        className
      )}
      role="button"
      tabIndex={0}
      aria-label={`Select ${layerId}`}
      aria-pressed={isSelected}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectLayer(layerId);
        }
      }}
    >
      {children}
      {isSelected && (
        <div className="absolute -top-1 -left-1 px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-[#FF4F00] text-white z-10 pointer-events-none">
          SELECTED
        </div>
      )}
    </div>
  );
}

interface PreviewRendererProps {
  concept: StructuredDesignConcept;
  className?: string;
}

export function PreviewRenderer({ concept, className }: PreviewRendererProps) {
  const ws = useWorkspace();

  const viewportWidths: Record<ViewportMode, string> = {
    desktop: "w-full",
    tablet: "w-[768px] mx-auto",
    mobile: "w-[375px] mx-auto",
  };

  const viewportLabels: Record<ViewportMode, string> = {
    desktop: "100%",
    tablet: "768px",
    mobile: "375px",
  };

  const ZOOM_MIN = 0.5;
  const ZOOM_MAX = 2.0;
  const ZOOM_STEP = 0.1;

  const handleZoomIn = () => ws.setZoomLevel(Math.min(ws.zoomLevel + ZOOM_STEP, ZOOM_MAX));
  const handleZoomOut = () => ws.setZoomLevel(Math.max(ws.zoomLevel - ZOOM_STEP, ZOOM_MIN));
  const handleZoomReset = () => ws.setZoomLevel(1);

  return (
    <div
      className={cn(
        "flex flex-col",
        ws.isFullscreen && "fixed inset-0 z-50 bg-warm-50",
        className
      )}
    >
      {/* ── Toolbar ────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-t-lg bg-warm-100 border border-charcoal-200">
        <div className="flex items-center space-x-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-charcoal-600 font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
            <span>Live Themed Canvas</span>
          </span>

          {/* Unsaved indicator */}
          {ws.isDirty && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-orange-soft text-brand-orange border border-brand-orange-border font-semibold animate-pulse">
              ● UNSAVED
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Undo / Redo */}
          <div className="inline-flex rounded-md border border-charcoal-200 bg-warm-white p-0.5 shadow-subtle">
            <button
              type="button"
              onClick={ws.undo}
              disabled={!ws.canUndo}
              className={cn(
                "px-1.5 py-1 rounded text-xs font-mono flex items-center gap-1 transition-colors",
                ws.canUndo ? "text-charcoal-600 hover:text-charcoal-900 hover:bg-warm-100" : "text-charcoal-300 cursor-not-allowed"
              )}
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={ws.redo}
              disabled={!ws.canRedo}
              className={cn(
                "px-1.5 py-1 rounded text-xs font-mono flex items-center gap-1 transition-colors",
                ws.canRedo ? "text-charcoal-600 hover:text-charcoal-900 hover:bg-warm-100" : "text-charcoal-300 cursor-not-allowed"
              )}
              title="Redo (Ctrl+Shift+Z)"
              aria-label="Redo"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={ws.resetToOriginal}
              disabled={!ws.isDirty}
              className={cn(
                "px-1.5 py-1 rounded text-xs font-mono flex items-center gap-1 transition-colors",
                ws.isDirty ? "text-charcoal-600 hover:text-brand-orange hover:bg-warm-100" : "text-charcoal-300 cursor-not-allowed"
              )}
              title="Reset to Original"
              aria-label="Reset to original specification"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Viewport Switcher */}
          <div className="inline-flex rounded-md border border-charcoal-200 bg-warm-white p-0.5 shadow-subtle">
            {(["desktop", "tablet", "mobile"] as const).map((mode) => {
              const Icon = mode === "desktop" ? Monitor : mode === "tablet" ? Tablet : Smartphone;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => ws.setViewport(mode)}
                  className={cn(
                    "px-2 py-1 rounded text-xs font-mono flex items-center gap-1.5 transition-colors",
                    ws.viewport === mode
                      ? "bg-charcoal-900 text-warm-50 shadow-subtle"
                      : "text-charcoal-600 hover:text-charcoal-900"
                  )}
                  title={`${mode.charAt(0).toUpperCase() + mode.slice(1)} (${viewportLabels[mode]})`}
                  aria-label={`${mode} viewport`}
                  aria-pressed={ws.viewport === mode}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline capitalize">{mode}</span>
                </button>
              );
            })}
          </div>

          {/* Zoom Controls */}
          <div className="inline-flex items-center rounded-md border border-charcoal-200 bg-warm-white p-0.5 shadow-subtle gap-0.5">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={ws.zoomLevel <= ZOOM_MIN}
              className="px-1.5 py-1 rounded text-xs transition-colors text-charcoal-600 hover:text-charcoal-900 hover:bg-warm-100 disabled:text-charcoal-300 disabled:cursor-not-allowed"
              title="Zoom out"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleZoomReset}
              className="px-1.5 py-1 text-[10px] font-mono text-charcoal-600 hover:text-charcoal-900 min-w-[40px] text-center"
              title="Reset zoom"
              aria-label="Reset zoom"
            >
              {Math.round(ws.zoomLevel * 100)}%
            </button>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={ws.zoomLevel >= ZOOM_MAX}
              className="px-1.5 py-1 rounded text-xs transition-colors text-charcoal-600 hover:text-charcoal-900 hover:bg-warm-100 disabled:text-charcoal-300 disabled:cursor-not-allowed"
              title="Zoom in"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={ws.toggleFullscreen}
            className="px-1.5 py-1 rounded border border-charcoal-200 bg-warm-white text-charcoal-600 hover:text-charcoal-900 hover:bg-warm-100 transition-colors shadow-subtle"
            title={ws.isFullscreen ? "Exit fullscreen (Esc)" : "Fullscreen"}
            aria-label={ws.isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {ws.isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* ── Canvas Frame ───────────────────────────────────────────────────── */}
      <div
        className="rounded-b-xl border border-t-0 border-charcoal-300 bg-charcoal-950/5 p-2 sm:p-4 overflow-auto shadow-card flex-1"
        onClick={() => ws.selectLayer(null)}
      >
        <div
          className={cn(
            "transition-all duration-300 overflow-hidden shadow-2xl rounded-lg border",
            viewportWidths[ws.viewport]
          )}
          style={{
            borderColor: "rgba(24, 24, 22, 0.15)",
            transform: `scale(${ws.zoomLevel})`,
            transformOrigin: "top center",
          }}
        >
          <PreviewThemeProvider concept={concept}>
            <div className="min-h-[580px] flex flex-col justify-between select-none">
              {/* Header */}
              <SelectableComponent layerId="layer-header">
                <HeaderSection />
              </SelectableComponent>

              {/* Main Workspace */}
              <div className="flex-1 flex min-h-[520px]">
                {/* Sidebar */}
                {ws.viewport !== "mobile" && (
                  <SelectableComponent layerId="layer-sidebar">
                    <NavigationSidebar />
                  </SelectableComponent>
                )}

                {/* Content */}
                <main className="flex-1 p-4 sm:p-5 space-y-4 overflow-y-auto">
                  {/* KPI Metric Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <SelectableComponent layerId="layer-metric-1">
                    <MetricCard {...ws.metricProps["layer-metric-1"]} />
                   
                    </SelectableComponent>
                    <SelectableComponent layerId="layer-metric-2">
                    <MetricCard {...ws.metricProps["layer-metric-2"]} />

                    </SelectableComponent>
                    <SelectableComponent layerId="layer-metric-3">
                    <MetricCard {...ws.metricProps["layer-metric-3"]} />

                    </SelectableComponent>
                  </div>

                  {/* Chart & Controls */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                    <div className="lg:col-span-7">
                      <SelectableComponent layerId="layer-chart">
                        <DataVisualization
                          title={`${concept.brandIdentity.name} Signal Matrix`}
                          subtitle={`Dynamic real-time stream formatted in ${concept.typography.monoFont}`}
                        />
                      </SelectableComponent>
                    </div>
                    <div className="lg:col-span-5">
                      <SelectableComponent layerId="layer-controls">
                        <FormControls />
                      </SelectableComponent>
                    </div>
                  </div>

                  {/* Data Table */}
                  <SelectableComponent layerId="layer-table">
                    <DataTable />
                  </SelectableComponent>

                  {/* Dynamic Components */}
                  {concept.components.length > 0 && (
                    <div className="pt-2 space-y-2">
                      <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase tracking-wider text-charcoal-400">
                        <Layers className="w-3 h-3 text-brand-orange" />
                        <span>Registered Component Instances</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {concept.components.map((comp) => {
                          const ResolvedComp = componentRegistry.resolve(comp);
                          return (
                            <SelectableComponent key={comp.id} layerId={`layer-comp-${comp.id}`}>
                              <ResolvedComp spec={comp} />
                            </SelectableComponent>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </main>
              </div>

              {/* Footer */}
              <footer
                className="py-2 px-4 border-t text-[10px] font-mono flex items-center justify-between"
                style={{
                  backgroundColor: "var(--cp-surface)",
                  borderColor: "var(--cp-border-subtle)",
                  color: "var(--cp-secondary)",
                }}
              >
                <span>
                  Viewport: {ws.viewport.toUpperCase()} &bull; Columns:{" "}
                  {concept.layout.gridColumns} &bull; Zoom: {Math.round(ws.zoomLevel * 100)}%
                </span>
                <span>
                  Aesthetic Tone: {concept.designDirection.spatialDensity.toUpperCase()}
                </span>
              </footer>
            </div>
          </PreviewThemeProvider>
        </div>
      </div>
    </div>
  );
}
