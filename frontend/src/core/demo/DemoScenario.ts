export interface DemoAction {
  timeOffsetMs: number;
  type: 'ADD_ISSUE' | 'UPDATE_ISSUE' | 'ADD_PREDICTION' | 'UPDATE_TIMELINE' | 'FLY_TO';
  payload: any;
}

export interface DemoScenarioDefinition {
  id: string;
  name: string;
  actions: DemoAction[];
}

import { DemoData } from './DemoData';

export const FloodScenario: DemoScenarioDefinition = {
  id: 'flood-alert',
  name: 'Flood Alert Response',
  actions: [
    {
      timeOffsetMs: 1000,
      type: 'ADD_PREDICTION',
      payload: {
        id: 'pred-1',
        zone: 'Shivajinagar North',
        latitude: DemoData.locations.shivajinagar.lat,
        longitude: DemoData.locations.shivajinagar.lng,
        risk_score: 0.85,
        type: 'Water'
      }
    },
    {
      timeOffsetMs: 2500,
      type: 'ADD_ISSUE',
      payload: {
        id: 'issue-1',
        category: 'Water Logging',
        risk_level: 'critical',
        priority_score: 95,
        sla_risk: 'Approaching',
        latitude: DemoData.locations.shivajinagar.lat + 0.001,
        longitude: DemoData.locations.shivajinagar.lng - 0.001,
      }
    },
    {
      timeOffsetMs: 3000,
      type: 'FLY_TO',
      payload: { lat: DemoData.locations.shivajinagar.lat, lng: DemoData.locations.shivajinagar.lng, zoom: 15 }
    },
    {
      timeOffsetMs: 4500,
      type: 'UPDATE_TIMELINE',
      payload: { text: 'Critical SLA Risk: Water Logging detected', dotColor: 'bg-[#A63D40]' }
    }
  ]
};
