import React from "react";
import { UIComponentSpec } from "@/types/concept";
import { MetricCard } from "./MetricCard";
import { DataTable } from "./DataTable";
import { DataVisualization } from "./DataVisualization";
import { HeaderSection } from "./HeaderSection";
import { NavigationSidebar } from "./NavigationSidebar";
import { FormControls } from "./FormControls";
import { FallbackComponent } from "./FallbackComponent";

export type ComponentRenderer = (props: {
  spec: UIComponentSpec;
  key?: string | number;
}) => React.ReactElement;

/**
 * Registry mapping generated UI component specifications to real, interactive React components.
 * Extensible for future component types without architectural rewrites.
 */
class ComponentRegistryService {
  private registry = new Map<string, React.ComponentType<any>>();

  constructor() {
    // Explicit name mappings
    this.register("metrictelemetrystrip", MetricCard);
    this.register("interactiveentityledger", DataTable);
    this.register("tokeninspectordock", FormControls);
    this.register("orderbookladder", DataTable);
    this.register("executionledger", DataTable);
    this.register("polarsoundstage", DataVisualization);
    this.register("decibelfrequencyladder", DataVisualization);
    this.register("circularityindexcard", MetricCard);
    this.register("materialcompositiontable", DataTable);
    this.register("asymmetricalgallery", DataVisualization);
    this.register("axonometricblueprintviewer", DataVisualization);

    // Category fallbacks
    this.register("category:data-display", MetricCard);
    this.register("category:card", DataTable);
    this.register("category:navigation", NavigationSidebar);
    this.register("category:input", FormControls);
    this.register("category:feedback", DataVisualization);
  }

  register(key: string, component: React.ComponentType<any>) {
    this.registry.set(key.toLowerCase(), component);
  }

  resolve(spec: UIComponentSpec): React.ComponentType<any> {
    const normalizedName = spec.name.toLowerCase().replace(/[^a-z0-9]/g, "");

    // 1. Direct name match
    if (this.registry.has(normalizedName)) {
      return this.registry.get(normalizedName)!;
    }

    // 2. Keyword heuristic matches
    if (
      normalizedName.includes("metric") ||
      normalizedName.includes("kpi") ||
      normalizedName.includes("telemetry") ||
      normalizedName.includes("card")
    ) {
      return MetricCard;
    }

    if (
      normalizedName.includes("table") ||
      normalizedName.includes("ledger") ||
      normalizedName.includes("list") ||
      normalizedName.includes("grid")
    ) {
      return DataTable;
    }

    if (
      normalizedName.includes("chart") ||
      normalizedName.includes("graph") ||
      normalizedName.includes("visual") ||
      normalizedName.includes("frequency")
    ) {
      return DataVisualization;
    }

    // 3. Category match
    const categoryKey = `category:${spec.category.toLowerCase()}`;
    if (this.registry.has(categoryKey)) {
      return this.registry.get(categoryKey)!;
    }

    // 4. Safe fallback for unsupported/unknown component specifications
    return FallbackComponent;
  }
}

export const componentRegistry = new ComponentRegistryService();
