import React from "react";
import { cn } from "@/lib/utils";
import { ProjectStatus, ProjectPriority } from "@/types/project";

interface StatusBadgeProps {
  status: ProjectStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const configs: Record<
    ProjectStatus,
    { label: string; bg: string; text: string; dot: string; border: string }
  > = {
    ideation: {
      label: "Ideation",
      bg: "bg-warm-100",
      text: "text-charcoal-700",
      dot: "bg-charcoal-400",
      border: "border-charcoal-200",
    },
    in_progress: {
      label: "In Progress",
      bg: "bg-brand-orange-soft",
      text: "text-brand-orange",
      dot: "bg-brand-orange",
      border: "border-brand-orange-border",
    },
    review: {
      label: "In Review",
      bg: "bg-amber-50",
      text: "text-amber-800",
      dot: "bg-amber-600",
      border: "border-amber-200",
    },
    completed: {
      label: "Completed",
      bg: "bg-emerald-50",
      text: "text-emerald-800",
      dot: "bg-emerald-600",
      border: "border-emerald-200",
    },
    archived: {
      label: "Archived",
      bg: "bg-charcoal-100",
      text: "text-charcoal-500",
      dot: "bg-charcoal-400",
      border: "border-charcoal-200",
    },
  };

  const config = configs[status] || configs.ideation;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium border transition-colors",
        config.bg,
        config.text,
        config.border,
        className
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", config.dot)} />
      {config.label}
    </span>
  );
}

interface PriorityBadgeProps {
  priority: ProjectPriority;
  className?: string;
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  const configs: Record<
    ProjectPriority,
    { label: string; text: string; border: string }
  > = {
    low: {
      label: "Low Priority",
      text: "text-charcoal-500",
      border: "border-charcoal-200 bg-warm-50",
    },
    medium: {
      label: "Medium",
      text: "text-charcoal-700",
      border: "border-charcoal-300 bg-warm-100",
    },
    high: {
      label: "High Priority",
      text: "text-charcoal-900 font-semibold",
      border: "border-charcoal-400 bg-warm-100",
    },
    urgent: {
      label: "Urgent",
      text: "text-brand-orange font-semibold",
      border: "border-brand-orange-border bg-brand-orange-soft",
    },
  };

  const config = configs[priority];

  return (
    <span
      className={cn(
        "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider border",
        config.text,
        config.border,
        className
      )}
    >
      {config.label}
    </span>
  );
}
