"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Layers,
  Type,
  Layout,
  Component,
  ShieldCheck,
  Save,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Sliders,
  Sparkles,
  Info,
  Monitor,
} from "lucide-react";
import { StructuredDesignConcept } from "@/types/concept";
import { Project } from "@/types/project";
import { DesignWorkspace } from "../preview/DesignWorkspace";
import { cn } from "@/lib/utils";

interface ConceptViewerProps {
  concept: StructuredDesignConcept;
  onUpdateConcept: (updated: StructuredDesignConcept) => void;
  projects: Project[];
  onSaveToProject: (projectId: string, conceptToSave?: StructuredDesignConcept) => Promise<boolean>;
  isSaving: boolean;
  savedProjectId: string | null;
}

export function ConceptViewer({
  concept,
  onUpdateConcept,
  projects,
  onSaveToProject,
  isSaving,
  savedProjectId,
}: ConceptViewerProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    projects[0]?.id || ""
  );
  const [activeTab, setActiveTab] = useState<
    "preview" | "tokens" | "typography" | "layout" | "components" | "ux"
  >("preview");
  const [isEditingBrand, setIsEditingBrand] = useState<boolean>(false);

  // Palette color mutation
  const handleColorChange = (
    key: "primary" | "secondary" | "accent" | "surface" | "background",
    hex: string
  ) => {
    onUpdateConcept({
      ...concept,
      palette: {
        ...concept.palette,
        [key]: {
          ...concept.palette[key],
          hex,
        },
      },
      metadata: {
        ...concept.metadata,
        status: "customized",
        updatedAt: new Date().toISOString(),
      },
    });
  };

  // Brand identity mutation
  const handleBrandChange = (
    field: "name" | "tagline" | "ethos",
    value: string
  ) => {
    onUpdateConcept({
      ...concept,
      brandIdentity: {
        ...concept.brandIdentity,
        [field]: value,
      },
      metadata: {
        ...concept.metadata,
        status: "customized",
        updatedAt: new Date().toISOString(),
      },
    });
  };

  // Component prop mutation
  const handleComponentPropChange = (
    compIndex: number,
    propKey: string,
    value: string | number | boolean
  ) => {
    const updatedComponents = [...concept.components];
    updatedComponents[compIndex] = {
      ...updatedComponents[compIndex],
      editableProps: {
        ...updatedComponents[compIndex].editableProps,
        [propKey]: value,
      },
    };

    onUpdateConcept({
      ...concept,
      components: updatedComponents,
      metadata: {
        ...concept.metadata,
        status: "customized",
        updatedAt: new Date().toISOString(),
      },
    });
  };

  const savedProject = projects.find((p) => p.id === savedProjectId);

  return (
    <div className="rounded-xl border border-charcoal-200 bg-warm-white shadow-subtle flex flex-col justify-between overflow-hidden">
      {/* Top Header: Brand Identity & Provenance */}
      <div className="p-5 sm:p-6 border-b border-charcoal-200 bg-warm-50/50 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span
              className={cn(
                "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider border",
                concept.metadata.isMock
                  ? "bg-brand-orange-soft text-brand-orange border-brand-orange-border"
                  : "bg-emerald-50 text-emerald-800 border-emerald-200"
              )}
            >
              <Sparkles className="w-3 h-3" />
              <span>
                {concept.metadata.isMock ? "DEMO MODE (MOCK ENGINE)" : "LIVE MODEL"}
              </span>
            </span>

            <span className="text-[11px] font-mono text-charcoal-500">
              {concept.metadata.version} &bull; {concept.metadata.modelIdentifier}
            </span>

            {concept.metadata.status === "customized" && (
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-warm-200 text-charcoal-700">
                Customized
              </span>
            )}
          </div>

          {/* Save to Project Controls */}
          <div className="flex items-center gap-2">
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="bg-warm-white border border-charcoal-200 rounded-md py-1 px-2.5 text-xs text-charcoal-800 focus:outline-none focus:border-charcoal-400 cursor-pointer shadow-subtle"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  Save to: {p.title}
                </option>
              ))}
            </select>

            <button
              type="button"
              disabled={isSaving || !selectedProjectId}
              onClick={() => onSaveToProject(selectedProjectId)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-charcoal-900 text-warm-50 hover:bg-charcoal-800 transition-colors shadow-subtle disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5 text-brand-orange" />
              <span>{isSaving ? "Saving..." : "Save to Project"}</span>
            </button>
          </div>
        </div>

        {/* Saved Success Banner */}
        {savedProjectId && savedProject && (
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>
                Specification successfully attached to{" "}
                <strong>{savedProject.title}</strong>.
              </span>
            </div>
            <Link
              href={`/projects/${savedProject.id}`}
              className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:text-emerald-950 underline"
            >
              <span>Open in Workspace</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        )}

        {/* Brand Name & Tagline (Editable) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            {isEditingBrand ? (
              <input
                type="text"
                value={concept.brandIdentity.name}
                onChange={(e) => handleBrandChange("name", e.target.value)}
                className="text-2xl font-semibold text-charcoal-950 bg-warm-white border border-brand-orange rounded px-2 py-0.5 tracking-tight"
              />
            ) : (
              <h1 className="text-2xl font-semibold text-charcoal-950 tracking-tight">
                {concept.brandIdentity.name}
              </h1>
            )}

            <button
              type="button"
              onClick={() => setIsEditingBrand(!isEditingBrand)}
              className="text-xs text-charcoal-500 hover:text-charcoal-900 inline-flex items-center gap-1 font-mono"
            >
              <Edit3 className="w-3 h-3 text-brand-orange" />
              <span>{isEditingBrand ? "Done" : "Edit Brand"}</span>
            </button>
          </div>

          {isEditingBrand ? (
            <input
              type="text"
              value={concept.brandIdentity.tagline}
              onChange={(e) => handleBrandChange("tagline", e.target.value)}
              className="w-full text-xs text-charcoal-600 bg-warm-white border border-brand-orange rounded px-2 py-1 font-mono"
            />
          ) : (
            <p className="text-xs font-mono text-charcoal-600">
              {concept.brandIdentity.tagline}
            </p>
          )}

          <p className="text-xs text-charcoal-600 leading-relaxed font-sans pt-1">
            {concept.designDirection.visualPhilosophy}
          </p>
        </div>

        {/* Provenance Disclosure Note */}
        <div className="flex items-start gap-2 pt-2 border-t border-charcoal-100 text-[11px] text-charcoal-500 font-mono">
          <Info className="w-3.5 h-3.5 text-brand-orange flex-shrink-0 mt-0.5" />
          <span>{concept.metadata.provenanceNote}</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center border-b border-charcoal-200 px-5 sm:px-6 bg-warm-100/60 overflow-x-auto">
        {[
          { id: "preview", label: "Live Interactive Sandbox", icon: Monitor },
          { id: "tokens", label: "Color Tokens", icon: Layers },
          { id: "typography", label: "Typography Scale", icon: Type },
          { id: "layout", label: "Layout & Grid", icon: Layout },
          { id: "components", label: "Component Specs", icon: Component },
          { id: "ux", label: "UX & Accessibility", icon: ShieldCheck },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setActiveTab(
                  tab.id as "preview" | "tokens" | "typography" | "layout" | "components" | "ux"
                )
              }
              className={cn(
                "flex items-center gap-2 py-3 px-3 text-xs font-medium border-b-2 transition-colors whitespace-nowrap",
                isActive
                  ? "border-brand-orange text-charcoal-950 font-semibold"
                  : "border-transparent text-charcoal-600 hover:text-charcoal-900"
              )}
            >
              <Icon
                className={cn(
                  "w-3.5 h-3.5",
                  isActive ? "text-brand-orange" : "text-charcoal-400"
                )}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Tab Content Body */}
      <div className="p-5 sm:p-6 space-y-6 flex-1 min-h-[420px]">
        {/* TAB 0: LIVE INTERACTIVE SANDBOX */}
        {activeTab === "preview" && (
          <div className="space-y-4 -mx-5 sm:-mx-6 -mb-6">
            <DesignWorkspace
              concept={concept}
              projects={projects}
              onSaveToProject={async (projectId, editedConcept) => {
                onUpdateConcept(editedConcept);
                return onSaveToProject(projectId, editedConcept);
              }}
              isSaving={isSaving}
              savedProjectId={savedProjectId}
            />
          </div>
        )}
        {/* TAB 1: COLOR TOKENS */}
        {activeTab === "tokens" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-charcoal-900">
                  Extracted Palette Tokens
                </h3>
                <p className="text-xs text-charcoal-500">
                  Click any hex code or swatch to customize the palette live.
                </p>
              </div>
              <span className="text-[10px] font-mono text-charcoal-400">
                WCAG AAA Calibrated
              </span>
            </div>

            {/* Core 5-Token Swatch Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-xs">
              {(
                [
                  "primary",
                  "secondary",
                  "accent",
                  "surface",
                  "background",
                ] as const
              ).map((key) => {
                const token = concept.palette[key];
                return (
                  <div
                    key={key}
                    className="p-3 rounded-lg border border-charcoal-200 bg-warm-50 space-y-2 hover:border-charcoal-400 transition-colors"
                  >
                    <div className="flex items-center justify-between text-[10px] uppercase text-charcoal-500">
                      <span>{key}</span>
                      <input
                        type="color"
                        value={token.hex}
                        onChange={(e) => handleColorChange(key, e.target.value)}
                        className="w-4 h-4 rounded cursor-pointer border border-charcoal-300"
                      />
                    </div>

                    <div
                      className="h-12 rounded-md border border-charcoal-200 shadow-subtle flex items-end p-1.5"
                      style={{ backgroundColor: token.hex }}
                    >
                      <span
                        className="text-[10px] font-bold px-1 rounded bg-black/40 text-white truncate"
                        title={token.hex}
                      >
                        {token.hex}
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <div className="font-semibold text-charcoal-800 text-[11px] truncate">
                        {token.name}
                      </div>
                      <div className="text-[10px] text-charcoal-500 leading-tight">
                        {token.role}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Semantic Feedback Tokens */}
            <div className="p-4 rounded-lg bg-warm-50 border border-charcoal-200 space-y-2">
              <h4 className="text-xs font-semibold text-charcoal-900 font-mono uppercase tracking-wider">
                Semantic State Tokens
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                {Object.entries(concept.palette.semantic).map(([state, hex]) => (
                  <div
                    key={state}
                    className="flex items-center space-x-2 p-2 rounded bg-white border border-charcoal-200"
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-charcoal-300"
                      style={{ backgroundColor: hex }}
                    />
                    <div>
                      <div className="capitalize text-[11px] font-semibold text-charcoal-800">
                        {state}
                      </div>
                      <div className="text-[10px] text-charcoal-500">{hex}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Palette Rationale */}
            <div className="p-4 rounded-lg bg-warm-100/70 border border-charcoal-200 space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-charcoal-500">
                Architectural Rationale
              </div>
              <p className="text-xs text-charcoal-700 leading-relaxed font-sans">
                {concept.palette.rationale}
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: TYPOGRAPHY SCALE */}
        {activeTab === "typography" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-charcoal-900">
                  Typographic Hierarchy &amp; Metrics
                </h3>
                <p className="text-xs text-charcoal-500">
                  Curated editorial font stack and baseline scale ratios.
                </p>
              </div>
              <span className="text-[11px] font-mono text-brand-orange bg-brand-orange-soft px-2 py-0.5 rounded border border-brand-orange-border">
                Ratio: {concept.typography.scaleRatio}
              </span>
            </div>

            {/* Font Stack Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3 rounded-lg bg-warm-50 border border-charcoal-200 space-y-1">
                <span className="text-[10px] uppercase text-charcoal-400">
                  Heading Font
                </span>
                <div className="font-semibold text-charcoal-900 text-sm">
                  {concept.typography.headingFont}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-warm-50 border border-charcoal-200 space-y-1">
                <span className="text-[10px] uppercase text-charcoal-400">
                  Body Typography
                </span>
                <div className="font-semibold text-charcoal-900 text-sm">
                  {concept.typography.bodyFont}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-warm-50 border border-charcoal-200 space-y-1">
                <span className="text-[10px] uppercase text-charcoal-400">
                  Tabular / Monospace
                </span>
                <div className="font-semibold text-charcoal-900 text-sm truncate">
                  {concept.typography.monoFont}
                </div>
              </div>
            </div>

            {/* Live Hierarchy Proofing */}
            <div className="p-5 rounded-lg bg-warm-50 border border-charcoal-200 space-y-4">
              <div className="text-[10px] font-mono uppercase tracking-wider text-charcoal-400">
                Live Specimen Preview
              </div>

              <div className="space-y-3 pb-3 border-b border-charcoal-200">
                <div className="flex items-center justify-between text-[10px] font-mono text-charcoal-400">
                  <span>Display Header (H1)</span>
                  <span>{concept.typography.hierarchy.h1}</span>
                </div>
                <div className="text-2xl sm:text-3xl font-semibold text-charcoal-950 tracking-tight">
                  Precision Systems for Enterprise Operators
                </div>
              </div>

              <div className="space-y-2 pb-3 border-b border-charcoal-200">
                <div className="flex items-center justify-between text-[10px] font-mono text-charcoal-400">
                  <span>Section Header (H2)</span>
                  <span>{concept.typography.hierarchy.h2}</span>
                </div>
                <div className="text-lg font-medium text-charcoal-800">
                  Multidimensional Analysis &amp; Audit Logs
                </div>
              </div>

              <div className="space-y-1 pb-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-charcoal-400">
                  <span>Body Copy</span>
                  <span>{concept.typography.hierarchy.body}</span>
                </div>
                <p className="text-xs text-charcoal-600 leading-relaxed font-sans max-w-2xl">
                  Typography scales dynamically across responsive container widths to preserve optimal reading lines (45-75 characters per row) and tabular numeric alignment.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LAYOUT & GRID */}
        {activeTab === "layout" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-charcoal-900">
                Layout Architecture &amp; Breakpoints
              </h3>
              <p className="text-xs text-charcoal-500">
                Structural rules and density parameters governing responsive behavior.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="p-3.5 rounded-lg bg-warm-50 border border-charcoal-200 space-y-1">
                <span className="text-[10px] uppercase text-charcoal-400">
                  Grid Columns
                </span>
                <div className="text-xl font-semibold text-charcoal-900">
                  {concept.layout.gridColumns} Columns
                </div>
                <p className="text-[10px] text-charcoal-500 font-sans">
                  Fluid asymmetrical grid
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-warm-50 border border-charcoal-200 space-y-1">
                <span className="text-[10px] uppercase text-charcoal-400">
                  Max Container Width
                </span>
                <div className="text-xl font-semibold text-charcoal-900">
                  {concept.layout.maxContentWidth}
                </div>
                <p className="text-[10px] text-charcoal-500 font-sans">
                  Padded at {concept.layout.containerPadding}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-warm-50 border border-charcoal-200 space-y-1">
                <span className="text-[10px] uppercase text-charcoal-400">
                  Elevation Strategy
                </span>
                <div className="text-xs font-semibold text-charcoal-800 pt-1">
                  Hairline Contours
                </div>
                <p className="text-[10px] text-charcoal-500 font-sans">
                  {concept.layout.elevationStrategy}
                </p>
              </div>
            </div>

            {/* Breakpoints */}
            <div className="p-4 rounded-lg bg-warm-50 border border-charcoal-200 space-y-2">
              <h4 className="text-xs font-semibold text-charcoal-900 font-mono uppercase tracking-wider">
                Responsive Viewport Rules
              </h4>
              <div className="space-y-2 text-xs font-mono">
                {Object.entries(concept.layout.responsiveBreakpoints).map(
                  ([device, rule]) => (
                    <div
                      key={device}
                      className="flex items-center justify-between p-2 rounded bg-white border border-charcoal-200"
                    >
                      <span className="uppercase text-[11px] font-semibold text-charcoal-800">
                        {device}
                      </span>
                      <span className="text-charcoal-600">{rule}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: COMPONENT SPECS */}
        {activeTab === "components" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-charcoal-900">
                  Core UI Component Specifications
                </h3>
                <p className="text-xs text-charcoal-500">
                  Engineered component structures with live-editable parameters.
                </p>
              </div>
              <span className="text-xs font-mono text-charcoal-500">
                {concept.components.length} Components
              </span>
            </div>

            <div className="space-y-3">
              {concept.components.map((comp, compIdx) => (
                <div
                  key={comp.id}
                  className="p-4 rounded-lg bg-warm-50 border border-charcoal-200 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="font-mono font-semibold text-charcoal-950 text-xs flex items-center gap-1.5">
                        <span className="text-brand-orange">&lt;</span>
                        <span>{comp.name}</span>
                        <span className="text-brand-orange">/&gt;</span>
                      </div>
                      <p className="text-xs text-charcoal-600 font-sans">
                        {comp.description}
                      </p>
                    </div>

                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-warm-200 text-charcoal-700">
                      {comp.category}
                    </span>
                  </div>

                  <div className="text-[11px] text-charcoal-500 font-mono">
                    Guidance: {comp.layoutGuidance}
                  </div>

                  {/* Editable Props Table */}
                  <div className="pt-2 border-t border-charcoal-200 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-charcoal-400 flex items-center gap-1">
                      <Sliders className="w-3 h-3 text-brand-orange" />
                      <span>Component Parameters</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                      {Object.entries(comp.editableProps).map(([propKey, propVal]) => (
                        <div
                          key={propKey}
                          className="flex items-center justify-between p-2 rounded bg-white border border-charcoal-200"
                        >
                          <span className="text-charcoal-600">{propKey}:</span>
                          {typeof propVal === "boolean" ? (
                            <button
                              type="button"
                              onClick={() =>
                                handleComponentPropChange(
                                  compIdx,
                                  propKey,
                                  !propVal
                                )
                              }
                              className={cn(
                                "px-2 py-0.5 rounded text-[10px] font-semibold transition-colors",
                                propVal
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-charcoal-100 text-charcoal-600"
                              )}
                            >
                              {String(propVal)}
                            </button>
                          ) : (
                            <input
                              type="text"
                              value={String(propVal)}
                              onChange={(e) =>
                                handleComponentPropChange(
                                  compIdx,
                                  propKey,
                                  e.target.value
                                )
                              }
                              className="w-24 text-right bg-warm-50 border border-charcoal-200 rounded px-1.5 py-0.5 text-xs text-charcoal-900"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: UX & ACCESSIBILITY */}
        {activeTab === "ux" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-charcoal-900">
                Cognitive Ergonomics &amp; WCAG Principles
              </h3>
              <p className="text-xs text-charcoal-500">
                Architectural guidelines ensuring clarity under prolonged professional use.
              </p>
            </div>

            {/* Accessibility Notes */}
            <div className="p-4 rounded-lg bg-warm-50 border border-charcoal-200 space-y-2">
              <h4 className="text-xs font-semibold text-charcoal-900 font-mono uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Accessibility &amp; Contrast Validation</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-charcoal-700 font-sans list-disc pl-4">
                {concept.uxPrinciples.accessibilityNotes.map((note, i) => (
                  <li key={i} className="leading-relaxed">
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            {/* Cognitive Load Recommendations */}
            <div className="p-4 rounded-lg bg-warm-50 border border-charcoal-200 space-y-2">
              <h4 className="text-xs font-semibold text-charcoal-900 font-mono uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" />
                <span>Cognitive Load Mitigations</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-charcoal-700 font-sans list-disc pl-4">
                {concept.uxPrinciples.cognitiveLoadRecommendations.map(
                  (rec, i) => (
                    <li key={i} className="leading-relaxed">
                      {rec}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Interaction Pattern */}
            <div className="p-4 rounded-lg bg-warm-100/70 border border-charcoal-200 space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-charcoal-500">
                Primary Interaction Model
              </span>
              <p className="text-xs text-charcoal-800 leading-relaxed font-sans font-medium">
                {concept.uxPrinciples.primaryInteractionPattern}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer / Status bar */}
      <div className="p-4 border-t border-charcoal-200 bg-warm-50/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-charcoal-500 font-mono">
        <div className="flex items-center gap-2">
          <span>Target Audience:</span>
          <span className="text-charcoal-800 font-semibold truncate max-w-xs">
            {concept.targetAudience.primaryPersona}
          </span>
        </div>
        <div>
          <span>Technical Literacy: </span>
          <span className="uppercase text-brand-orange font-bold">
            {concept.targetAudience.technicalLiteracy}
          </span>
        </div>
      </div>
    </div>
  );
}
