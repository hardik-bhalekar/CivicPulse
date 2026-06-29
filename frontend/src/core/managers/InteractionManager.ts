import { EventBus, DrawerEvents, MapEvents, SelectionEvents } from '../events/EventBus';
import { SelectionManager } from './SelectionManager';
import { CameraController } from '../controllers/CameraController';

export class InteractionManager {
  static initialize() {
    // Global keyboard listener for Esc
    window.addEventListener('keydown', this.handleKeyDown);
    
    // Subscribe to map clicks to clear selection and close drawers
    EventBus.on('map:click', () => {
      this.clearFocus();
    });
  }

  static handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      this.clearFocus();
    }
  };

  static focusEntity(entityType: string, entityId: string, payload: any) {
    // 1. Update selection
    SelectionManager.select(entityType, entityId);
    
    // 2. Open drawer with payload
    EventBus.emit(DrawerEvents.OPEN, { type: entityType, payload });
    
    // 3. Move camera if it has coords
    if (payload.latitude && payload.longitude) {
      CameraController.focusEntity(payload.latitude, payload.longitude);
    }
  }

  static clearFocus() {
    SelectionManager.clear();
    EventBus.emit(DrawerEvents.CLOSE);
  }

  static handleHoverStart(entityType: string, entityId: string) {
    EventBus.emit(MapEvents.HOVER_START, { type: entityType, id: entityId });
  }

  static handleHoverEnd() {
    EventBus.emit(MapEvents.HOVER_END);
  }
}
