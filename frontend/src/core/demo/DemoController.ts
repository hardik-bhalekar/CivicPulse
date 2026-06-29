import { EventBus, MapEvents, WorkspaceEvents } from '../events/EventBus';
import { DemoScenarioDefinition, DemoAction } from './DemoScenario';

export class DemoController {
  private static activeTimeouts: NodeJS.Timeout[] = [];
  private static isPlaying = false;

  static play(scenario: DemoScenarioDefinition) {
    if (this.isPlaying) this.stop();
    this.isPlaying = true;

    scenario.actions.forEach((action: DemoAction) => {
      const timeout = setTimeout(() => {
        this.executeAction(action);
      }, action.timeOffsetMs);
      this.activeTimeouts.push(timeout);
    });
  }

  static stop() {
    this.activeTimeouts.forEach(clearTimeout);
    this.activeTimeouts = [];
    this.isPlaying = false;
  }

  private static executeAction(action: DemoAction) {
    switch (action.type) {
      case 'FLY_TO':
        EventBus.emit(MapEvents.FLY_TO, action.payload);
        break;
      case 'UPDATE_TIMELINE':
        EventBus.emit(WorkspaceEvents.TIMELINE_UPDATED, action.payload);
        break;
      case 'ADD_ISSUE':
        // In a real Redux/Zustand app, this would dispatch to the store.
        // For our EventBus-driven app, we emit a specific state mutation event.
        EventBus.emit('demo:addIssue', action.payload);
        break;
      case 'ADD_PREDICTION':
        EventBus.emit('demo:addPrediction', action.payload);
        break;
    }
  }
}
