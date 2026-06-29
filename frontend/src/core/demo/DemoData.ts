export const DemoData = {
  scenarios: {
    floodAlert: {
      id: 'flood-alert',
      name: 'Flood Alert Response',
      initialState: {
        issues: [],
        predictions: [],
        timeStep: 0,
      }
    },
    communityCleanup: {
      id: 'community-cleanup',
      name: 'Community Cleanup',
      initialState: {
        issues: [],
        predictions: [],
        timeStep: 0,
      }
    }
  },
  
  // Deterministic mock data points
  locations: {
    shivajinagar: { lat: 18.5304, lng: 73.8477 },
    kothrud: { lat: 18.5074, lng: 73.8197 },
    vimanNagar: { lat: 18.5663, lng: 73.9168 }
  }
};
