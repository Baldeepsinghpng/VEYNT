"use client";

import React from "react";
import {
  Layers,
  Eye,
  EyeOff,
  Layout,
  Table,
  BarChart2,
  Sliders,
  PanelLeft,
  Component,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface WorkspaceLayer {
  id: string;
  name: string;
  label: string;
  category: "header" | "sidebar" | "metric" | "chart" | "controls" | "table" | "component";
  isVisible: boolean;
}

interface LayerNavigatorProps {
  layers: WorkspaceLayer[];
  selectedLayerId: string | null;
  onSelectLayer: (layerId: string) => void;
  onToggleVisibility: (layerId: string) => void;
  className?: string;
}

const CATEGORY_ICONS = {
  header: Layout,
  sidebar: PanelLeft,
  metric: Layers,
  chart: BarChart2,
  controls: Sliders,
  table: Table,
  component: Component,
};

export function LayerNavigator({
  layers,
  selectedLayerId,
  onSelectLayer,
  onToggleVisibility,
  className,
}: LayerNavigatorProps) {
  return (
    <aside
      className={cn(
        "border-r border-charcoal-200 bg-warm-white flex flex-col justify-between overflow-hidden text-xs",
        className
      )}
    >
      <div className="flex flex-col h-full">
        {/* Layer Header */}
        <div className="p-3 border-b border-charcoal-200 bg-warm-50 flex items-center justify-between">
          <div className="flex items-center space-x-2 font-mono uppercase text-[10px] tracking-wider text-charcoal-600 font-semibold">
            <Layers className="w-3.5 h-3.5 text-brand-orange" />
            <span>Layer Hierarchy</span>
          </div>
          <span className="text-[10px] font-mono text-charcoal-400">
            {layers.filter((l) => l.isVisible).length}/{layers.length} Active
          </span>
        </div>

        {/* Layer Item List */}
        <div className="p-2 space-y-1 overflow-y-auto flex-1">
          {layers.map((layer) => {
            const Icon = CATEGORY_ICONS[layer.category] || Component;
            const isSelected = selectedLayerId === layer.id;

            return (
              <div
                key={layer.id}
                onClick={() => onSelectLayer(layer.id)}
                className={cn(
                  "group flex items-center justify-between px-2.5 py-2 rounded-md cursor-pointer transition-all border",
                  isSelected
                    ? "bg-charcoal-900 text-warm-50 border-charcoal-900 shadow-subtle"
                    : layer.isVisible
                    ? "bg-warm-50/50 hover:bg-warm-100 text-charcoal-800 border-charcoal-100"
                    : "opacity-45 bg-warm-100/40 text-charcoal-500 border-transparent"
                )}
              >
                <div className="flex items-center space-x-2 min-w-0">
                  <Icon
                    className={cn(
                      "w-3.5 h-3.5 flex-shrink-0",
                      isSelected ? "text-brand-orange" : "text-charcoal-500"
                    )}
                  />
                  <div className="truncate">
                    <div className="font-semibold text-[11px] truncate leading-tight">
                      {layer.name}
                    </div>
                    <div
                      className={cn(
                        "text-[9px] font-mono truncate",
                        isSelected ? "text-charcoal-300" : "text-charcoal-400"
                      )}
                    >
                      {layer.label}
                    </div>
                  </div>
                </div>

                {/* Visibility Eye Toggle */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleVisibility(layer.id);
                  }}
                  className={cn(
                    "p-1 rounded hover:bg-black/10 transition-colors ml-1.5 flex-shrink-0",
                    isSelected ? "text-warm-100" : "text-charcoal-400 hover:text-charcoal-700"
                  )}
                  title={layer.isVisible ? "Hide element" : "Show element"}
                  aria-label={layer.isVisible ? "Hide element" : "Show element"}
                >
                  {layer.isVisible ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5 text-charcoal-400" />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Navigation Info Footer */}
        <div className="p-2.5 border-t border-charcoal-200 bg-warm-50 text-[10px] font-mono text-charcoal-500 flex items-center justify-between">
          <span>Click to inspect layer</span>
          <span className="text-brand-orange font-medium">&bull; Select</span>
        </div>
      </div>
    </aside>
  );
}
