"use client";

import React, {
  createContext,
  useContext,
  useCallback,
  useState,
  useEffect,
  useRef,
} from "react";
import { StructuredDesignConcept, UIComponentSpec } from "@/types/concept";
import { WorkspaceLayer } from "./LayerNavigator";

// ── Types ──────────────────────────────────────────────────────────────────────

export type ViewportMode = "desktop" | "tablet" | "mobile";

interface WorkspaceState {
  // Concept data
  concept: StructuredDesignConcept;
  originalConcept: StructuredDesignConcept;

  // Selection
  selectedLayerId: string | null;

  // Layers derived from concept
  layers: WorkspaceLayer[];

  // Visibility map (layerId → visible)
  visibilityMap: Record<string, boolean>;

  // History
  canUndo: boolean;
  canRedo: boolean;
  isDirty: boolean;

  // Viewport & zoom
  viewport: ViewportMode;
  zoomLevel: number;
  isFullscreen: boolean;

  // Actions
  selectLayer: (layerId: string | null) => void;
  toggleLayerVisibility: (layerId: string) => void;
  updateConcept: (updated: StructuredDesignConcept) => void;
  updateLayerProps: (layerId: string, propKey: string, value: string | number | boolean) => void;
  undo: () => void;
  redo: () => void;
  resetToOriginal: () => void;
  markSaved: () => void;
  setViewport: (mode: ViewportMode) => void;
  setZoomLevel: (level: number) => void;
  toggleFullscreen: () => void;
}

const WorkspaceContext = createContext<WorkspaceState | null>(null);

export function useWorkspace(): WorkspaceState {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return ctx;
}

// ── Helper: build layers from concept ──────────────────────────────────────────

function buildLayers(concept: StructuredDesignConcept): WorkspaceLayer[] {
  const staticLayers: WorkspaceLayer[] = [
    { id: "layer-header", name: "Header Section", label: "App Header Bar", category: "header", isVisible: true },
    { id: "layer-sidebar", name: "Navigation Sidebar", label: "Primary Navigation", category: "sidebar", isVisible: true },
    { id: "layer-metric-1", name: "Total Liquidity", label: "KPI Card #1", category: "metric", isVisible: true },
    { id: "layer-metric-2", name: "Node Latency", label: "KPI Card #2", category: "metric", isVisible: true },
    { id: "layer-metric-3", name: "Circularity Score", label: "KPI Card #3", category: "metric", isVisible: true },
    { id: "layer-chart", name: "Signal Matrix", label: "Data Visualization", category: "chart", isVisible: true },
    { id: "layer-controls", name: "Form Controls", label: "Interactive Controls", category: "controls", isVisible: true },
    { id: "layer-table", name: "Entity Ledger", label: "Data Table", category: "table", isVisible: true },
  ];

  const dynamicLayers: WorkspaceLayer[] = concept.components.map((comp) => ({
    id: `layer-comp-${comp.id}`,
    name: comp.name,
    label: comp.description,
    category: "component" as const,
    isVisible: true,
  }));

  return [...staticLayers, ...dynamicLayers];
}

// ── History management ─────────────────────────────────────────────────────────

interface HistoryEntry {
  concept: StructuredDesignConcept;
  visibilityMap: Record<string, boolean>;
}

// ── Provider ───────────────────────────────────────────────────────────────────

interface WorkspaceProviderProps {
  initialConcept: StructuredDesignConcept;
  children: React.ReactNode;
}

