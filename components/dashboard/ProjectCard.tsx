import React from "react";
import Link from "next/link";
import { Calendar, ArrowUpRight, Sparkles, CheckSquare } from "lucide-react";
import { Project } from "@/types/project";
import { StatusBadge, PriorityBadge } from "./Badges";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  onTagClick?: (tag: string) => void;
  selectedTag?: string | null;
}

export function ProjectCard({
  project,
  onTagClick,
  selectedTag,
}: ProjectCardProps) {
  const completedTasks = project.tasks.filter((t) => t.status === "done").length;
  const totalTasks = project.tasks.length;

  return (
    <div className="group rounded-xl border border-charcoal-200 bg-warm-white p-5 shadow-card hover:shadow-float hover:border-charcoal-400 transition-all flex flex-col justify-between">
      {/* Top Header: Client + Badges */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          {/* Client Avatar + Name */}
          <div className="flex items-center space-x-2.5 min-w-0">
            <div className="w-7 h-7 rounded-md bg-warm-100 border border-charcoal-200 flex items-center justify-center text-xs font-semibold text-charcoal-800 flex-shrink-0 font-mono">
              {project.client.avatarInitials}
            </div>
            <div className="truncate">
              <div className="text-xs font-medium text-charcoal-600 truncate">
                {project.client.name}
              </div>
            </div>
          </div>

          {/* Status & Priority */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <StatusBadge status={project.status} />
            <PriorityBadge priority={project.priority} />
          </div>
        </div>

        {/* Project Title & Subtitle */}
        <div className="space-y-1">
          <Link
            href={`/projects/${project.id}`}
            className="group-hover:text-brand-orange transition-colors inline-flex items-center gap-1 text-base font-semibold text-charcoal-950 tracking-tight"
          >
            <span className="line-clamp-1">{project.title}</span>
            <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all flex-shrink-0 text-brand-orange" />
          </Link>
          <p className="text-xs text-charcoal-600 line-clamp-2 leading-relaxed">
            {project.subtitle}
          </p>
        </div>
      </div>

      {/* Middle: Progress Bar & Milestone Info */}
      <div className="my-4 pt-3 border-t border-charcoal-100 space-y-2">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-charcoal-500 text-[11px] flex items-center gap-1.5">
            <CheckSquare className="w-3.5 h-3.5 text-charcoal-400" />
            <span>
              {completedTasks}/{totalTasks} Tasks
            </span>
          </span>
          <span className="font-semibold text-charcoal-900">
            {project.metrics.progressPercentage}%
          </span>
        </div>

        {/* Custom Clean Progress Bar */}
        <div className="w-full h-1.5 rounded-full bg-warm-100 overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500",
              project.metrics.progressPercentage === 100
                ? "bg-emerald-600"
                : "bg-brand-orange"
            )}
            style={{ width: `${project.metrics.progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Footer: Tags, AI specs count, and Deadline */}
      <div className="space-y-3 pt-2">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onTagClick && onTagClick(tag)}
                className={cn(
                  "px-2 py-0.5 rounded text-[10px] font-mono transition-colors",
                  isSelected
                    ? "bg-charcoal-900 text-warm-50"
                    : "bg-warm-100 text-charcoal-600 hover:bg-warm-200 hover:text-charcoal-900 border border-charcoal-200"
                )}
              >
                #{tag}
              </button>
            );
          })}
        </div>

        {/* Bottom Metadata & Workspace Link */}
        <div className="flex items-center justify-between text-[11px] text-charcoal-500 font-mono pt-1">
          <span className="flex items-center gap-1 text-charcoal-600">
            <Calendar className="w-3 h-3 text-charcoal-400" />
            <span>{project.deadlineDate}</span>
          </span>

          <div className="flex items-center gap-2">
            {project.concepts.length > 0 && (
              <span className="inline-flex items-center gap-1 text-brand-orange text-[10px] font-medium bg-brand-orange-soft px-1.5 py-0.5 rounded border border-brand-orange-border">
                <Sparkles className="w-3 h-3" />
                <span>{project.concepts.length} Concept</span>
              </span>
            )}
            <Link
              href={`/projects/${project.id}`}
              className="text-charcoal-800 hover:text-brand-orange font-medium transition-colors"
            >
              Open Studio &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
