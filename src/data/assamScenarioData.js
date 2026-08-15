export const assamScenarioData = {
  id: 'assam-flood-simulation',
  title: 'Assam Flood — Live Impact Simulation',
  disaster: 'Severe Flood (Brahmaputra Basin)',
  location: 'Assam, Northeast India',
  detectedTime: '48 hours ago (Monitored by ISRO RISAT-1A & IMD Radar)',
  severityLevel: 'CRITICAL / RED ALERT',
  
  metrics: {
    affectedDistricts: 18,
    affectedVillages: 1240,
    affectedFarmers: '2.8 Lakh',
    affectedAgriArea: '4.8 Lakh Hectares',
    estimatedCropDamage: '₹2,140 Crores',
    projectedProductionLoss: '8.7 Lakh MT',
    mandiArrivalReduction: '32%',
    foodShortageDistricts: 12,
    priceInflationRisk: '+8% to +14%',
    logisticsBlockedCorridors: 14,
    damagedBridges: 7,
    affectedWarehouses: 24,
    emergencyAidRequired: '₹420 Crores',
    recoveryDays: 74
  },

  cascadeStages: [
    {
      id: 'flood-surge',
      stage: 1,
      title: 'Disaster Detection',
      tag: 'Flood Surge',
      subtitle: 'Brahmaputra basin 1.8m above danger level',
      metric: '4.8L Hectares Inundated',
      status: 'critical',
      description: 'ISRO SAR radar detected 18 districts with severe inundation across Brahmaputra and Barak river valleys.',
      details: [
        'Rainfall anomaly: +240% above normal in 72 hours',
        'Embankments breached: 34 locations across Nagaon, Darrang & Barpeta',
        'Active waterlogging: >1.5m depth in 4,200 sq km agricultural plain'
      ]
    },
    {
      id: 'crop-damage',
      stage: 2,
      title: 'Crop Damage',
      tag: 'Standing Crops Submerged',
      subtitle: 'Standing Sali & Autumn Paddy Submerged',
      metric: '8.7L MT Production Loss',
      status: 'critical',
      description: '₹2,140 Cr estimated farm-gate crop damage across Sali paddy, vegetables, jute, and early mustard nurseries.',
      details: [
        'Paddy fields submerged > 5 days (irreversible root hypoxia): 3.2L Ha',
        'Horticultural & Vegetable crop wipeout: 94,000 Ha',
        '2.8 Lakh small and marginal farmers with >60% crop destruction'
      ]
    },
    {
      id: 'mandi-impact',
      stage: 3,
      title: 'Mandi Impact',
      tag: 'Market Disruption',
      subtitle: 'Arrivals plunged across 18 district APMCs',
      metric: '32% Reduction in Arrivals',
      status: 'critical',
      description: 'Major trading yards cut off by road closures; daily mandi arrivals down from 42,000 MT/day to 28,500 MT/day.',
      details: [
        'Darrang & Nagaon primary mandis flooded (submerged yard floor)',
        'Farm-to-mandi feeder routes blocked at 42 transit bottlenecks',
        'Local distress selling at wet collection centers'
      ]
    },
    {
      id: 'logistics-disruption',
      stage: 4,
      title: 'Logistics Disruption',
      tag: 'Corridor Blockade',
      subtitle: 'NH-27 flooded; 7 bridges structurally weakened',
      metric: '14 Corridors Blocked',
      status: 'critical',
      description: 'Primary Guwahati-Silchar & Guwahati-Upper Assam arteries halted. Freight turnaround time jumped from 2 days to 7.4 days.',
      details: [
        'NH-27 submerged under 3.5 ft water between Nagaon & Lumding',
        'Siliguri corridor choked with 3,400 diverted freight trucks',
        'Average logistics freight surcharge: +24%'
      ]
    },
    {
      id: 'food-shortage',
      stage: 5,
      title: 'Food Shortage Risk',
      tag: 'Deficit Zone',
      subtitle: '12 high-dependency districts exposed',
      metric: '12 Districts at Shortage Risk',
      status: 'critical',
      description: 'Regional rice buffer stocks projected to deplete to 8 days in Darrang, Barpeta, and Morigaon without immediate stock injection.',
      details: [
        'Rice demand-supply deficit: 8,700 MT per week',
        'Pulses & edible oil buffer down to 11 days',
        'PDS Fair Price Shops running at 34% normal stock in flooded taluks'
      ]
    },
    {
      id: 'price-pressure',
      stage: 6,
      title: 'Price Pressure',
      tag: 'Market Inflation',
      subtitle: 'Retail price spike across local & feeder markets',
      metric: '+8% to +14% Price Pressure',
      status: 'warning',
      description: 'Retail rice price climbed from ₹36/kg to ₹41/kg; local leafy vegetable prices surged +35% in urban Guwahati & Tezpur.',
      details: [
        'Speculative wholesale hoarding detected in secondary trade hubs',
        'Inter-state price arbitrage creating outflow pressure towards border areas'
      ]
    },
    {
      id: 'resource-allocation',
      stage: 7,
      title: 'Resource Allocation',
      tag: 'Emergency Relief',
      subtitle: 'Multi-state surplus rebalancing triggered',
      metric: '8,700 MT Rice + 1,240 MT Seeds',
      status: 'info',
      description: 'AI model orchestrated emergency rail freight rakes from Punjab/Haryana FCI buffers and WB state reserves.',
      details: [
        '8,700 MT rice mobilized via 3 dedicated freight express rakes',
        '1,240 MT flood-tolerant Swarna Sub-1 paddy seeds pre-positioned',
        '620 MT animal fodder distributed across flood shelters'
      ]
    },
    {
      id: 'recovery-plan',
      stage: 8,
      title: 'Recovery Plan',
      tag: '3-Phase Action',
      subtitle: 'Structured 0-180 day rehabilitation matrix',
      metric: '74 Days Estimated Recovery',
      status: 'safe',
      description: 'Executing synchronized emergency aid, post-flood de-siltation, subsidized fertilizer distribution, and fast-track PMFBY payouts.',
      details: [
        'Phase 1 Emergency (0–7d): Food security & dry rations direct drop',
        'Phase 2 Stabilization (7–30d): Soil treatment & contingency short-duration pulse sowing',
        'Phase 3 Resilient Recovery (30–180d): Embankment reinforcement & farmer credit recapitalization'
      ]
    }
  ],

  aiForecast: {
    sevenDays: {
      cropLossEconomic: '₹2,140 Cr',
      projectedEconomicImpact: '₹2,680 Cr',
      expectedMandiSupplyDrop: '32%',
      shortageProbability: 68,
      pricePressureRange: '+8% to +12%',
      criticalDistricts: 12,
      recommendation: 'Immediate grain release from Siliguri hub + bridge pontoon deployment'
    },
    thirtyDays: {
      cropLossEconomic: '₹2,850 Cr',
      projectedEconomicImpact: '₹3,480 Cr',
      expectedMandiSupplyDrop: '24%',
      shortageProbability: 42,
      pricePressureRange: '+5% to +8%',
      criticalDistricts: 7,
      recommendation: 'Distribute fast-growing Boro paddy & Black Gram seeds for second window'
    },
    ninetyDays: {
      cropLossEconomic: '₹3,120 Cr',
      projectedEconomicImpact: '₹3,890 Cr',
      expectedMandiSupplyDrop: '8%',
      shortageProbability: 14,
      pricePressureRange: '+1% to +3%',
      criticalDistricts: 2,
      recommendation: 'Complete PMFBY claim disbursal (₹1,240 Cr) and desilt primary canals'
    }
  },

  districtBreakdown: [
    { name: 'Nagaon', floodedAreaHa: 68000, popAffected: '4.2 Lakh', cropLossCr: 340, riceDeficitMT: 2400, risk: 'CRITICAL' },
    { name: 'Barpeta', floodedAreaHa: 54000, popAffected: '3.6 Lakh', cropLossCr: 265, riceDeficitMT: 1900, risk: 'CRITICAL' },
    { name: 'Morigaon', floodedAreaHa: 48000, popAffected: '3.1 Lakh', cropLossCr: 230, riceDeficitMT: 1650, risk: 'CRITICAL' },
    { name: 'Darrang', floodedAreaHa: 42000, popAffected: '2.8 Lakh', cropLossCr: 210, riceDeficitMT: 1450, risk: 'CRITICAL' },
    { name: 'Dhubri', floodedAreaHa: 39000, popAffected: '2.5 Lakh', cropLossCr: 185, riceDeficitMT: 1300, risk: 'HIGH' },
    { name: 'Golaghat', floodedAreaHa: 32000, popAffected: '2.1 Lakh', cropLossCr: 155, riceDeficitMT: 950, risk: 'HIGH' },
    { name: 'Cachar', floodedAreaHa: 29000, popAffected: '1.9 Lakh', cropLossCr: 140, riceDeficitMT: 850, risk: 'HIGH' },
    { name: 'Sonitpur', floodedAreaHa: 27000, popAffected: '1.8 Lakh', cropLossCr: 130, riceDeficitMT: 780, risk: 'HIGH' },
    { name: 'Lakhimpur', floodedAreaHa: 25000, popAffected: '1.6 Lakh', cropLossCr: 120, riceDeficitMT: 710, risk: 'HIGH' },
    { name: 'Kamrup Rural', floodedAreaHa: 21000, popAffected: '1.4 Lakh', cropLossCr: 95, riceDeficitMT: 580, risk: 'WARNING' },
    { name: 'Jorhat', floodedAreaHa: 19000, popAffected: '1.2 Lakh', cropLossCr: 88, riceDeficitMT: 510, risk: 'WARNING' },
    { name: 'Goalpara', floodedAreaHa: 18000, popAffected: '1.1 Lakh', cropLossCr: 82, riceDeficitMT: 480, risk: 'WARNING' }
  ]
};
