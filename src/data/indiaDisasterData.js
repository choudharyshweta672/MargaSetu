export const stateDisasterProfiles = [
  {
    id: 'assam',
    name: 'Assam',
    hindiName: 'असम',
    riskLevel: 'CRITICAL',
    riskColor: 'red',
    disasterType: 'Flood',
    disasterSubtype: 'Brahmaputra Severe Inundation',
    affectedDistricts: 18,
    totalDistricts: 35,
    affectedAgriArea: '4.8 Lakh Ha',
    estimatedCropLoss: '₹2,140 Cr',
    productionLoss: '8.7 Lakh MT',
    foodSupplyImpact: 'CRITICAL',
    mandiSupplyDrop: '-32%',
    pricePressure: '+12% (Rice/Veggies)',
    farmersAffected: '2.8 Lakh',
    villagesAffected: 1240,
    criticalCommodities: ['Paddy / Rice', 'Jute', 'Vegetables', 'Mustard'],
    lat: 26.2006,
    lng: 92.9376,
    activeAlerts: [
      'Brahmaputra flowing 1.8m above danger mark at Nematighat & Dhubri',
      'NH-27 submerged between Nagaon and Lumding; freight convoys halted',
      'FCI Silo Buffer in Silchar cut off due to approach road collapse'
    ],
    districts: [
      { name: 'Darrang', status: 'CRITICAL', lossHa: 42000, cropLossCr: 210, farmers: 28000, majorCrop: 'Paddy', mandisImpacted: 4 },
      { name: 'Nagaon', status: 'CRITICAL', lossHa: 68000, cropLossCr: 340, farmers: 45000, majorCrop: 'Paddy & Jute', mandisImpacted: 6 },
      { name: 'Barpeta', status: 'CRITICAL', lossHa: 54000, cropLossCr: 265, farmers: 36000, majorCrop: 'Vegetables & Paddy', mandisImpacted: 5 },
      { name: 'Morigaon', status: 'CRITICAL', lossHa: 48000, cropLossCr: 230, farmers: 31000, majorCrop: 'Paddy & Mustard', mandisImpacted: 4 },
      { name: 'Dhubri', status: 'HIGH', lossHa: 39000, cropLossCr: 185, farmers: 26000, majorCrop: 'Jute & Pulses', mandisImpacted: 3 },
      { name: 'Golaghat', status: 'HIGH', lossHa: 32000, cropLossCr: 155, farmers: 21000, majorCrop: 'Tea & Paddy', mandisImpacted: 3 },
      { name: 'Cachar', status: 'HIGH', lossHa: 29000, cropLossCr: 140, farmers: 19000, majorCrop: 'Paddy & Horticulture', mandisImpacted: 3 },
      { name: 'Sonitpur', status: 'HIGH', lossHa: 27000, cropLossCr: 130, farmers: 17500, majorCrop: 'Paddy & Maize', mandisImpacted: 2 },
      { name: 'Lakhimpur', status: 'HIGH', lossHa: 25000, cropLossCr: 120, farmers: 16000, majorCrop: 'Paddy & Mustard', mandisImpacted: 2 },
      { name: 'Kamrup Rural', status: 'WARNING', lossHa: 21000, cropLossCr: 95, farmers: 14000, majorCrop: 'Vegetables', mandisImpacted: 2 },
      { name: 'Jorhat', status: 'WARNING', lossHa: 19000, cropLossCr: 88, farmers: 12500, majorCrop: 'Paddy & Pulses', mandisImpacted: 2 },
      { name: 'Goalpara', status: 'WARNING', lossHa: 18000, cropLossCr: 82, farmers: 12000, majorCrop: 'Banana & Paddy', mandisImpacted: 2 }
    ]
  },
  {
    id: 'bihar',
    name: 'Bihar',
    hindiName: 'बिहार',
    riskLevel: 'HIGH',
    riskColor: 'orange',
    disasterType: 'Flood',
    disasterSubtype: 'Kosi-Gandak Overflow',
    affectedDistricts: 14,
    totalDistricts: 38,
    affectedAgriArea: '3.2 Lakh Ha',
    estimatedCropLoss: '₹1,450 Cr',
    productionLoss: '5.8 Lakh MT',
    foodSupplyImpact: 'HIGH',
    mandiSupplyDrop: '-19%',
    pricePressure: '+7% (Rice/Maize)',
    farmersAffected: '1.9 Lakh',
    villagesAffected: 860,
    criticalCommodities: ['Paddy', 'Maize', 'Makhana', 'Litchi'],
    lat: 25.0961,
    lng: 85.3131,
    activeAlerts: [
      'Birpur Barrage discharge touched 3.8 lakh cusecs',
      'Mandi arrivals at Supaul and Saharsa dropped 45%'
    ],
    districts: [
      { name: 'Supaul', status: 'CRITICAL', lossHa: 48000, cropLossCr: 220, farmers: 31000, majorCrop: 'Paddy & Maize' },
      { name: 'Saharsa', status: 'CRITICAL', lossHa: 41000, cropLossCr: 190, farmers: 27000, majorCrop: 'Maize & Makhana' },
      { name: 'Madhubani', status: 'HIGH', lossHa: 36000, cropLossCr: 165, farmers: 24000, majorCrop: 'Paddy' },
      { name: 'Katihar', status: 'HIGH', lossHa: 33000, cropLossCr: 150, farmers: 21000, majorCrop: 'Jute & Maize' },
      { name: 'Purnia', status: 'HIGH', lossHa: 29000, cropLossCr: 135, farmers: 19000, majorCrop: 'Maize & Rice' }
    ]
  },
  {
    id: 'west-bengal',
    name: 'West Bengal',
    hindiName: 'पश्चिम बंगाल',
    riskLevel: 'MODERATE',
    riskColor: 'yellow',
    disasterType: 'Flood',
    disasterSubtype: 'Teesta Inundation & Siltation',
    affectedDistricts: 8,
    totalDistricts: 23,
    affectedAgriArea: '1.9 Lakh Ha',
    estimatedCropLoss: '₹890 Cr',
    productionLoss: '3.4 Lakh MT',
    foodSupplyImpact: 'MODERATE',
    mandiSupplyDrop: '-11%',
    pricePressure: '+5% (Rice/Potato)',
    farmersAffected: '1.1 Lakh',
    villagesAffected: 490,
    criticalCommodities: ['Aman Paddy', 'Jute', 'Potato', 'Vegetables'],
    lat: 22.9868,
    lng: 87.8550,
    activeAlerts: [
      'North Bengal feeder routes experiencing freight congestion',
      'Siliguri logistics node serving as critical diversion hub for Assam supplies'
    ],
    districts: [
      { name: 'Jalpaiguri', status: 'HIGH', lossHa: 38000, cropLossCr: 180, farmers: 23000, majorCrop: 'Paddy & Tea' },
      { name: 'Cooch Behar', status: 'HIGH', lossHa: 34000, cropLossCr: 160, farmers: 21000, majorCrop: 'Jute & Paddy' },
      { name: 'Alipurduar', status: 'WARNING', lossHa: 26000, cropLossCr: 120, farmers: 16000, majorCrop: 'Paddy & Veggies' }
    ]
  },
  {
    id: 'odisha',
    name: 'Odisha',
    hindiName: 'ओडिशा',
    riskLevel: 'HIGH',
    riskColor: 'orange',
    disasterType: 'Cyclone',
    disasterSubtype: 'Bay of Bengal Tropical Depression',
    affectedDistricts: 11,
    totalDistricts: 30,
    affectedAgriArea: '2.6 Lakh Ha',
    estimatedCropLoss: '₹1,120 Cr',
    productionLoss: '4.2 Lakh MT',
    foodSupplyImpact: 'HIGH',
    mandiSupplyDrop: '-18%',
    pricePressure: '+8% (Paddy/Fish)',
    farmersAffected: '1.6 Lakh',
    villagesAffected: 620,
    criticalCommodities: ['Paddy', 'Pulses', 'Groundnut', 'Betel Vine'],
    lat: 20.9517,
    lng: 85.0985,
    activeAlerts: [
      'Coastal storm surge 1.2m caused saline intrusion in Kendrapara and Jagatsinghpur',
      'Paddy lodging observed across 65,000 hectares'
    ],
    districts: [
      { name: 'Kendrapara', status: 'CRITICAL', lossHa: 45000, cropLossCr: 210, farmers: 29000, majorCrop: 'Paddy' },
      { name: 'Jagatsinghpur', status: 'HIGH', lossHa: 38000, cropLossCr: 175, farmers: 24000, majorCrop: 'Paddy & Betel' },
      { name: 'Balasore', status: 'HIGH', lossHa: 34000, cropLossCr: 155, farmers: 22000, majorCrop: 'Paddy & Mustard' },
      { name: 'Bhadrak', status: 'HIGH', lossHa: 31000, cropLossCr: 140, farmers: 19000, majorCrop: 'Paddy' }
    ]
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    hindiName: 'महाराष्ट्र',
    riskLevel: 'HIGH',
    riskColor: 'orange',
    disasterType: 'Drought',
    disasterSubtype: 'Marathwada Moisture Deficit',
    affectedDistricts: 8,
    totalDistricts: 36,
    affectedAgriArea: '3.4 Lakh Ha',
    estimatedCropLoss: '₹1,680 Cr',
    productionLoss: '6.1 Lakh MT',
    foodSupplyImpact: 'HIGH',
    mandiSupplyDrop: '-22%',
    pricePressure: '+14% (Soybean/Tur Dal/Cotton)',
    farmersAffected: '2.4 Lakh',
    villagesAffected: 1100,
    criticalCommodities: ['Soybean', 'Tur (Arhar)', 'Cotton', 'Sugarcane'],
    lat: 19.7515,
    lng: 75.7139,
    activeAlerts: [
      'Soil moisture index below 18% in Beed and Jalna',
      'Tur Dal pod formation phase severely impaired'
    ],
    districts: [
      { name: 'Beed', status: 'CRITICAL', lossHa: 62000, cropLossCr: 310, farmers: 44000, majorCrop: 'Soybean & Cotton' },
      { name: 'Jalna', status: 'HIGH', lossHa: 51000, cropLossCr: 260, farmers: 37000, majorCrop: 'Tur Dal & Maize' },
      { name: 'Osmanabad', status: 'HIGH', lossHa: 46000, cropLossCr: 230, farmers: 33000, majorCrop: 'Soybean & Pulses' },
      { name: 'Latur', status: 'HIGH', lossHa: 42000, cropLossCr: 210, farmers: 30000, majorCrop: 'Soybean & Tur Dal' }
    ]
  },
  {
    id: 'punjab',
    name: 'Punjab',
    hindiName: 'पंजाब',
    riskLevel: 'SAFE',
    riskColor: 'green',
    disasterType: 'Surplus Zone',
    disasterSubtype: 'High Buffer Stock Capacity',
    affectedDistricts: 0,
    totalDistricts: 23,
    affectedAgriArea: '0 Ha',
    estimatedCropLoss: '₹0 Cr',
    productionLoss: '0 MT',
    foodSupplyImpact: 'SURPLUS (+42L MT)',
    mandiSupplyDrop: '0% (Active)',
    pricePressure: 'Stable',
    farmersAffected: '0',
    villagesAffected: 0,
    criticalCommodities: ['Wheat', 'Basmati & Non-Basmati Rice'],
    lat: 31.1471,
    lng: 75.3412,
    activeAlerts: [
      'FCI Sangrur and Ludhiana depots ready for 12,000 MT grain rake mobilization to North-East'
    ],
    districts: [
      { name: 'Ludhiana', status: 'SURPLUS', lossHa: 0, cropLossCr: 0, farmers: 0, majorCrop: 'Wheat & Rice' },
      { name: 'Sangrur', status: 'SURPLUS', lossHa: 0, cropLossCr: 0, farmers: 0, majorCrop: 'Rice & Wheat' }
    ]
  },
  {
    id: 'haryana',
    name: 'Haryana',
    hindiName: 'हरियाणा',
    riskLevel: 'SAFE',
    riskColor: 'green',
    disasterType: 'Surplus Zone',
    disasterSubtype: 'Grain & Seed Reserve Ready',
    affectedDistricts: 0,
    totalDistricts: 22,
    affectedAgriArea: '0 Ha',
    estimatedCropLoss: '₹0 Cr',
    productionLoss: '0 MT',
    foodSupplyImpact: 'SURPLUS (+28L MT)',
    mandiSupplyDrop: '0% (Active)',
    pricePressure: 'Stable',
    farmersAffected: '0',
    villagesAffected: 0,
    criticalCommodities: ['Wheat', 'Mustard', 'Paddy'],
    lat: 29.0588,
    lng: 76.0856,
    activeAlerts: [
      'Karnal seed reserve allocated 2,500 MT fast-germinating paddy seeds for flood resowing'
    ],
    districts: [
      { name: 'Karnal', status: 'SURPLUS', lossHa: 0, cropLossCr: 0, farmers: 0, majorCrop: 'Paddy & Wheat' },
      { name: 'Kurukshetra', status: 'SURPLUS', lossHa: 0, cropLossCr: 0, farmers: 0, majorCrop: 'Paddy & Mustard' }
    ]
  },
  {
    id: 'karnataka',
    name: 'Karnataka',
    hindiName: 'कर्नाटक',
    riskLevel: 'MODERATE',
    riskColor: 'yellow',
    disasterType: 'Drought',
    disasterSubtype: 'Dry Spell in Raichur/Kalaburagi',
    affectedDistricts: 6,
    totalDistricts: 31,
    affectedAgriArea: '1.5 Lakh Ha',
    estimatedCropLoss: '₹680 Cr',
    productionLoss: '2.8 Lakh MT',
    foodSupplyImpact: 'MODERATE',
    mandiSupplyDrop: '-14%',
    pricePressure: '+6% (Maize/Tur)',
    farmersAffected: '1.2 Lakh',
    villagesAffected: 420,
    criticalCommodities: ['Maize', 'Tur Dal', 'Millets'],
    lat: 15.3173,
    lng: 75.7139,
    activeAlerts: [
      'Groundwater levels down 3.2m in Raichur basin'
    ],
    districts: [
      { name: 'Raichur', status: 'HIGH', lossHa: 34000, cropLossCr: 155, farmers: 28000, majorCrop: 'Paddy & Cotton' },
      { name: 'Kalaburagi', status: 'HIGH', lossHa: 31000, cropLossCr: 140, farmers: 25000, majorCrop: 'Tur Dal' }
    ]
  },
  {
    id: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    hindiName: 'आंध्र प्रदेश',
    riskLevel: 'MODERATE',
    riskColor: 'yellow',
    disasterType: 'Cyclone',
    disasterSubtype: 'Godavari Estuary Inundation',
    affectedDistricts: 5,
    totalDistricts: 26,
    affectedAgriArea: '1.0 Lakh Ha',
    estimatedCropLoss: '₹460 Cr',
    productionLoss: '1.9 Lakh MT',
    foodSupplyImpact: 'LOW-MODERATE',
    mandiSupplyDrop: '-9%',
    pricePressure: '+4%',
    farmersAffected: '0.8 Lakh',
    villagesAffected: 280,
    criticalCommodities: ['Paddy', 'Chillies', 'Aqua Produce'],
    lat: 15.9129,
    lng: 79.7400,
    activeAlerts: [
      'Drainage clearance underway in East Godavari delta'
    ],
    districts: [
      { name: 'East Godavari', status: 'WARNING', lossHa: 28000, cropLossCr: 130, farmers: 22000, majorCrop: 'Paddy & Aqua' }
    ]
  }
];
