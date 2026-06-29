import { EventBus, MapEvents } from '../events/EventBus';

export class CameraController {
  // Dispatches an event that the LiveMap will listen to.
  // The actual leaflet Map instance lives in LiveMap and executes the flyTo.

  static flyTo(lat: number, lng: number, zoom: number = 15) {
    EventBus.emit(MapEvents.FLY_TO, { lat, lng, zoom });
  }

  static focusEntity(lat: number, lng: number) {
    // A slightly offset focus so the drawer doesn't cover the entity
    EventBus.emit(MapEvents.FLY_TO, { lat, lng, zoom: 16, offsetRight: true });
  }

  static restore() {
    EventBus.emit(MapEvents.RESTORE);
  }
}
