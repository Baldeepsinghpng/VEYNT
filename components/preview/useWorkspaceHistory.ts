"use client";

import { useState, useCallback } from "react";
import { StructuredDesignConcept } from "@/types/concept";

export function useWorkspaceHistory(initialConcept: StructuredDesignConcept) {
  const [past, setPast] = useState<StructuredDesignConcept[]>([]);
  const [present, setPresent] = useState<StructuredDesignConcept>(initialConcept);
  const [future, setFuture] = useState<StructuredDesignConcept[]>([]);
  const [original] = useState<StructuredDesignConcept>(initialConcept);
  const [isDirty, setIsDirty] = useState<boolean>(false);

  // Update concept with history entry
  const setConceptWithHistory = useCallback((newConcept: StructuredDesignConcept) => {
    setPast((prev) => [...prev, present]);
    setPresent(newConcept);
    setFuture([]);
    setIsDirty(true);
  }, [present]);

  // Undo action
  const undo = useCallback(() => {
    if (past.length === 0) return;

    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);

    setPast(newPast);
    setFuture((prev) => [present, ...prev]);
    setPresent(previous);
    setIsDirty(true);
  }, [past, present]);

  // Redo action
  const redo = useCallback(() => {
    if (future.length === 0) return;

    const next = future[0];
    const newFuture = future.slice(1);

    setPast((prev) => [...prev, present]);
    setPresent(next);
    setFuture(newFuture);
    setIsDirty(true);
  }, [future, present]);

  // Reset to original generated specification
  const resetToOriginal = useCallback(() => {
    setPast((prev) => [...prev, present]);
    setPresent(original);
    setFuture([]);
    setIsDirty(false);
  }, [original, present]);

  // Mark clean (e.g. after saving)
  const markSaved = useCallback(() => {
    setIsDirty(false);
  }, []);

  return {
    concept: present,
    setConcept: setConceptWithHistory,
    undo,
    redo,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    resetToOriginal,
    isDirty,
    markSaved,
  };
}
