"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Plus,
  X,
  Sparkles,
  Layers,
  ArrowRight,
  Menu,
} from "lucide-react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { MetricsOverview } from "@/components/dashboard/MetricsCard";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { ProjectsService } from "@/lib/data/projects-service";
import { Project, ProjectStatus, DashboardSummary } from "@/types/project";
import { cn } from "@/lib/utils";

type FilterStatus = "all" | ProjectStatus;
type SortOption = "priority" | "progress" | "deadline" | "recent";

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedStatus, setSelectedStatus] = useState<FilterStatus>("all");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("priority");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Initial data load using ProjectsService
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const [allProjects, dashSummary] = await Promise.all([
          ProjectsService.getAllProjects(),
          ProjectsService.getDashboardSummary(),
        ]);
        setProjects(allProjects);
        setSummary(dashSummary);
      } catch (err) {
        console.error("Failed to load project database", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Compute status pill counts dynamically
  const statusCounts = useMemo(() => {
    return {
      all: projects.length,
      in_progress: projects.filter((p) => p.status === "in_progress").length,
      review: projects.filter((p) => p.status === "review").length,
      ideation: projects.filter((p) => p.status === "ideation").length,
      completed: projects.filter((p) => p.status === "completed").length,
    };
  }, [projects]);

  // Priority weight helper for sorting
  const priorityWeights: Record<string, number> = {
    urgent: 4,
    high: 3,
    medium: 2,
    low: 1,
  };

  // Filtered and sorted projects
  const filteredProjects = useMemo(() => {
    let result = [...projects];

    // Status filter
    if (selectedStatus !== "all") {
      result = result.filter((p) => p.status === selectedStatus);
    }

    // Tag filter
    if (selectedTag) {
      const target = selectedTag.toLowerCase();
      result = result.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === target)
      );
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.client.name.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "priority") {
        return (
          (priorityWeights[b.priority] || 0) - (priorityWeights[a.priority] || 0)
        );
      }
      if (sortBy === "progress") {
        return b.metrics.progressPercentage - a.metrics.progressPercentage;
      }
      if (sortBy === "deadline") {
        return (
          new Date(a.deadlineDate).getTime() - new Date(b.deadlineDate).getTime()
        );
      }
      // default: recent
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

    return result;
  }, [projects, selectedStatus, selectedTag, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedStatus("all");
    setSelectedTag(null);
    setSortBy("priority");
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTag((prev) => (prev === tag ? null : tag));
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
            FORMAS Studio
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
          <div
            className="flex-1"
            onClick={() => setMobileSidebarOpen(false)}
          />
        </div>
      )}

      {/* Desktop Persistent Sidebar */}
      <div className="hidden md:block flex-shrink-0">
        <Sidebar totalProjectsCount={projects.length} />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 px-4 sm:px-8 py-8 space-y-8 max-w-7xl">
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-200 pb-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs font-mono text-charcoal-500 uppercase tracking-wider">
              <span>Studio Workspace</span>
              <span>/</span>
              <span className="text-charcoal-800">Executive Overview</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-charcoal-950 tracking-tight">
              Design &amp; Technology Portfolio
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 max-w-2xl">
              Real-time project telemetry, milestone progress, and structured AI design specifications across 5 enterprise domains.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/studio"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium bg-brand-orange-soft text-brand-orange hover:bg-brand-orange hover:text-white border border-brand-orange-border transition-colors shadow-subtle group"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Launch AI Studio</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* 1. Metrics Summary Cards */}
        {summary ? (
          <section aria-label="Executive Metrics">
            <MetricsOverview summary={summary} />
          </section>
        ) : (
          <div className="h-24 rounded-lg bg-warm-100 animate-pulse border border-charcoal-200" />
        )}

        {/* 2. Controls & Search Toolbar */}
        <div className="space-y-4 pt-2">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by name, client, tags, or description..."
                className="w-full pl-9 pr-9 py-2 rounded-md bg-warm-white border border-charcoal-200 text-xs text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange shadow-subtle transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-700"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort & View Mode Toggles */}
            <div className="flex items-center gap-2.5 self-end lg:self-auto">
              {/* Sort Selector */}
              <div className="flex items-center space-x-1.5 text-xs text-charcoal-600 font-mono">
                <SlidersHorizontal className="w-3.5 h-3.5 text-charcoal-400" />
                <span className="hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-warm-white border border-charcoal-200 rounded-md py-1.5 px-2.5 text-xs text-charcoal-800 focus:outline-none focus:border-charcoal-400 cursor-pointer shadow-subtle"
                >
                  <option value="priority">Priority (Urgent first)</option>
                  <option value="progress">Progress % (High to Low)</option>
                  <option value="deadline">Deadline (Earliest)</option>
                  <option value="recent">Recently Updated</option>
                </select>
              </div>

              {/* View Toggle (Grid / List) */}
              <div className="inline-flex rounded-md border border-charcoal-200 bg-warm-white p-0.5 shadow-subtle">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "p-1.5 rounded transition-colors",
                    viewMode === "grid"
                      ? "bg-charcoal-900 text-warm-50 shadow-subtle"
                      : "text-charcoal-500 hover:text-charcoal-900"
                  )}
                  aria-label="Grid view"
                  title="Grid view"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "p-1.5 rounded transition-colors",
                    viewMode === "list"
                      ? "bg-charcoal-900 text-warm-50 shadow-subtle"
                      : "text-charcoal-500 hover:text-charcoal-900"
                  )}
                  aria-label="Compact list view"
                  title="List view"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Status Tabs Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-b border-charcoal-200 pb-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: "All Projects", count: statusCounts.all },
                {
                  id: "in_progress",
                  label: "In Progress",
                  count: statusCounts.in_progress,
                },
                {
                  id: "review",
                  label: "In Review",
                  count: statusCounts.review,
                },
                {
                  id: "ideation",
                  label: "Ideation",
                  count: statusCounts.ideation,
                },
                {
                  id: "completed",
                  label: "Completed",
                  count: statusCounts.completed,
                },
              ].map((tab) => {
                const isActive = selectedStatus === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() =>
                      setSelectedStatus(tab.id as FilterStatus)
                    }
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                      isActive
                        ? "bg-charcoal-900 text-warm-50 shadow-subtle"
                        : "bg-warm-100 text-charcoal-700 hover:bg-warm-200 hover:text-charcoal-900"
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        "text-[10px] font-mono px-1.5 py-0.2 rounded",
                        isActive
                          ? "bg-charcoal-800 text-warm-200"
                          : "bg-warm-200 text-charcoal-600"
                      )}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Tag Filter Pill */}
            {selectedTag && (
              <div className="flex items-center gap-1.5 text-xs font-mono bg-charcoal-900 text-warm-50 px-2.5 py-1 rounded-full shadow-subtle">
                <span>Tag: #{selectedTag}</span>
                <button
                  type="button"
                  onClick={() => setSelectedTag(null)}
                  className="hover:text-brand-orange"
                  aria-label="Remove tag filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 3. Project Display Grid or List */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-64 rounded-xl bg-warm-100 animate-pulse border border-charcoal-200"
              />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <EmptyState
            query={searchQuery || (selectedTag ? `#${selectedTag}` : undefined)}
            onReset={handleResetFilters}
          />
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onTagClick={handleTagToggle}
                selectedTag={selectedTag}
              />
            ))}
          </div>
        ) : (
          /* Compact Editorial List View */
          <div className="rounded-xl border border-charcoal-200 bg-warm-white overflow-hidden shadow-subtle">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-warm-100 text-charcoal-600 font-mono uppercase text-[10px] tracking-wider border-b border-charcoal-200">
                  <tr>
                    <th className="py-3 px-4">Project &amp; Client</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Priority</th>
                    <th className="py-3 px-4">Progress</th>
                    <th className="py-3 px-4">Deadline</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-100">
                  {filteredProjects.map((p) => (
                    <tr
                      key={p.id}
                      className="hover:bg-warm-50 transition-colors group"
                    >
                      <td className="py-3.5 px-4">
                        <Link
                          href={`/projects/${p.id}`}
                          className="font-medium text-charcoal-900 group-hover:text-brand-orange transition-colors"
                        >
                          {p.title}
                        </Link>
                        <div className="text-[11px] text-charcoal-500 font-mono">
                          {p.client.name} &bull; {p.client.industry}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="capitalize text-charcoal-700 font-mono text-[11px]">
                          {p.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] uppercase">
                        <span
                          className={cn(
                            p.priority === "urgent"
                              ? "text-brand-orange font-semibold"
                              : "text-charcoal-600"
                          )}
                        >
                          {p.priority}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono">
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-1.5 bg-warm-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-brand-orange rounded-full"
                              style={{ width: `${p.metrics.progressPercentage}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-charcoal-700">
                            {p.metrics.progressPercentage}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-charcoal-500">
                        {p.deadlineDate}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <Link
                          href={`/projects/${p.id}`}
                          className="inline-flex items-center text-xs font-medium text-charcoal-700 hover:text-brand-orange"
                        >
                          Open &rarr;
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
