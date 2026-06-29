// Simulated data for CivicPulse City Intelligence Command Center (Pune)

// Helper to generate random coordinates around a center point
function generateRandomCoords(centerLat: number, centerLng: number, radius: number, count: number) {
  const coords = [];
  for (let i = 0; i < count; i++) {
    // Convert radius from km to degrees approximately
    const radiusInDegrees = radius / 111;
    const u = Math.random();
    const v = Math.random();
    const w = radiusInDegrees * Math.sqrt(u);
    const t = 2 * Math.PI * v;
    const lat = w * Math.cos(t) + centerLat;
    const lng = w * Math.sin(t) + centerLng;
    coords.push({ lat, lng });
  }
  return coords;
}

// 1. ISSUES
// Generate ~80 issues across Pune
const PUNE_CENTER_LAT = 18.5204;
const PUNE_CENTER_LNG = 73.8567;

const issueCategories = ['Road Damage', 'Water Leakage', 'Electrical', 'Waste Overflow', 'Drainage'];
const riskLevels = ['critical', 'high', 'medium', 'low'];
const wards = ['Shivajinagar', 'Kothrud', 'Hadapsar', 'Viman Nagar', 'Katraj', 'Sinhagad Road'];

export const seedIssues = generateRandomCoords(PUNE_CENTER_LAT, PUNE_CENTER_LNG, 10, 80).map((coord, i) => {
  const isCritical = Math.random() > 0.85;
  const isHigh = Math.random() > 0.6;
  const isMedium = Math.random() > 0.3;
  
  const risk_level = isCritical ? 'critical' : isHigh ? 'high' : isMedium ? 'medium' : 'low';
  const category = issueCategories[Math.floor(Math.random() * issueCategories.length)];
  
  // Time distributions for the slider
  // 0-24h (40%), 1d-7d (30%), 7d-30d (30%)
  const ageRand = Math.random();
  let daysOld = 0;
  if (ageRand < 0.4) daysOld = Math.random() * 1;
  else if (ageRand < 0.7) daysOld = 1 + Math.random() * 6;
  else daysOld = 7 + Math.random() * 23;
  
  const reportedAt = new Date();
  reportedAt.setDate(reportedAt.getDate() - daysOld);
  
  // SLA logic
  const slaHours = risk_level === 'critical' ? 24 : risk_level === 'high' ? 72 : 168;
  const slaDeadline = new Date(reportedAt);
  slaDeadline.setHours(slaDeadline.getHours() + slaHours);
  
  const now = new Date();
  const slaRisk = slaDeadline < now ? 'Breached' : 
                  (slaDeadline.getTime() - now.getTime()) < 43200000 ? 'Approaching' : 'Green';

  return {
    id: `iss-${i}`,
    latitude: coord.lat,
    longitude: coord.lng,
    category,
    risk_level,
    priority_score: isCritical ? 0.9 + Math.random()*0.1 : 
                    isHigh ? 0.7 + Math.random()*0.2 : 
                    0.3 + Math.random()*0.4,
    sla_risk: slaRisk,
    ward: wards[Math.floor(Math.random() * wards.length)],
    reportedAt: reportedAt.toISOString(),
    slaDeadline: slaDeadline.toISOString()
  };
});

export const criticalIssues = seedIssues
  .filter(i => i.sla_risk === 'Breached' || i.risk_level === 'critical')
  .sort((a, b) => b.priority_score - a.priority_score)
  .slice(0, 5);

// 2. WARD BOUNDARIES (Simplified GeoJSON for visual effect)
// Centers for rough boundary circles since exact polygons are large
export const wardCenters = [
  { name: 'Shivajinagar', lat: 18.5314, lng: 73.8446, health: 85 },
  { name: 'Kothrud', lat: 18.5074, lng: 73.8077, health: 78 },
  { name: 'Hadapsar', lat: 18.4966, lng: 73.9416, health: 65 },
  { name: 'Viman Nagar', lat: 18.5679, lng: 73.9143, health: 92 },
  { name: 'Katraj', lat: 18.4529, lng: 73.8588, health: 71 },
  { name: 'Sinhagad Road', lat: 18.4735, lng: 73.8166, health: 80 }
];

// Approximate boundaries as circles for Leaflet since real multipolygons take thousands of points
export const wardBoundaries = wardCenters.map(w => ({
  name: w.name,
  center: [w.lat, w.lng] as [number, number],
  radius: 3500 // roughly 3.5km coverage
}));

