export const logisticsOverview = {
  blockedRoads: 42,
  damagedBridges: 18,
  delayedRoutes: 67,
  averageFreightCostSurge: '+24%',
  averageDeliveryDelay: '4.8 Days',
  activeFreightRakes: 14,
  inlandWaterwayBarges: 6,
  criticalCorridorState: 'SEVERE CONGESTION (Siliguri Chokepoint)'
};

export const alternativeRoutes = [
  {
    id: 'route-guwahati-patna-main',
    name: 'Primary Trans-Eastern Food Corridor (NH-27)',
    origin: 'Guwahati / Nagaon Hub, Assam',
    destination: 'Patna / Purnia Feeder Hub, Bihar',
    standardDistanceKm: 760,
    standardTransitHours: 22,
    status: 'BLOCKED / SUBMERGED',
    blockageReason: 'NH-27 submerged under 3.5 ft water at 3 points; Kapili bridge scouring at Lumding',
    delayIncurred: '+110 hours (Indefinite halt)',
    freightCostPerTruck: '₹48,000',
    riskLevel: 'CRITICAL',
    pathPoints: [
      { name: 'Nagaon', status: 'Blocked (Flooded)' },
      { name: 'Guwahati', status: 'Congested' },
      { name: 'Bongaigaon', status: 'Slow Moving' },
      { name: 'Siliguri', status: 'Choked' },
      { name: 'Purnia', status: 'Accessible' }
    ]
  },
  {
    id: 'route-guwahati-wb-patna-alt',
    name: 'AI Recommended Corridor: Siliguri-Malda Bypass Route',
    origin: 'Guwahati / Assam Border Hub',
    destination: 'Patna / Bihar Feeder Hub',
    standardDistanceKm: 902,
    standardTransitHours: 31,
    status: 'OPTIMIZED ALTERNATIVE (ACTIVE)',
    blockageReason: 'Elevated bypass via NH-31D & NH-12 through Malda-Bhagalpur bridge',
    additionalDistanceKm: '+142 km',
    timeSavedVsStalled: 'Saved 4.4 Days (From 7.4d to 3.0d)',
    additionalCost: '+₹18,400 / 25T Truck',
    freightCostPerTruck: '₹66,400',
    efficiencyScore: 88,
    riskLevel: 'INFO',
    greenCorridorPriority: 'High - Green Corridor FASTag Pass Active',
    pathPoints: [
      { name: 'Guwahati Outskirts', status: 'Green Corridor Pass' },
      { name: 'Alipurduar Elevated bypass', status: 'Clear (Single lane convoy)' },
      { name: 'Siliguri East Ring', status: 'Traffic police escort active' },
      { name: 'Malda High Causeway', status: 'Clear' },
      { name: 'Bhagalpur Vikramshila Bridge', status: 'Fully Operational' },
      { name: 'Patna / Purnia Depot', status: 'Receiving Dock Ready' }
    ]
  },
  {
    id: 'route-silchar-meghalaya',
    name: 'Barak Valley Southern Lifeline (NH-6)',
    origin: 'Guwahati Hub',
    destination: 'Silchar / Cachar Valley',
    standardDistanceKm: 310,
    standardTransitHours: 11,
    status: 'RESTRICTED / LANDSLIDE RISK',
    blockageReason: 'East Jaintia Hills mudslides; only single-axle light trucks permitted at night',
    additionalDistanceKm: '+65 km (Alternate via Haflong)',
    additionalCost: '+₹12,000 / Truck',
    freightCostPerTruck: '₹38,000',
    efficiencyScore: 54,
    riskLevel: 'HIGH',
    pathPoints: [
      { name: 'Guwahati', status: 'Clear' },
      { name: 'Shillong Bypass', status: 'Clear' },
      { name: 'Sonapur Tunnel', status: 'Slow (Debris cleared)' },
      { name: 'Silchar Entry', status: 'Open for essentials only' }
    ]
  },
  {
    id: 'route-inland-waterway-nw2',
    name: 'National Waterway 2 (NW-2) Riverine Barge Link',
    origin: 'Pandu Port, Guwahati',
    destination: 'Dhubri River Terminal / West Bengal border',
    standardDistanceKm: 260,
    standardTransitHours: 18,
    status: 'EMERGENCY CARGO BARGE ACTIVE',
    blockageReason: 'Bypasses all road waterlogging; 2 Ro-Pax vessels carrying 1,600 MT grain each',
    additionalDistanceKm: 'Direct River Line',
    additionalCost: '-18% vs Heavy Road Freight',
    freightCostPerTruck: '₹14,200 equivalent per TEU',
    efficiencyScore: 94,
    riskLevel: 'SAFE',
    pathPoints: [
      { name: 'Pandu River Port', status: '24x7 Grain Crane Loading' },
      { name: 'Tezpur Jetty', status: 'Discharge Point 1' },
      { name: 'Dhubri Multi-Modal Terminal', status: 'Discharge Point 2 (Clear)' }
    ]
  }
];

export const supplyChainNodes = [
  { step: 'Farm Gate', status: 'Disrupted (Submerged)', time: 'T - 0d', icon: 'Tractor', details: 'Submerged fields, harvest stalled' },
  { step: 'Rural Collection Center', status: 'Partial Inundation', time: 'T + 6h', icon: 'Warehouse', details: 'Wet crop sorting & drying' },
  { step: 'Primary APMC Mandi', status: 'Severe Drop (-32%)', time: 'T + 1d', icon: 'Store', details: 'Auction floor partially flooded' },
  { step: 'FCI / CWC Warehouse', status: 'Stock Relocation', time: 'T + 2d', icon: 'Building2', details: 'Elevated silo dispatch' },
  { step: 'Logistics Corridor', status: 'Rerouted (+142km)', time: 'T + 4d', icon: 'Truck', details: 'NH-31 Malda bypass active' },
  { step: 'Distribution / PDS', status: 'Relief Ration Active', time: 'T + 5d', icon: 'ShoppingBag', details: 'Fair price shop buffer distribution' }
];
