import React from "react";
import { Sparkles, Layers, Sliders, ShieldCheck, ArrowRight } from "lucide-react";

interface EmptyConceptStateProps {
  onSelectPrompt: (prompt: string, domain: string) => void;
}

export function EmptyConceptState({ onSelectPrompt }: EmptyConceptStateProps) {
  const suggestions = [
    {
      domain: "FinTech",
      title: "Algorithmic Order Book Terminal",
      prompt: "High-density trading terminal with order book depth ladder and monospace execution stream",
    },
    {
      domain: "Hardware & Audio",
      title: "Tactile Sound Stage Synthesizer",
      prompt: "Binaural spatial positioning canvas with impulse response dials and room acoustics nodes",
    },
    {
      domain: "BioTech",
      title: "Genomic Oncology Matcher",
      prompt: "Clinician workstation for genomic biomarker queries against active clinical trial cohorts",
    },
  ];

  return (
    <div className="rounded-xl border border-dashed border-charcoal-300 bg-warm-white/70 p-8 sm:p-12 text-center space-y-6">
      <div className="w-12 h-12 rounded-xl bg-brand-orange-soft border border-brand-orange-border flex items-center justify-center mx-auto text-brand-orange shadow-subtle">
        <Sparkles className="w-6 h-6" />
      </div>

      <div className="max-w-md mx-auto space-y-2">
        <h3 className="text-base font-semibold text-charcoal-950 tracking-tight">
          No Specification Generated Yet
        </h3>
        <p className="text-xs text-charcoal-600 leading-relaxed font-sans">
          Enter an operational product idea on the left, or choose an inspiration prompt below to synthesize a structured design specification in seconds.
        </p>
      </div>

      {/* Feature Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto pt-2 text-left font-mono text-xs">
        <div className="p-3 rounded-lg bg-warm-50 border border-charcoal-200 space-y-1">
          <div className="flex items-center gap-1.5 text-brand-orange text-[10px] font-semibold uppercase">
            <Layers className="w-3.5 h-3.5" />
            <span>Design Tokens</span>
          </div>
          <p className="text-[11px] text-charcoal-600 font-sans">
            WCAG AAA calibrated palette with extracted semantic roles.
          </p>
        </div>

        <div className="p-3 rounded-lg bg-warm-50 border border-charcoal-200 space-y-1">
          <div className="flex items-center gap-1.5 text-brand-orange text-[10px] font-semibold uppercase">
            <Sliders className="w-3.5 h-3.5" />
            <span>Component Specs</span>
          </div>
          <p className="text-[11px] text-charcoal-600 font-sans">
            Engineered UI component definitions with editable properties.
          </p>
        </div>

        <div className="p-3 rounded-lg bg-warm-50 border border-charcoal-200 space-y-1">
          <div className="flex items-center gap-1.5 text-brand-orange text-[10px] font-semibold uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>UX Principles</span>
          </div>
          <p className="text-[11px] text-charcoal-600 font-sans">
            Cognitive ergonomics and responsive grid rules.
          </p>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="pt-2 max-w-lg mx-auto space-y-2">
        <div className="text-[11px] font-mono uppercase tracking-wider text-charcoal-400">
          Try an Architectural Prompt
        </div>
        <div className="space-y-1.5">
          {suggestions.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onSelectPrompt(item.prompt, item.domain)}
              className="w-full p-2.5 rounded-lg border border-charcoal-200 bg-warm-white hover:bg-warm-100 transition-colors flex items-center justify-between text-left group"
            >
              <div className="truncate">
                <span className="text-xs font-semibold text-charcoal-900 group-hover:text-brand-orange transition-colors">
                  {item.title}
                </span>
                <span className="text-[10px] font-mono text-charcoal-500 ml-2">
                  #{item.domain}
                </span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-charcoal-400 group-hover:text-brand-orange group-hover:translate-x-0.5 transition-all flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
