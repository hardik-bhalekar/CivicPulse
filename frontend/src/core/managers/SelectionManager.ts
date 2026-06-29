import { EventBus, SelectionEvents } from '../events/EventBus';

interface SelectionState {
  type: string | null;
  id: string | null;
  multi: string[];
}

export class SelectionManager {
  private static state: SelectionState = {
    type: null,
    id: null,
    multi: []
  };

  static select(type: string, id: string, addMulti = false) {
    if (addMulti) {
      this.state.multi.push(id);
    } else {
      this.state.type = type;
      this.state.id = id;
      this.state.multi = [id];
    }
    
    EventBus.emit(SelectionEvents.SELECTED, { ...this.state });
  }

  static clear() {
    this.state = { type: null, id: null, multi: [] };
    EventBus.emit(SelectionEvents.CLEARED);
  }

  static getSelection() {
    return this.state;
  }
}
