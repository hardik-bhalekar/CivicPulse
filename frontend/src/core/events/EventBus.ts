type EventHandler = (payload: any) => void;

class EventEmitter {
  private events: Record<string, EventHandler[]> = {};

  on(event: string, handler: EventHandler) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(handler);
    
    return () => this.off(event, handler);
  }

  off(event: string, handler: EventHandler) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(h => h !== handler);
  }

  emit(event: string, payload?: any) {
    if (!this.events[event]) return;
    this.events[event].forEach(handler => handler(payload));
  }
}

export const EventBus = new EventEmitter();

// Pre-defined event types for strict typing and usage
export const MapEvents = {
  FLY_TO: 'map:flyTo',
  ZOOM_TO: 'map:zoomTo',
  RESTORE: 'map:restore',
  FEATURE_CLICKED: 'map:featureClicked',
  HOVER_START: 'map:hoverStart',
  HOVER_END: 'map:hoverEnd',
};

export const DrawerEvents = {
  OPEN: 'drawer:open',
  CLOSE: 'drawer:close',
  CONTENT_READY: 'drawer:contentReady',
};

export const WorkspaceEvents = {
  LAYER_TOGGLED: 'workspace:layerToggled',
  TIMELINE_UPDATED: 'workspace:timelineUpdated',
};

export const SelectionEvents = {
  SELECTED: 'selection:selected',
  DESELECTED: 'selection:deselected',
  CLEARED: 'selection:cleared',
};
