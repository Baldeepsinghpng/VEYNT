import Link from "next/link";
import { ArrowRight, Layers, Sparkles, Sliders, CheckCircle2, ShieldAlert } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-warm-50 text-charcoal-900 flex flex-col justify-between selection:bg-brand-orange-soft selection:text-brand-orange">
      {/* Editorial Top Navigation */}
      <header className="border-b border-charcoal-100 bg-warm-50/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="h-6 w-6 rounded bg-brand-orange flex items-center justify-center text-white font-mono font-bold text-xs tracking-tighter shadow-sm">
              F
            </span>
            <span className="font-semibold text-charcoal-900 text-sm tracking-tight">
              FORMAS <span className="text-charcoal-500 font-normal">/ Studio Workspace</span>
            </span>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-warm-200 text-charcoal-700 border border-charcoal-300">
              Portfolio Exploration
            </span>
          </div>

          <div className="flex items-center space-x-2.5 sm:space-x-4">
            <Link
              href="/dashboard"
              className="hidden md:inline-flex items-center space-x-2 text-xs font-medium text-charcoal-700 hover:text-charcoal-950 transition-colors"
            >
              <span>Architecture Specs</span>
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center text-xs font-medium text-charcoal-700 hover:text-charcoal-950 transition-colors px-2 py-1.5 rounded-md hover:bg-warm-100"
            >
              <span>Sign In</span>
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium bg-charcoal-900 text-warm-50 hover:bg-charcoal-800 transition-all shadow-subtle hover:shadow-card"
            >
              <span>Open Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero & Editorial Exposition */}
      <main className="flex-1 max-w-6xl mx-auto px-6 py-16 md:py-24 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Thesis & Vision */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-brand-orange-soft border border-brand-orange-border">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
              <span className="text-xs font-medium text-brand-orange tracking-tight">
                AI Design & Technology Workspace
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal-950 leading-[1.15]">
              Generative intelligence structured for rigorous product design.
            </h1>

            <p className="text-base sm:text-lg text-charcoal-600 leading-relaxed max-w-xl font-normal">
              Moving beyond generic chat interfaces. An editorial workspace that synthesizes structured UI specifications, extracts design tokens, and audits visual hierarchy with contextual machine intelligence.
            </p>

            {/* Value Anchors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                <span className="text-xs text-charcoal-700">Structured design tokens (not raw text)</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                <span className="text-xs text-charcoal-700">Responsive live component previews</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                <span className="text-xs text-charcoal-700">UX audit & contrast recommendations</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                <span className="text-xs text-charcoal-700">Transparent AI provenance (Live vs Demo)</span>
              </div>
            </div>

              {/* CTAs */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-md text-sm font-medium bg-charcoal-950 text-warm-50 hover:bg-charcoal-800 transition-all shadow-subtle hover:shadow-card group"
                >
                  <span>Launch Studio Dashboard</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <div className="text-xs text-charcoal-500 font-mono">
                  Autonomous Design Workspace
                </div>
              </div>
          </div>

          {/* Right Column: Editorial Spec Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-charcoal-200 bg-warm-white p-6 shadow-card space-y-5">
              <div className="flex items-center justify-between border-b border-charcoal-100 pb-4">
                <div className="space-y-0.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-charcoal-400">
                    System Architecture
                  </div>
                  <div className="text-sm font-medium text-charcoal-900">
                    Structured Specification Model
                  </div>
                </div>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-warm-100 text-charcoal-700 border border-charcoal-200">
                  SCHEMA V1
                </span>
              </div>

              {/* Token Spec Breakdown Preview */}
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 rounded-lg bg-warm-50 border border-charcoal-100 space-y-1.5">
                  <div className="flex items-center justify-between text-charcoal-500 text-[11px]">
                    <span className="flex items-center space-x-1.5">
                      <Layers className="w-3.5 h-3.5 text-brand-orange" />
                      <span>Palette Tokens</span>
                    </span>
                    <span className="text-charcoal-400">3 Warm Neutrals + 1 Accent</span>
                  </div>
                  <div className="flex items-center space-x-2 pt-1">
                    <div className="h-5 flex-1 rounded bg-[#FAF9F5] border border-charcoal-200 flex items-center justify-center text-[9px] text-charcoal-600">Ivory</div>
                    <div className="h-5 flex-1 rounded bg-[#F3F1EB] border border-charcoal-200 flex items-center justify-center text-[9px] text-charcoal-600">Surface</div>
                    <div className="h-5 flex-1 rounded bg-[#181816] flex items-center justify-center text-[9px] text-warm-50">Charcoal</div>
                    <div className="h-5 flex-1 rounded bg-[#FF4F00] flex items-center justify-center text-[9px] text-white font-bold">Accent</div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-warm-50 border border-charcoal-100 space-y-1">
                  <div className="flex items-center justify-between text-charcoal-500 text-[11px]">
                    <span className="flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                      <span>Generation Engine</span>
                    </span>
                    <span className="text-charcoal-700 font-semibold">Gemini API / Server-Side</span>
                  </div>
                  <p className="text-[11px] text-charcoal-600 font-sans pt-1">
                    Direct JSON schema validation. Zero client-side API key exposure.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-warm-50 border border-charcoal-100 space-y-1">
                  <div className="flex items-center justify-between text-charcoal-500 text-[11px]">
                    <span className="flex items-center space-x-1.5">
                      <Sliders className="w-3.5 h-3.5 text-brand-orange" />
                      <span>Sandbox Viewport</span>
                    </span>
                    <span className="text-charcoal-700">Desktop / Tablet / Mobile</span>
                  </div>
                  <p className="text-[11px] text-charcoal-600 font-sans pt-1">
                    Dynamic CSS grid & container queries for responsive layout evaluation.
                  </p>
                </div>
              </div>

              {/* Quality & Integrity notice */}
              <div className="pt-2 border-t border-charcoal-100 flex items-center space-x-2 text-[11px] text-charcoal-500">
                <ShieldAlert className="w-3.5 h-3.5 text-charcoal-400 flex-shrink-0" />
                <span>Strict Demo Mode labeling when offline or mock presets are active.</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-charcoal-100 bg-warm-50">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-500">
          <div className="flex items-center space-x-2">
            <span className="font-medium text-charcoal-800">FORMAS Studio</span>
            <span>&bull;</span>
            <span>Independent Portfolio Exploration</span>
          </div>
          <div>
            Built with Next.js 14, TypeScript &amp; Tailwind CSS for Product &amp; Technology Internship.
          </div>
        </div>
      </footer>
    </div>
  );
}
