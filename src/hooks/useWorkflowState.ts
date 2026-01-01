import { useState, useCallback } from 'react';
import type { WorkflowState } from '../types/workflow';

interface HistoryEntry {
  past: WorkflowState[];
  present: WorkflowState;
  future: WorkflowState[];
}

const initialState: WorkflowState = {
  nodes: [],
  connections: [],
  name: 'My Workflow',
};

export function useWorkflowState() {
  const [history, setHistory] = useState<HistoryEntry>({
    past: [],
    present: initialState,
    future: [],
  });

  const setState = useCallback((newState: WorkflowState | ((prev: WorkflowState) => WorkflowState)) => {
    setHistory(prev => {
      const nextState = typeof newState === 'function' ? newState(prev.present) : newState;
      return {
        past: [...prev.past, prev.present],
        present: nextState,
        future: [],
      };
    });
  }, []);

  const undo = useCallback(() => {
    setHistory(prev => {
      if (prev.past.length === 0) return prev;
      const newPast = [...prev.past];
      const newPresent = newPast.pop()!;
      return {
        past: newPast,
        present: newPresent,
        future: [prev.present, ...prev.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setHistory(prev => {
      if (prev.future.length === 0) return prev;
      const newFuture = [...prev.future];
      const newPresent = newFuture.shift()!;
      return {
        past: [...prev.past, prev.present],
        present: newPresent,
        future: newFuture,
      };
    });
  }, []);

  return {
    state: history.present,
    setState,
    undo,
    redo,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
  };
}
