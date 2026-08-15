export const nationalKpis = {
  activeDisasters: {
    value: 7,
    unit: 'Disaster Zones',
    trend: '+2 this week',
    trendType: 'critical',
    label: 'Active Disasters',
    description: 'Monitored across 12 states by IMD & ISRO sensors'
  },
  agriculturalAreaAtRisk: {
    value: '18.4',
    unit: 'Lakh Hectares',
    trend: '+3.2L Ha (48h)',
    trendType: 'critical',
    label: 'Agri Area at Risk',
    description: 'Submerged, drought-stressed, or cyclone-impacted'
  },
  estimatedCropLoss: {
    value: '₹8,420',
    unit: 'Crores',
    trend: '+₹1,180 Cr projected',
    trendType: 'negative',
    label: 'Estimated Crop Loss',
    description: 'Direct economic farm-gate valuation loss'
  },
  foodSupplyAtRisk: {
    value: '12.8',
    unit: 'Lakh MT',
    trend: '24% of regional supply',
    trendType: 'negative',
    label: 'Food Supply at Risk',
    description: 'Downstream deficit over next 45 days'
  },
  districtsAtRisk: {
    value: 126,
    unit: 'Districts',
    trend: '34 Critical, 52 High',
    trendType: 'warning',
    label: 'Districts at Risk',
    description: 'Under active emergency monitoring'
  },
  criticalSupplyRoutes: {
    value: 43,
    unit: 'Corridors Blocked',
    trend: '18 bridges flooded',
    trendType: 'critical',
    label: 'Critical Supply Routes',
    description: 'National & State highways disrupted'
  },
  warehousesAffected: {
    value: 87,
    unit: 'Hubs Impacted',
    trend: '14 critical waterlog',
    trendType: 'warning',
    label: 'Warehouses Affected',
    description: 'FCI & State Warehousing Corp storage'
  },
  recoveryResourcesRequired: {
    value: '₹3,280',
    unit: 'Crores Aid',
    trend: 'Seeds + Grain + Subsidy',
    trendType: 'info',
    label: 'Recovery Resources Required',
    description: 'Emergency + Stabilization + Re-sowing pool'
  }
};

export const nationalMultiTimeline = [
  { day: 'Day 0', normalSupply: 100, projectedSupply: 100, priceIndex: 100, bufferStockDays: 45 },
  { day: 'Day 3', normalSupply: 100, projectedSupply: 82, priceIndex: 104, bufferStockDays: 41 },
  { day: 'Day 7', normalSupply: 100, projectedSupply: 68, priceIndex: 111, bufferStockDays: 34 },
  { day: 'Day 15', normalSupply: 100, projectedSupply: 61, priceIndex: 118, bufferStockDays: 26 },
  { day: 'Day 30', normalSupply: 100, projectedSupply: 72, priceIndex: 114, bufferStockDays: 22 },
  { day: 'Day 60', normalSupply: 100, projectedSupply: 86, priceIndex: 108, bufferStockDays: 31 },
  { day: 'Day 90', normalSupply: 100, projectedSupply: 96, priceIndex: 102, bufferStockDays: 40 }
];

export const activeDisasterList = [
  {
    id: 'disaster-assam-flood',
    title: 'Severe Brahmaputra Basin Flooding',
    state: 'Assam',
    type: 'Flood',
    severity: 'Critical',
    affectedArea: '4.8 Lakh Ha',
    districtsCount: 18,
    cropLossEst: '₹2,140 Cr',
    foodSupplyRisk: 'Critical (32% reduction)',
    alertLevel: 'Red Alert',
    updatedAgo: '12 mins ago',
    coordinates: [26.2006, 92.9376]
  },
  {
    id: 'disaster-bihar-flood',
    title: 'Kosi & Gandak River Inundation',
    state: 'Bihar',
    type: 'Flood',
    severity: 'High Risk',
    affectedArea: '3.2 Lakh Ha',
    districtsCount: 14,
    cropLossEst: '₹1,450 Cr',
    foodSupplyRisk: 'High (19% reduction)',
    alertLevel: 'Orange Alert',
    updatedAgo: '35 mins ago',
    coordinates: [25.0961, 85.3131]
  },
  {
    id: 'disaster-odisha-cyclone',
    title: 'Severe Coastal Storm Surge & Salinity Inundation',
    state: 'Odisha',
    type: 'Cyclone',
    severity: 'High Risk',
    affectedArea: '2.6 Lakh Ha',
    districtsCount: 11,
    cropLossEst: '₹1,120 Cr',
    foodSupplyRisk: 'High (18% reduction)',
    alertLevel: 'Orange Alert',
    updatedAgo: '1 hour ago',
    coordinates: [20.9517, 85.0985]
  },
  {
    id: 'disaster-wb-flood',
    title: 'Teesta Basin Flash Flood & Siltation',
    state: 'West Bengal',
    type: 'Flood',
    severity: 'Warning',
    affectedArea: '1.9 Lakh Ha',
    districtsCount: 8,
    cropLossEst: '₹890 Cr',
    foodSupplyRisk: 'Moderate (11% reduction)',
    alertLevel: 'Yellow Alert',
    updatedAgo: '2 hours ago',
    coordinates: [22.9868, 87.8550]
  },
  {
    id: 'disaster-mh-drought',
    title: 'Marathwada Soil Moisture Deficit Stress',
    state: 'Maharashtra',
    type: 'Drought',
    severity: 'High Risk',
    affectedArea: '3.4 Lakh Ha',
    districtsCount: 8,
    cropLossEst: '₹1,680 Cr',
    foodSupplyRisk: 'High (Pulses & Oilseeds)',
    alertLevel: 'Orange Alert',
    updatedAgo: '3 hours ago',
    coordinates: [19.7515, 75.7139]
  },
  {
    id: 'disaster-ka-drought',
    title: 'North Interior Dry Spell & Borewell Depletion',
    state: 'Karnataka',
    type: 'Drought',
    severity: 'Warning',
    affectedArea: '1.5 Lakh Ha',
    districtsCount: 6,
    cropLossEst: '₹680 Cr',
    foodSupplyRisk: 'Moderate (Maize & Millets)',
    alertLevel: 'Yellow Alert',
    updatedAgo: '4 hours ago',
    coordinates: [15.3173, 75.7139]
  },
  {
    id: 'disaster-ap-cyclone',
    title: 'Godavari Estuary Coastal Inundation',
    state: 'Andhra Pradesh',
    type: 'Cyclone',
    severity: 'Warning',
    affectedArea: '1.0 Lakh Ha',
    districtsCount: 5,
    cropLossEst: '₹460 Cr',
    foodSupplyRisk: 'Moderate (Paddy & Aquaculture)',
    alertLevel: 'Yellow Alert',
    updatedAgo: '5 hours ago',
    coordinates: [15.9129, 79.7400]
  }
];
