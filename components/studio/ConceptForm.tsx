"use client";

import React from "react";
import { Sparkles, Sliders, Wand2, Lightbulb } from "lucide-react";
import { ConceptGenerationInput } from "@/types/concept";
import { cn } from "@/lib/utils";

interface ConceptFormProps {
  input: ConceptGenerationInput;
  onChange: (updated: Partial<ConceptGenerationInput>) => void;
  onSubmit: () => void;
  isLoading: boolean;
  activeProviderName: string;
}

const PRESETS = [
  {
    title: "FinTech Risk Ledger",
    domain: "FinTech",
    prompt: "Institutional algorithmic risk ledger with real-time volatility index and tabular depth books",
    tone: "technical-dense" as const,
    color: "#FF4F00",
  },
  {
    title: "Spatial Sound Stage",
    domain: "Audio",
    prompt: "3D binaural soundstage positioning controller with polar coordinates and impulse response dials",
    tone: "editorial-minimal" as const,
    color: "#FF5500",
  },
  {
    title: "Circular Material Passport",
    domain: "Sustainability",
    prompt: "Digital material passport tracking embodied carbon metrics and cradle-to-cradle recyclability",
    tone: "editorial-minimal" as const,
    color: "#E65100",
  },
];

const DOMAINS = [
  "FinTech",
  "Audio Tech",
  "Healthcare",
  "Architecture",
  "Circular Materials",
  "Developer Tools",
];

const TONES: { id: ConceptGenerationInput["aestheticTone"]; label: string }[] = [
  { id: "editorial-minimal", label: "Editorial Minimal" },
  { id: "technical-dense", label: "Technical Dense" },
  { id: "warm-approachable", label: "Warm Approachable" },
  { id: "high-contrast-bold", label: "High Contrast Bold" },
];

