import React from "react";
import { SearchX, RotateCcw } from "lucide-react";

interface EmptyStateProps {
  query?: string;
  onReset: () => void;
}

export function EmptyState({ query, onReset }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-charcoal-300 bg-warm-white/60 p-12 text-center space-y-4 my-6">
      <div className="w-10 h-10 rounded-full bg-warm-200 border border-charcoal-200 flex items-center justify-center mx-auto text-charcoal-500">
        <SearchX className="w-5 h-5" />
      </div>
      <div className="space-y-1 max-w-sm mx-auto">
        <h3 className="text-sm font-semibold text-charcoal-900">
          No matching design projects
        </h3>
        <p className="text-xs text-charcoal-500 leading-relaxed">
          {query
            ? `No projects matched the search criteria "${query}". Try adjusting keywords or clearing active filters.`
            : "No projects match the currently selected filter."}
        </p>
      </div>
      <div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium bg-charcoal-900 text-warm-50 hover:bg-charcoal-800 transition-colors shadow-subtle"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Filters</span>
        </button>
      </div>
    </div>
  );
}
