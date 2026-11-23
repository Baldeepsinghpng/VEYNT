"use client";

import React, { useState } from "react";
import { usePreviewTheme } from "../PreviewThemeProvider";

export function FormControls() {
  const { density } = usePreviewTheme();
  const [toggleState, setToggleState] = useState(true);
  const [selectVal, setSelectVal] = useState("Balanced");

  return (
    <div
      className="border shadow-sm p-4 space-y-4"
      style={{
        backgroundColor: "var(--cp-surface)",
        borderColor: "var(--cp-border)",
        borderRadius: "var(--cp-radius)",
      }}
    >
      <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--cp-border-subtle)" }}>
        <h4
          className="text-xs font-semibold"
          style={{
            fontFamily: "var(--cp-font-heading)",
            color: "var(--cp-primary)",
          }}
        >
          Interactive Controls &amp; Form Tokens
        </h4>
        <span
          className="text-[10px] font-mono px-1.5 py-0.5 rounded"
          style={{
            backgroundColor: "rgba(255, 79, 0, 0.1)",
            color: "var(--cp-accent)",
          }}
        >
          ATOMS V1
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        {/* Button Variants */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono uppercase" style={{ color: "var(--cp-secondary)" }}>
            Button States
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="px-3 py-1.5 rounded text-xs font-medium font-sans shadow-sm transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--cp-accent)",
                color: "#FFFFFF",
                borderRadius: "var(--cp-radius)",
              }}
            >
              Primary Action
            </button>
            <button
              type="button"
              className="px-3 py-1.5 rounded text-xs font-medium font-sans border transition-colors"
              style={{
                backgroundColor: "var(--cp-surface)",
                borderColor: "var(--cp-border)",
                color: "var(--cp-primary)",
                borderRadius: "var(--cp-radius)",
              }}
            >
              Secondary
            </button>
          </div>
        </div>

        {/* Input & Select */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono uppercase" style={{ color: "var(--cp-secondary)" }}>
            Select Filter
          </label>
          <select
            value={selectVal}
            onChange={(e) => setSelectVal(e.target.value)}
            className="w-full p-1.5 text-xs rounded border focus:outline-none"
            style={{
              backgroundColor: "var(--cp-bg)",
              borderColor: "var(--cp-border)",
              color: "var(--cp-primary)",
              borderRadius: "var(--cp-radius)",
            }}
          >
            <option value="Balanced">Balanced Density</option>
            <option value="Compact">Compact View</option>
            <option value="Relaxed">Relaxed Margins</option>
          </select>
        </div>

        {/* Toggle Switch */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono uppercase" style={{ color: "var(--cp-secondary)" }}>
            Stream Mode
          </label>
          <div className="flex items-center justify-between p-1.5 rounded border" style={{ borderColor: "var(--cp-border)", backgroundColor: "var(--cp-bg)" }}>
            <span className="text-xs" style={{ color: "var(--cp-primary)" }}>
              Real-time Poll
            </span>
            <button
              type="button"
              onClick={() => setToggleState(!toggleState)}
              className="w-8 h-4 rounded-full transition-colors relative flex items-center p-0.5"
              style={{
                backgroundColor: toggleState
                  ? "var(--cp-accent)"
                  : "rgba(24, 24, 22, 0.2)",
              }}
            >
              <div
                className="w-3 h-3 rounded-full bg-white shadow-sm transition-transform"
                style={{
                  transform: toggleState ? "translateX(16px)" : "translateX(0px)",
                }}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
