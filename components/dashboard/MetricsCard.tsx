import React from "react";
import { FolderKanban, Activity, Eye, CheckCircle2, TrendingUp } from "lucide-react";
import { DashboardSummary } from "@/types/project";
import { cn } from "@/lib/utils";

interface MetricsOverviewProps {
  summary: DashboardSummary;
  className?: string;
}

export function MetricsOverview({ summary, className }: MetricsOverviewProps) {
  const cards = [
    {
      label: "Total Projects",
      value: summary.totalProjects,
      sublabel: "Across 5 studio domains",
      icon: FolderKanban,
      accent: "text-charcoal-900",
    },
    {
      label: "Active Projects",
      value: summary.activeProjects,
      sublabel: "In design & development",
      icon: Activity,
      accent: "text-brand-orange",
    },
    {
      label: "In Review",
      value: summary.inReviewProjects,
      sublabel: "Client audit & feedback",
      icon: Eye,
      accent: "text-amber-700",
    },
    {
      label: "Completed",
      value: summary.completedProjects,
      sublabel: "Shipped & archived",
      icon: CheckCircle2,
      accent: "text-emerald-700",
    },
    {
      label: "Task Velocity",
      value: `${summary.overallTaskCompletionRate}%`,
      sublabel: "Overall milestone rate",
      icon: TrendingUp,
      accent: "text-brand-orange",
    },
  ];

  return (
    <div
      className={cn(
        "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5",
        className
      )}
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-lg border border-charcoal-200 bg-warm-white p-4 shadow-subtle hover:border-charcoal-300 transition-colors flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-charcoal-500">
                {card.label}
              </span>
              <Icon className={cn("w-4 h-4", card.accent)} />
            </div>
            <div className="mt-2.5">
              <div className="text-2xl font-semibold tracking-tight text-charcoal-950 font-sans">
                {card.value}
              </div>
              <div className="text-[11px] text-charcoal-500 font-sans mt-0.5">
                {card.sublabel}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
