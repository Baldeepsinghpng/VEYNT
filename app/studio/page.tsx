"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowLeft,
  AlertCircle,
  Menu,
  ShieldCheck,
} from "lucide-react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { ConceptForm } from "@/components/studio/ConceptForm";
import { ConceptViewer } from "@/components/studio/ConceptViewer";
import { EmptyConceptState } from "@/components/studio/EmptyConceptState";
import {
  StructuredDesignConcept,
  ConceptGenerationInput,
} from "@/types/concept";
import { Project } from "@/types/project";

export default function StudioPage() {
  const [input, setInput] = useState<ConceptGenerationInput>({
    prompt: "",
    projectDomain: "FinTech",
    aestheticTone: "editorial-minimal",
    targetAudienceHint: "",
    primaryColorPreference: "#FF4F00",
  });

  const [concept, setConcept] = useState<StructuredDesignConcept | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [savedProjectId, setSavedProjectId] = useState<string | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [providerName, setProviderName] = useState<string>(
    "FORMAS Mock Architectural Engine (Demo Mode)"
  );

  // Fetch initial project list and provider status
  useEffect(() => {
    async function loadInitialData() {
      try {
        const [projRes, provRes] = await Promise.all([
          fetch("/api/projects"),
          fetch("/api/ai/generate-concept"),
        ]);

        if (projRes.ok) {
          const projData = await projRes.json();
          setProjects(projData.projects || []);
        }

        if (provRes.ok) {
          const provData = await provRes.json();
          const activeProv = provData.providers?.find(
            (p: { isAvailable: boolean }) => p.isAvailable
          );
          if (activeProv) {
            setProviderName(activeProv.name);
          }
        }
      } catch (err) {
        console.error("Failed to load studio metadata", err);
      }
    }

    loadInitialData();
  }, []);

  // Form input update handler
  const handleInputChange = (updated: Partial<ConceptGenerationInput>) => {
    setInput((prev) => ({ ...prev, ...updated }));
  };

  // Generation submission handler
  const handleGenerate = async () => {
    if (!input.prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setSavedProjectId(null);

    try {
      const response = await fetch("/api/ai/generate-concept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to generate design specification.");
      }

      setConcept(data.concept);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  // Save concept to project handler
  const handleSaveToProject = async (projectId: string, conceptToSave?: StructuredDesignConcept): Promise<boolean> => {
    const savingConcept = conceptToSave || concept;
    if (!savingConcept) return false;

    setIsSaving(true);
    setError(null);

    try {
      const response = await fetch(`/api/projects/${projectId}/concepts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ concept: savingConcept }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Failed to attach concept to target project."
        );
      }

      setSavedProjectId(projectId);
      return true;
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to save concept.";
      setError(message);
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-warm-50 text-charcoal-900 flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden border-b border-charcoal-200 bg-warm-50 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center space-x-2">
          <span className="h-6 w-6 rounded bg-brand-orange flex items-center justify-center text-white font-mono font-bold text-xs">
            F
          </span>
          <span className="font-semibold text-charcoal-900 text-sm">
            Concept Studio
          </span>
        </div>
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-1.5 rounded-md hover:bg-warm-100 border border-charcoal-200 text-charcoal-700"
          aria-label="Toggle navigation"
        >
          <Menu className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden bg-charcoal-950/40 backdrop-blur-sm">
          <div className="w-4/5 max-w-xs bg-warm-50 h-full p-4 flex flex-col justify-between">
            <Sidebar totalProjectsCount={projects.length} />
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="mt-4 w-full py-2 text-xs font-medium bg-charcoal-900 text-warm-50 rounded"
            >
              Close Menu
            </button>
          </div>
          <div className="flex-1" onClick={() => setMobileSidebarOpen(false)} />
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden md:block flex-shrink-0">
        <Sidebar totalProjectsCount={projects.length} />
      </div>

      {/* Main Studio Viewport */}
      <main className="flex-1 min-w-0 px-4 sm:px-8 py-8 space-y-8 max-w-7xl">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-200 pb-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs font-mono text-charcoal-500 uppercase tracking-wider">
              <Link
                href="/dashboard"
                className="hover:text-charcoal-900 transition-colors inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Dashboard</span>
              </Link>
              <span>/</span>
              <span className="text-charcoal-800">Concept Studio</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-charcoal-950 tracking-tight flex items-center gap-2.5">
              <span>AI Design Concept Studio</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-brand-orange-soft text-brand-orange border border-brand-orange-border">
                SYNTHESIS ENGINE
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 max-w-2xl">
              Synthesize structured design specifications, brand identities, WCAG calibrated tokens, and component architectures with machine intelligence.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-md bg-warm-100 border border-charcoal-200 text-xs font-mono text-charcoal-700 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" />
              <span>Zero Client Key Exposure</span>
            </div>
          </div>
        </div>

        {/* Error Alert Banner */}
        {error && (
          <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <div className="font-semibold">Generation Error</div>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* 2-Column Studio Cockpit */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form & Inspiration (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <ConceptForm
              input={input}
              onChange={handleInputChange}
              onSubmit={handleGenerate}
              isLoading={isLoading}
              activeProviderName={providerName}
            />
          </div>

          {/* Right Column: Specification Viewer & Editor (7 cols) */}
          <div className="lg:col-span-7">
            {concept ? (
              <ConceptViewer
                concept={concept}
                onUpdateConcept={setConcept}
                projects={projects}
                onSaveToProject={handleSaveToProject}
                isSaving={isSaving}
                savedProjectId={savedProjectId}
              />
            ) : (
              <EmptyConceptState
                onSelectPrompt={(p, d) => {
                  setInput((prev) => ({
                    ...prev,
                    prompt: p,
                    projectDomain: d,
                  }));
                }}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