export function ConceptForm({
  input,
  onChange,
  onSubmit,
  isLoading,
  activeProviderName,
}: ConceptFormProps) {
  const handlePresetSelect = (preset: (typeof PRESETS)[0]) => {
    onChange({
      prompt: preset.prompt,
      projectDomain: preset.domain,
      aestheticTone: preset.tone,
      primaryColorPreference: preset.color,
    });
  };

  return (
    <div className="rounded-xl border border-charcoal-200 bg-warm-white p-5 sm:p-6 shadow-subtle space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-charcoal-100 pb-4">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-orange" />
            <h2 className="text-sm font-semibold text-charcoal-900 tracking-tight">
              Design Specification Generator
            </h2>
          </div>
          <p className="text-xs text-charcoal-500">
            Synthesize structured design tokens, UI components, and UX principles.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono bg-warm-100 text-charcoal-700 border border-charcoal-200">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
          <span>SCHEMA V1</span>
        </span>
      </div>

      {/* Quick Inspiration Presets */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-charcoal-500">
          <Lightbulb className="w-3.5 h-3.5 text-brand-orange" />
          <span>Inspiration Presets (1-Click)</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.title}
              type="button"
              disabled={isLoading}
              onClick={() => handlePresetSelect(preset)}
              className="text-left p-2.5 rounded-lg border border-charcoal-200 bg-warm-50 hover:bg-warm-100 hover:border-charcoal-300 transition-all text-xs font-medium text-charcoal-800 disabled:opacity-50"
            >
              <div className="font-semibold text-charcoal-900 truncate">
                {preset.title}
              </div>
              <div className="text-[10px] text-charcoal-500 font-mono">
                {preset.domain} &bull; {preset.tone}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Form Fields */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="space-y-4"
      >
        {/* Prompt Input */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-charcoal-800 flex items-center justify-between">
            <span>Product or Design Concept Idea *</span>
            <span className="text-[10px] font-mono text-charcoal-400">
              {input.prompt.length} chars
            </span>
          </label>
          <textarea
            required
            rows={3}
            value={input.prompt}
            onChange={(e) => onChange({ prompt: e.target.value })}
            placeholder="E.g., High-density wealth management terminal with real-time order books, sub-millisecond execution ledgers, and tabular figures..."
            className="w-full p-3 rounded-lg bg-warm-50 border border-charcoal-200 text-xs text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:border-brand-orange focus:bg-white focus:ring-1 focus:ring-brand-orange transition-all font-sans leading-relaxed"
          />
        </div>

        {/* Domain Selector Pills */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-charcoal-800 block">
            Target Domain
          </label>
          <div className="flex flex-wrap gap-1.5">
            {DOMAINS.map((domain) => {
              const isSelected = input.projectDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => onChange({ projectDomain: domain })}
                  className={cn(
                    "px-2.5 py-1 rounded-md text-xs font-medium transition-colors",
                    isSelected
                      ? "bg-charcoal-900 text-warm-50 shadow-subtle"
                      : "bg-warm-100 text-charcoal-700 hover:bg-warm-200 hover:text-charcoal-900 border border-charcoal-200"
                  )}
                >
                  {domain}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tone and Audience Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Aesthetic Tone */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-charcoal-800 block">
              Aesthetic Direction
            </label>
            <select
              value={input.aestheticTone || "editorial-minimal"}
              onChange={(e) =>
                onChange({
                  aestheticTone: e.target
                    .value as ConceptGenerationInput["aestheticTone"],
                })
              }
              className="w-full bg-warm-50 border border-charcoal-200 rounded-lg p-2 text-xs text-charcoal-800 focus:outline-none focus:border-charcoal-400 cursor-pointer shadow-subtle"
            >
              {TONES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          {/* Target Audience Hint */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-charcoal-800 block">
              Primary Audience (Optional)
            </label>
            <input
              type="text"
              value={input.targetAudienceHint || ""}
              onChange={(e) => onChange({ targetAudienceHint: e.target.value })}
              placeholder="E.g., Quantitative portfolio managers"
              className="w-full bg-warm-50 border border-charcoal-200 rounded-lg p-2 text-xs text-charcoal-800 focus:outline-none focus:border-brand-orange focus:bg-white shadow-subtle"
            />
          </div>
        </div>

        {/* Accent Color Preference */}
        <div className="space-y-1.5 pt-1">
          <label className="text-xs font-semibold text-charcoal-800 flex items-center justify-between">
            <span>Primary Brand Accent</span>
            <span className="font-mono text-[11px] text-charcoal-500">
              {input.primaryColorPreference || "#FF4F00"}
            </span>
          </label>
          <div className="flex items-center space-x-2">
            <input
              type="color"
              value={input.primaryColorPreference || "#FF4F00"}
              onChange={(e) => onChange({ primaryColorPreference: e.target.value })}
              className="h-8 w-12 rounded border border-charcoal-200 bg-warm-white cursor-pointer p-0.5"
            />
            <div className="flex-1 flex gap-1.5">
              {["#FF4F00", "#E65100", "#181816", "#0D9488", "#2563EB"].map(
                (hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => onChange({ primaryColorPreference: hex })}
                    className="h-7 w-7 rounded-md border border-charcoal-200 hover:scale-105 transition-transform"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading || !input.prompt.trim()}
            className="w-full py-2.5 px-4 rounded-lg bg-charcoal-950 text-warm-50 hover:bg-charcoal-800 font-medium text-xs flex items-center justify-center gap-2 transition-all shadow-subtle disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isLoading ? (
              <>
                <Wand2 className="w-3.5 h-3.5 animate-spin text-brand-orange" />
                <span>Synthesizing Design Tokens &amp; Specs...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-brand-orange group-hover:scale-110 transition-transform" />
                <span>Generate Architectural Specification</span>
              </>
            )}
          </button>
        </div>

        {/* Engine Transparency Notice */}
        <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-charcoal-400">
          <span>Active Provider:</span>
          <span className="text-charcoal-600 truncate max-w-[200px]">
            {activeProviderName}
          </span>
        </div>
      </form>
    </div>
  );
}
