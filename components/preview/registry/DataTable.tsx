"use client";

import React, { useState } from "react";
import { Search, ChevronDown, CheckCircle2, Clock } from "lucide-react";
import { usePreviewTheme } from "../PreviewThemeProvider";

export function DataTable() {
  const { density } = usePreviewTheme();
  const [searchTerm, setSearchTerm] = useState("");

  const rows = [
    {
      id: "TX-9041",
      entity: "Kroma Core Liquidity Pool",
      category: "Fixed Spread",
      volume: "$14,820,000",
      delta: "+1.8%",
      status: "Settled",
    },
    {
      id: "TX-9042",
      entity: "Binaural Impulse Engine v2",
      category: "Hardware Companion",
      volume: "$4,190,000",
      delta: "+8.4%",
      status: "Active",
    },
    {
      id: "TX-9043",
      entity: "Nordic Timber Structural Archive",
      category: "BIM Layer",
      volume: "$1,250,000",
      delta: "-0.5%",
      status: "Review",
    },
    {
      id: "TX-9044",
      entity: "Verdant Material Passport C2C",
      category: "Embodied Carbon",
      volume: "$8,930,000",
      delta: "+12.1%",
      status: "Settled",
    },
  ];

  const filtered = rows.filter(
    (r) =>
      r.entity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="border shadow-sm overflow-hidden"
      style={{
        backgroundColor: "var(--cp-surface)",
        borderColor: "var(--cp-border)",
        borderRadius: "var(--cp-radius)",
      }}
    >
      {/* Table Toolbar */}
      <div
        className="p-3 border-b flex items-center justify-between gap-3"
        style={{ borderColor: "var(--cp-border-subtle)" }}
      >
        <div className="relative flex-1 max-w-xs">
          <Search
            className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2"
            style={{ color: "var(--cp-secondary)" }}
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter entities..."
            className="w-full pl-8 pr-2 py-1 text-xs rounded border focus:outline-none"
            style={{
              backgroundColor: "var(--cp-bg)",
              borderColor: "var(--cp-border)",
              color: "var(--cp-primary)",
            }}
          />
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-mono">
          <button
            type="button"
            className="px-2 py-1 rounded border flex items-center gap-1"
            style={{
              borderColor: "var(--cp-border)",
              color: "var(--cp-secondary)",
            }}
          >
            <span>All Status</span>
            <ChevronDown className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Table Rows */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-sans">
          <thead>
            <tr
              className="border-b text-[10px] font-mono uppercase tracking-wider"
              style={{
                backgroundColor: "rgba(24, 24, 22, 0.02)",
                borderColor: "var(--cp-border-subtle)",
                color: "var(--cp-secondary)",
              }}
            >
              <th className="py-2.5 px-3">Reference</th>
              <th className="py-2.5 px-3">Entity Name</th>
              <th className="py-2.5 px-3">Category</th>
              <th className="py-2.5 px-3 text-right">Notional Volume</th>
              <th className="py-2.5 px-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "var(--cp-border-subtle)" }}>
            {filtered.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-black/5 transition-colors"
                style={{
                  height: density === "compact" ? "36px" : "44px",
                }}
              >
                <td className="py-2 px-3 font-mono text-[11px] font-medium" style={{ color: "var(--cp-accent)" }}>
                  {row.id}
                </td>
                <td className="py-2 px-3 font-medium" style={{ color: "var(--cp-primary)" }}>
                  {row.entity}
                </td>
                <td className="py-2 px-3 font-mono text-[11px]" style={{ color: "var(--cp-secondary)" }}>
                  {row.category}
                </td>
                <td className="py-2 px-3 text-right font-mono font-semibold" style={{ color: "var(--cp-primary)" }}>
                  {row.volume}
                </td>
                <td className="py-2 px-3 text-center">
                  <span
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono"
                    style={{
                      backgroundColor:
                        row.status === "Settled"
                          ? "rgba(5, 150, 105, 0.1)"
                          : "rgba(245, 158, 11, 0.1)",
                      color:
                        row.status === "Settled"
                          ? "var(--cp-success)"
                          : "var(--cp-warning)",
                    }}
                  >
                    {row.status === "Settled" ? (
                      <CheckCircle2 className="w-2.5 h-2.5" />
                    ) : (
                      <Clock className="w-2.5 h-2.5" />
                    )}
                    <span>{row.status}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div
        className="p-2.5 border-t text-[10px] font-mono flex items-center justify-between"
        style={{
          borderColor: "var(--cp-border-subtle)",
          color: "var(--cp-secondary)",
        }}
      >
        <span>Showing {filtered.length} of 4 records</span>
        <span>Pagination: 1/1 &bull; Virtualized</span>
      </div>
    </div>
  );
}
