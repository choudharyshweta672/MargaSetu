export const emergencyResourceRequirements = [
  {
    state: 'Assam',
    priority: 'CRITICAL',
    riceRequiredMT: 8700,
    seedsRequiredMT: 1240,
    seedType: 'Flood-tolerant Swarna Sub-1 & Boro Paddy',
    animalFeedMT: 620,
    fertilizerMT: 2400,
    fuelLitersLakh: 14.5,
    estimatedFinancialAidCr: 420,
    dispatchStatus: 'ALLOCATION GENERATED (READY FOR DISPATCH)',
    sourceAllocations: [
      { source: 'Punjab (FCI Ludhiana)', commodity: 'Rice Grains', quantityMT: 5200, transportMode: 'Dedicated Freight Express Rake' },
      { source: 'Haryana (Karnal Hub)', commodity: 'Certified Paddy Seeds', quantityMT: 1240, transportMode: 'High-Priority Road Convoy' },
      { source: 'West Bengal (Siliguri JOC)', commodity: 'Rice & Fodder', quantityMT: 3500, transportMode: 'Direct Truck Shuttle via Malda bypass' }
    ]
  },
  {
    state: 'Bihar',
    priority: 'HIGH',
    riceRequiredMT: 3200,
    seedsRequiredMT: 680,
    seedType: 'Short-duration Maize & Early Rabi Mustard',
    animalFeedMT: 380,
    fertilizerMT: 1200,
    fuelLitersLakh: 8.2,
    estimatedFinancialAidCr: 185,
    dispatchStatus: 'PARTIALLY DISPATCHED',
    sourceAllocations: [
      { source: 'Punjab (FCI Sangrur)', commodity: 'Wheat & Rice', quantityMT: 3200, transportMode: 'Rail Rake' },
      { source: 'UP (Gorakhpur Hub)', commodity: 'Mustard Seeds', quantityMT: 680, transportMode: 'Truck Convoy' }
    ]
  },
  {
    state: 'West Bengal',
    priority: 'MEDIUM',
    riceRequiredMT: 2400,
    seedsRequiredMT: 450,
    seedType: 'Aman Re-sowing Certified Seed',
    animalFeedMT: 260,
    fertilizerMT: 850,
    fuelLitersLakh: 5.4,
    estimatedFinancialAidCr: 110,
    dispatchStatus: 'DISPATCHED (IN TRANSIT)',
    sourceAllocations: [
      { source: 'State Buffer (Kolkata CWC)', commodity: 'Milled Rice', quantityMT: 2400, transportMode: 'Road Transport' }
    ]
  },
  {
    state: 'Odisha',
    priority: 'HIGH',
    riceRequiredMT: 1800,
    seedsRequiredMT: 520,
    seedType: 'Saline-tolerant CR Dhan 409 & Pulses',
    animalFeedMT: 310,
    fertilizerMT: 950,
    fuelLitersLakh: 6.0,
    estimatedFinancialAidCr: 140,
    dispatchStatus: 'ALLOCATION IN PROGRESS',
    sourceAllocations: [
      { source: 'Andhra Pradesh (Vijayawada)', commodity: 'Paddy Seeds & Feed', quantityMT: 1800, transportMode: 'Rail Freight' }
    ]
  },
  {
    state: 'Maharashtra (Marathwada)',
    priority: 'HIGH',
    riceRequiredMT: 1100,
    seedsRequiredMT: 890,
    seedType: 'Drought-hardy Bengal Gram & Safflower',
    animalFeedMT: 840,
    fertilizerMT: 1100,
    fuelLitersLakh: 7.5,
    estimatedFinancialAidCr: 210,
    dispatchStatus: 'CATTLE CAMP RECHARGING ACTIVE',
    sourceAllocations: [
      { source: 'Madhya Pradesh (Indore Hub)', commodity: 'Cattle Fodder & Feed', quantityMT: 840, transportMode: 'Inter-State Trucks' }
    ]
  }
];

export const nationalSurplusMatrix = [
  { state: 'Punjab', commodity: 'Wheat & Rice', availableSurplusMT: '42.0 Lakh MT', railRakesAvailable: 18, readyToDispatch: true },
  { state: 'Haryana', commodity: 'Certified Seeds & Mustard', availableSurplusMT: '28.5 Lakh MT', railRakesAvailable: 12, readyToDispatch: true },
  { state: 'Madhya Pradesh', commodity: 'Soybean Meal & Pulses', availableSurplusMT: '19.2 Lakh MT', railRakesAvailable: 9, readyToDispatch: true },
  { state: 'Andhra Pradesh', commodity: 'Rice & Fish Feed', availableSurplusMT: '16.8 Lakh MT', railRakesAvailable: 7, readyToDispatch: true }
];