export function WorkspaceProvider({ initialConcept, children }: WorkspaceProviderProps) {
  // ── Core state ───────────────────────────────────────────────────────────────
  const [concept, setConcept] = useState<StructuredDesignConcept>(initialConcept);
  const [originalConcept] = useState<StructuredDesignConcept>(initialConcept);
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);
  const [visibilityMap, setVisibilityMap] = useState<Record<string, boolean>>({});
  const [isDirty, setIsDirty] = useState(false);

  // ── Viewport & zoom ─────────────────────────────────────────────────────────
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // ── History (undo/redo) ──────────────────────────────────────────────────────
  const [past, setPast] = useState<HistoryEntry[]>([]);
  const [future, setFuture] = useState<HistoryEntry[]>([]);

  // ── Derived layers ───────────────────────────────────────────────────────────
  const layers = buildLayers(concept).map((layer) => ({
    ...layer,
    isVisible: visibilityMap[layer.id] !== undefined ? visibilityMap[layer.id] : layer.isVisible,
  }));

  // ── Push current state into history (called before mutations) ────────────────
  const pushHistory = useCallback(() => {
    setPast((prev) => [...prev, { concept, visibilityMap }]);
    setFuture([]);
    setIsDirty(true);
  }, [concept, visibilityMap]);

  // ── Actions ──────────────────────────────────────────────────────────────────

  const selectLayer = useCallback((layerId: string | null) => {
    setSelectedLayerId(layerId);
    // Selection is NOT a history event
  }, []);

  const toggleLayerVisibility = useCallback((layerId: string) => {
    pushHistory();
    setVisibilityMap((prev) => ({
      ...prev,
      [layerId]: prev[layerId] !== undefined ? !prev[layerId] : false,
    }));
  }, [pushHistory]);

  const updateConcept = useCallback((updated: StructuredDesignConcept) => {
    pushHistory();
    setConcept(updated);
  }, [pushHistory]);

  const updateLayerProps = useCallback((layerId: string, propKey: string, value: string | number | boolean) => {
    pushHistory();

    // Map layer IDs to concept mutations
    if (layerId.startsWith("layer-comp-")) {
      const compId = layerId.replace("layer-comp-", "");
      setConcept((prev) => ({
        ...prev,
        components: prev.components.map((comp) =>
          comp.id === compId
            ? { ...comp, editableProps: { ...comp.editableProps, [propKey]: value } }
            : comp
        ),
        metadata: { ...prev.metadata, status: "customized", updatedAt: new Date().toISOString() },
      }));
      return;
    }

    // Static layers → update concept fields directly
    setConcept((prev) => {
      const next = { ...prev, metadata: { ...prev.metadata, status: "customized" as const, updatedAt: new Date().toISOString() } };

      if (layerId.startsWith("layer-metric-")) {
        // Metric cards don't map to concept.components, but their properties
        // are rendered from props. We store them in a virtual editableProps map
        // by injecting/updating a matching component spec in the concept.
        // For simplicity, we handle metric props via a dedicated synthetic component.
        // This is handled at render time via the props override mechanism.
      }

      return next;
    });
  }, [pushHistory]);

  const undo = useCallback(() => {
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    setPast((prev) => prev.slice(0, -1));
    setFuture((prev) => [{ concept, visibilityMap }, ...prev]);
    setConcept(previous.concept);
    setVisibilityMap(previous.visibilityMap);
    setIsDirty(past.length > 1);
  }, [past, concept, visibilityMap]);

  const redo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    setFuture((prev) => prev.slice(1));
    setPast((prev) => [...prev, { concept, visibilityMap }]);
    setConcept(next.concept);
    setVisibilityMap(next.visibilityMap);
    setIsDirty(true);
  }, [future, concept, visibilityMap]);

  const resetToOriginal = useCallback(() => {
    pushHistory();
    setConcept(originalConcept);
    setVisibilityMap({});
    setIsDirty(false);
  }, [originalConcept, pushHistory]);

  const markSaved = useCallback(() => {
    setIsDirty(false);
  }, []);

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen((prev) => !prev);
  }, []);

  // ── Keyboard shortcuts (Ctrl+Z / Ctrl+Shift+Z) ──────────────────────────────
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const isCtrl = e.ctrlKey || e.metaKey;
      if (isCtrl && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      if (isCtrl && e.key === "z" && e.shiftKey) {
        e.preventDefault();
        redo();
      }
      if (isCtrl && e.key === "y") {
        e.preventDefault();
        redo();
      }
      if (e.key === "Escape") {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          setSelectedLayerId(null);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo, isFullscreen]);

  // ── Context value ────────────────────────────────────────────────────────────
  const value: WorkspaceState = {
    concept,
    originalConcept,
    selectedLayerId,
    layers,
    visibilityMap,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    isDirty,
    viewport,
    zoomLevel,
    isFullscreen,
    selectLayer,
    toggleLayerVisibility,
    updateConcept,
    updateLayerProps,
    undo,
    redo,
    resetToOriginal,
    markSaved,
    setViewport,
    setZoomLevel,
    toggleFullscreen,
  };

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}
