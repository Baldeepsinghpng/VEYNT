import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
  Sliders,
  CheckSquare,
} from "lucide-react";
import { ProjectsService } from "@/lib/data/projects-service";
import { StatusBadge, PriorityBadge } from "@/components/dashboard/Badges";
import { cn } from "@/lib/utils";

interface ProjectPageProps {
  params: {
    id: string;
  };
}

export default async function ProjectWorkspacePage({
  params,
}: ProjectPageProps) {
  const project = await ProjectsService.getProjectById(params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-warm-50 text-charcoal-900 flex flex-col justify-between">
      {/* Editorial Workspace Header */}
      <header className="border-b border-charcoal-200 bg-warm-white sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-600 hover:text-charcoal-950 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </Link>
            <span className="text-charcoal-300">/</span>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-semibold text-charcoal-800">
                {project.client.name}
              </span>
              <span className="text-charcoal-400">&bull;</span>
              <span className="text-xs font-medium text-charcoal-900 truncate">
                {project.title}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <StatusBadge status={project.status} />
            <PriorityBadge priority={project.priority} />
          </div>
        </div>
      </header>

      {/* Main Workspace Body */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8 space-y-8">
        {/* Project Header Banner */}
        <div className="space-y-3 border-b border-charcoal-200 pb-6">
          <div className="flex items-center space-x-2 text-xs font-mono text-brand-orange uppercase tracking-wider">
            <span>Project Workspace</span>
            <span>&bull;</span>
            <span>ID: {project.id}</span>
          </div>
          <h1 className="text-3xl font-semibold text-charcoal-950 tracking-tight">
            {project.title}
          </h1>
          <p className="text-sm text-charcoal-600 max-w-3xl leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono text-charcoal-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-charcoal-400" />
              <span>Deadline: {project.deadlineDate}</span>
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <CheckSquare className="w-3.5 h-3.5 text-charcoal-400" />
              <span>
                {project.metrics.completedTasks} of {project.metrics.totalTasks} Tasks Completed ({project.metrics.progressPercentage}%)
              </span>
            </span>
          </div>
        </div>

        {/* Workspace Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Tasks & Milestones */}
          <div className="lg:col-span-7 space-y-6">
            {/* Milestones Phase Tracker */}
            <div className="rounded-xl border border-charcoal-200 bg-warm-white p-5 shadow-subtle space-y-4">
              <div className="flex items-center justify-between border-b border-charcoal-100 pb-3">
                <h2 className="text-sm font-semibold text-charcoal-900 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-orange" />
                  <span>Milestone Phases</span>
                </h2>
                <span className="text-[11px] font-mono text-charcoal-500">
                  {project.milestones.filter((m) => m.isCompleted).length} / {project.milestones.length} Completed
                </span>
              </div>

              <div className="space-y-2.5">
                {project.milestones.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-warm-50 border border-charcoal-100 text-xs"
                  >
                    <div className="flex items-center space-x-2.5">
                      <CheckCircle2
                        className={cn(
                          "w-4 h-4",
                          m.isCompleted ? "text-emerald-600" : "text-charcoal-300"
                        )}
                      />
                      <span className={cn(m.isCompleted ? "text-charcoal-800" : "text-charcoal-600 font-medium")}>
                        {m.title}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 font-mono text-[10px]">
                      <span className="px-2 py-0.5 rounded bg-warm-200 text-charcoal-700">
                        {m.phase}
                      </span>
                      <span className="text-charcoal-500">{m.dueDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Granular Task List */}
            <div className="rounded-xl border border-charcoal-200 bg-warm-white p-5 shadow-subtle space-y-4">
              <div className="flex items-center justify-between border-b border-charcoal-100 pb-3">
                <h2 className="text-sm font-semibold text-charcoal-900 flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-brand-orange" />
                  <span>Engineering &amp; Design Tasks</span>
                </h2>
                <span className="text-[11px] font-mono text-charcoal-500">
                  {project.tasks.length} items
                </span>
              </div>

              <div className="space-y-2.5">
                {project.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-3 rounded-lg bg-warm-50 border border-charcoal-100 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-charcoal-900">
                        {task.title}
                      </span>
                      <span className="text-[10px] font-mono uppercase text-charcoal-500">
                        {task.status.replace("_", " ")}
                      </span>
                    </div>
                    {task.description && (
                      <p className="text-[11px] text-charcoal-600 leading-relaxed font-sans">
                        {task.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between text-[10px] font-mono text-charcoal-400 pt-1">
                      <span>Assignee: {task.assignee || "Unassigned"}</span>
                      <span>Due: {task.dueDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Pre-Seeded AI Design Concept Specifications */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-charcoal-200 bg-warm-white p-5 shadow-subtle space-y-4">
              <div className="flex items-center justify-between border-b border-charcoal-100 pb-3">
                <h2 className="text-sm font-semibold text-charcoal-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-orange" />
                  <span>AI Design Concept Specs</span>
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-orange-soft text-brand-orange border border-brand-orange-border">
                  DEMO MODE
                </span>
              </div>

              {project.concepts.length === 0 ? (
                <div className="p-6 text-center text-xs text-charcoal-500 space-y-3 border border-dashed border-charcoal-200 rounded-lg">
                  <p>No design concepts attached to this project yet.</p>
                  <div>
                    <Link
                      href="/studio"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-brand-orange text-white hover:opacity-90 transition-opacity shadow-subtle"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Generate in Concept Studio</span>
                    </Link>
                  </div>
                </div>
              ) : (
                project.concepts.map((concept) => (
                  <div
                    key={concept.id}
                    className="space-y-4 p-4 rounded-lg bg-warm-50 border border-charcoal-100"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold text-charcoal-900">
                        <span>{concept.title}</span>
                        <span className="text-[10px] font-mono text-charcoal-500">
                          {concept.version}
                        </span>
                      </div>
                      <p className="text-xs text-charcoal-600 leading-relaxed">
                        {concept.description}
                      </p>
                    </div>

                    {/* Palette Tokens */}
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[10px] font-mono uppercase text-charcoal-400 flex items-center gap-1.5">
                        <Layers className="w-3 h-3 text-brand-orange" />
                        <span>Extracted Palette Tokens</span>
                      </div>
                      <div className="grid grid-cols-5 gap-1.5 font-mono text-[9px]">
                        {Object.entries(concept.tokens.palette).map(
                          ([key, color]) => (
                            <div
                              key={key}
                              className="p-1.5 rounded border border-charcoal-200 bg-white space-y-1"
                            >
                              <div
                                className="h-4 rounded border border-charcoal-100"
                                style={{ backgroundColor: color }}
                              />
                              <div className="truncate text-charcoal-600 uppercase">
                                {key}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    {/* Component Specs */}
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[10px] font-mono uppercase text-charcoal-400 flex items-center gap-1.5">
                        <Sliders className="w-3 h-3 text-brand-orange" />
                        <span>Component Architecture</span>
                      </div>
                      <div className="space-y-1.5">
                        {concept.componentStructure.map((comp) => (
                          <div
                            key={comp.name}
                            className="p-2 rounded bg-warm-white border border-charcoal-200 text-xs font-mono"
                          >
                            <div className="font-semibold text-charcoal-900">
                              &lt;{comp.name} /&gt;
                            </div>
                            <div className="text-[11px] text-charcoal-500 font-sans">
                              {comp.role}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 text-[10px] font-mono text-charcoal-400 border-t border-charcoal-200">
                      Provenance: {concept.generationModel || "Preset Specification"}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-charcoal-200 bg-warm-white py-4 px-6 text-center text-xs text-charcoal-500 font-mono">
        FORMAS Studio &bull; Project Workspace &bull; Editorial Design System
      </footer>
    </div>
  );
}
