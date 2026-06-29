"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { DemoController } from './DemoController';
import { FloodScenario } from './DemoScenario';
import { EventBus } from '../events/EventBus';

interface DemoState {
  issues: any[];
  predictions: any[];
}

const DemoContext = createContext<{ state: DemoState, playScenario: () => void } | undefined>(undefined);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>({
    issues: [],
    predictions: []
  });

  useEffect(() => {
    const unsubIssue = EventBus.on('demo:addIssue', (issue) => {
      setState(s => ({ ...s, issues: [...s.issues, issue] }));
    });
    const unsubPred = EventBus.on('demo:addPrediction', (pred) => {
      setState(s => ({ ...s, predictions: [...s.predictions, pred] }));
    });

    return () => {
      unsubIssue();
      unsubPred();
    };
  }, []);

  const playScenario = () => {
    DemoController.play(FloodScenario);
  };

  return (
    <DemoContext.Provider value={{ state, playScenario }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