// 3. INFRASTRUCTURE NETWORKS
// Generate some realistic-looking polylines for the networks
// Roads: Center radiating out
export const roadNetwork = [];
for(let i=0; i<8; i++) {
  const angle = (i * Math.PI) / 4;
  const path = [];
  for(let d=0; d<15; d+=2) {
    const r = d/111;
    // Add some noise
    const noiseLat = (Math.random() - 0.5) * 0.01;
    const noiseLng = (Math.random() - 0.5) * 0.01;
    path.push([PUNE_CENTER_LAT + r*Math.cos(angle) + noiseLat, PUNE_CENTER_LNG + r*Math.sin(angle) + noiseLng] as [number, number]);
  }
  roadNetwork.push(path);
}

// Water: Following a rough river path (Mula-Mutha)
export const waterNetwork = [
  [
    [18.552, 73.801], [18.541, 73.832], [18.532, 73.854], 
    [18.535, 73.876], [18.538, 73.901], [18.525, 73.921], [18.511, 73.951]
  ] as [number, number][]
];

// Electrical: Grid-like structure
export const electricalGrid = [];
for(let lat=18.45; lat<18.60; lat+=0.04) {
  electricalGrid.push([[lat, 73.75], [lat, 73.95]] as [number, number][]);
}
for(let lng=73.75; lng<73.95; lng+=0.04) {
  electricalGrid.push([[18.45, lng], [18.60, lng]] as [number, number][]);
}

// Waste collection routes: Winding
export const wasteNetwork = [];
for(let w of wardCenters) {
  const route = [];
  let curLat = w.lat;
  let curLng = w.lng;
  for(let i=0; i<10; i++) {
    route.push([curLat, curLng] as [number, number]);
    curLat += (Math.random() - 0.5) * 0.02;
    curLng += (Math.random() - 0.5) * 0.02;
  }
  wasteNetwork.push(route);
}

// 4. ACTIVITY STREAMS
export const departmentActivity = [
  { time: '14:32', dept: 'Water Dept', action: 'Deployed to Ward 14, Pipe burst', type: 'deploy' },
  { time: '14:28', dept: 'Roads Dept', action: '3 crews active, Kothrud sector', type: 'info' },
  { time: '14:25', dept: 'Electrical', action: 'Restored power, Viman Nagar', type: 'success' },
  { time: '14:15', dept: 'Waste Mgmt', action: 'Route 44 delayed, heavy traffic', type: 'alert' },
  { time: '14:02', dept: 'Water Dept', action: 'Pressure anomaly resolved, Peth areas', type: 'success' },
  { time: '13:45', dept: 'Roads Dept', action: 'Pothole repairs complete, FC Road', type: 'success' },
  { time: '13:10', dept: 'Emergency', action: 'Tree clearance initiated, Aundh', type: 'deploy' },
];

export const verificationFeed = [
  { time: '14:30', user: 'Cit_8492', action: 'confirmed pothole at MG Road', scoreChange: '+0.2', type: 'confirm' },
  { time: '14:22', user: 'Cit_1192', action: 'disputed water leak severity, Hadapsar', scoreChange: '-0.1', type: 'dispute' },
  { time: '14:15', user: 'Cit_9921', action: 'uploaded resolution photo, Katraj', scoreChange: '+0.5', type: 'upload' },
  { time: '14:05', user: 'Cit_3341', action: 'confirmed streetlight outage', scoreChange: '+0.2', type: 'confirm' },
  { time: '13:50', user: 'Cit_7712', action: 'flagged duplicate issue, Kothrud', scoreChange: '+0.3', type: 'confirm' },
];

// 5. RESOLUTIONS
// Issues recently resolved (to show ripples on map)
export const activeResolutions = generateRandomCoords(PUNE_CENTER_LAT, PUNE_CENTER_LNG, 8, 5).map((coord, i) => ({
  id: `res-${i}`,
  latitude: coord.lat,
  longitude: coord.lng,
  category: issueCategories[Math.floor(Math.random() * issueCategories.length)],
  resolvedAt: new Date().toISOString()
}));

// 6. PREDICTIONS
export const predictionZones = generateRandomCoords(PUNE_CENTER_LAT, PUNE_CENTER_LNG, 12, 6).map((coord, i) => ({
  id: `pred-${i}`,
  latitude: coord.lat,
  longitude: coord.lng,
  riskType: ['Flood Risk', 'Grid Overload', 'Road Degradation'][Math.floor(Math.random() * 3)],
  probability: 0.6 + Math.random() * 0.35,
  radius: 1000 + Math.random() * 2000
}));
