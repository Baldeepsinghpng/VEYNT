"use client";

import React, { useState } from "react";
import {
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { StructuredDesignConcept } from "@/types/concept";
import { Project } from "@/types/project";
import { WorkspaceProvider, useWorkspace } from "./WorkspaceContext";
import { PreviewRenderer } from "./PreviewRenderer";
import { LayerNavigator } from "./LayerNavigator";
import { PropertiesInspector } from "./PropertiesInspector";
import { cn } from "@/lib/utils";

// ── Inner workspace (must be inside WorkspaceProvider) ─────────────────────────

interface InnerWorkspaceProps {
  projects: Project[];
  selectedProjectId: string;
  onProjectIdChange: (id: string) => void;
  onSaveToProject: (projectId: string, concept: StructuredDesignConcept) => Promise<boolean>;
  isSaving: boolean;
  saveSuccess: boolean;
  saveError: string | null;
}

function InnerWorkspace({
  projects,
  selectedProjectId,
  onProjectIdChange,
  onSaveToProject,
  isSaving,
  saveSuccess,
  saveError,
}: InnerWorkspaceProps) {
  const ws = useWorkspace();
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);

  const handleSave = async () => {
    const success = await onSaveToProject(selectedProjectId, ws.concept);
    if (success) {
      ws.markSaved();
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border border-charcoal-200 bg-warm-white shadow-subtle overflow-hidden",
        ws.isFullscreen && "fixed inset-0 z-50 rounded-none border-0"
      )}
    >
      {/* ── Top Save Bar ─────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-charcoal-200 bg-warm-50/80">
        <div className="flex items-center gap-2">
          {/* Left panel toggle */}
          <button
            type="button"
            onClick={() => setLeftPanelOpen(!leftPanelOpen)}
            className="p-1 rounded hover:bg-warm-100 text-charcoal-500 hover:text-charcoal-900 transition-colors hidden md:block"
            title={leftPanelOpen ? "Hide layers" : "Show layers"}
            aria-label={leftPanelOpen ? "Hide layer navigator" : "Show layer navigator"}
          >
            {leftPanelOpen ? (
              <PanelLeftClose className="w-4 h-4" />
            ) : (
              <PanelLeftOpen className="w-4 h-4" />
            )}
          </button>

          <span className="text-[11px] font-mono uppercase tracking-wider text-charcoal-600 font-semibold">
            Design Workspace
          </span>

          {ws.isDirty && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-orange-soft text-brand-orange border border-brand-orange-border font-semibold">
              ● UNSAVED CHANGES
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Project selector */}
          <select
            value={selectedProjectId}
            onChange={(e) => onProjectIdChange(e.target.value)}
            className="bg-warm-white border border-charcoal-200 rounded-md py-1 px-2.5 text-xs text-charcoal-800 focus:outline-none focus:border-charcoal-400 cursor-pointer shadow-subtle"
            aria-label="Select project to save to"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                Save to: {p.title}
              </option>
            ))}
          </select>

          {/* Save Button */}
          <button
            type="button"
            disabled={isSaving || !selectedProjectId}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-charcoal-900 text-warm-50 hover:bg-charcoal-800 transition-colors shadow-subtle disabled:opacity-50"
            aria-label="Save specification to project"
          >
            <Save className="w-3.5 h-3.5 text-brand-orange" />
            <span>{isSaving ? "Saving..." : "Save"}</span>
          </button>

          {/* Right panel toggle */}
          <button
            type="button"
            onClick={() => setRightPanelOpen(!rightPanelOpen)}
            className="p-1 rounded hover:bg-warm-100 text-charcoal-500 hover:text-charcoal-900 transition-colors hidden md:block"
            title={rightPanelOpen ? "Hide inspector" : "Show inspector"}
            aria-label={rightPanelOpen ? "Hide properties inspector" : "Show properties inspector"}
          >
            {rightPanelOpen ? (
              <PanelRightClose className="w-4 h-4" />
            ) : (
              <PanelRightOpen className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* ── Save feedback banners ────────────────────────────────────────────── */}
      {saveSuccess && (
        <div className="mx-4 mt-2 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
          <span>Specification saved successfully.</span>
        </div>
      )}
      {saveError && (
        <div className="mx-4 mt-2 p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
          <span>{saveError}</span>
        </div>
      )}

      {/* ── Three-Pane Layout ────────────────────────────────────────────────── */}
      <div className="flex flex-1 min-h-[600px] overflow-hidden">
        {/* Left: Layer Navigator */}
        {leftPanelOpen && (
          <LayerNavigator
            layers={ws.layers}
            selectedLayerId={ws.selectedLayerId}
            onSelectLayer={ws.selectLayer}
            onToggleVisibility={ws.toggleLayerVisibility}
            className="w-56 flex-shrink-0 hidden md:flex"
          />
        )}

        {/* Center: Preview Canvas */}
        <div className="flex-1 min-w-0 overflow-auto bg-warm-50/30 p-2">
          <PreviewRenderer concept={ws.concept} />
        </div>

        {/* Right: Properties Inspector */}
        {rightPanelOpen && (
          <PropertiesInspector className="w-64 flex-shrink-0 hidden md:block" />
        )}
      </div>
    </div>
  );
}

// ── Public DesignWorkspace component ───────────────────────────────────────────

interface DesignWorkspaceProps {
  concept: StructuredDesignConcept;
  projects: Project[];
  onSaveToProject: (projectId: string, concept: StructuredDesignConcept) => Promise<boolean>;
  isSaving: boolean;
  savedProjectId: string | null;
}

export function DesignWorkspace({
  concept,
  projects,
  onSaveToProject,
  isSaving,
  savedProjectId,
}: DesignWorkspaceProps) {
  const [selectedProjectId, setSelectedProjectId] = useState(
    projects[0]?.id || ""
  );
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const handleSave = async (projectId: string, editedConcept: StructuredDesignConcept): Promise<boolean> => {
    setSaveSuccess(false);
    setSaveError(null);
    try {
      const result = await onSaveToProject(projectId, editedConcept);
      if (result) {
        setSaveSuccess(true);
        // Clear success after 4 seconds
        setTimeout(() => setSaveSuccess(false), 4000);
      }
      return result;
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Save failed");
      return false;
    }
  };

  return (
    <WorkspaceProvider initialConcept={concept}>
      <InnerWorkspace
        projects={projects}
        selectedProjectId={selectedProjectId}
        onProjectIdChange={setSelectedProjectId}
        onSaveToProject={handleSave}
        isSaving={isSaving}
        saveSuccess={saveSuccess}
        saveError={saveError}
      />
    </WorkspaceProvider>
  );
}
