"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { EventBus, WorkspaceEvents, DrawerEvents, SelectionEvents } from '../events/EventBus';

interface WorkspaceState {
  activeLayers: string[];
  drawerOpen: boolean;
  drawerType: string | null;
  drawerPayload: any;
  selection: any;
  timeStep: number;
}

interface WorkspaceContextProps extends WorkspaceState {
  toggleLayer: (layerId: string) => void;
  setTimeStep: (step: number) => void;
}

const WorkspaceContext = createContext<WorkspaceContextProps | undefined>(undefined);

export function WorkspaceProvider({ children, initialLayers = [] }: { children: React.ReactNode, initialLayers?: string[] }) {
  const [state, setState] = useState<WorkspaceState>({
    activeLayers: initialLayers,
    drawerOpen: false,
    drawerType: null,
    drawerPayload: null,
    selection: { type: null, id: null, multi: [] },
    timeStep: 0,
  });

  useEffect(() => {
    const unsubDrawerOpen = EventBus.on(DrawerEvents.OPEN, (payload: { type: string, payload: any }) => {
      setState(s => ({ ...s, drawerOpen: true, drawerType: payload.type, drawerPayload: payload.payload }));
    });
    const unsubDrawerClose = EventBus.on(DrawerEvents.CLOSE, () => {
      setState(s => ({ ...s, drawerOpen: false }));
      // Intentionally not clearing payload to allow out-animation
    });
    const unsubSelect = EventBus.on(SelectionEvents.SELECTED, (sel: any) => {
      setState(s => ({ ...s, selection: sel }));
    });
    const unsubDeselect = EventBus.on(SelectionEvents.CLEARED, () => {
      setState(s => ({ ...s, selection: { type: null, id: null, multi: [] } }));
    });

    return () => {
      unsubDrawerOpen();
      unsubDrawerClose();
      unsubSelect();
      unsubDeselect();
    };
  }, []);

  const toggleLayer = (layerId: string) => {
    setState(s => {
      const newLayers = s.activeLayers.includes(layerId)
        ? s.activeLayers.filter(id => id !== layerId)
        : [...s.activeLayers, layerId];
      EventBus.emit(WorkspaceEvents.LAYER_TOGGLED, { layerId, active: !s.activeLayers.includes(layerId) });
      return { ...s, activeLayers: newLayers };
    });
  };

  const setTimeStep = (step: number) => {
    setState(s => ({ ...s, timeStep: step }));
    EventBus.emit(WorkspaceEvents.TIMELINE_UPDATED, { step });
  };

  return (
    <WorkspaceContext.Provider value={{ ...state, toggleLayer, setTimeStep }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("useWorkspace must be used within a WorkspaceProvider");
  return context;
}
