export const aiRecommendations = [
  {
    id: 'rec-01',
    rank: 1,
    title: 'Redirect Emergency Food Stocks',
    category: 'Food Supply & Deficit Mitigation',
    priority: 'CRITICAL',
    actionText: 'Authorize immediate release and dispatch of 8,700 MT non-basmati rice from FCI Ludhiana & Siliguri buffer storage directly to 12 high-deficit Assam districts.',
    expectedImpact: 'Reduces food shortage probability by 21% (from 68% down to 47%) and stabilizes 18-day buffer deficit.',
    timeline: 'Immediate (Next 24 Hours)',
    targetStakeholders: ['FCI Northern Zone', 'Assam Food & Civil Supplies', 'Indian Railways Freight Division'],
    confidenceScore: 94,
    status: 'ACTIVE - RECOMMENDATION READY',
    impactMetrics: [
      { label: 'Deficit Reduction', value: '8,700 MT' },
      { label: 'Shortage Risk', value: '-21%' },
      { label: 'Beneficiary Population', value: '18.4 Lakh' }
    ]
  },
  {
    id: 'rec-02',
    rank: 2,
    title: 'Activate Alternative Logistics Corridor (WB-Siliguri Bypass)',
    category: 'Supply Chain & Route Optimization',
    priority: 'CRITICAL',
    actionText: 'Reroute freight traffic away from submerged NH-27 onto the elevated NH-31D/NH-12 Siliguri-Malda corridor with green-channel FASTag toll priority and police escorts.',
    expectedImpact: 'Cuts critical food truck transit delay from 7.4 days down to 3.0 days (-59% turnaround time).',
    timeline: 'Immediate (48 Hours)',
    targetStakeholders: ['NHAI', 'State Police Traffic Divisions (WB & Assam)', 'All India Motor Transport Congress'],
    confidenceScore: 91,
    status: 'ACTIVE - PROTOCOL DISPATCHED',
    impactMetrics: [
      { label: 'Transit Time Saved', value: '4.4 Days' },
      { label: 'Trucks Cleared', value: '3,400 Units' },
      { label: 'Corridor Safety', value: '98% Pass Rate' }
    ]
  },
  {
    id: 'rec-03',
    rank: 3,
    title: 'Pre-Position Flood-Tolerant Seed Packages (Swarna Sub-1)',
    category: 'Agricultural Recovery & Re-Sowing',
    priority: 'HIGH',
    actionText: 'Pre-position 1,240 MT of certified submergence-tolerant Swarna Sub-1 and short-duration Black Gram / Boro paddy seeds at block-level Krishi Vigyan Kendras (KVKs).',
    expectedImpact: 'Shortens second-crop turnaround time by 18 days, preventing seasonal farm income collapse across 2.8L farmer households.',
    timeline: 'Within 7 Days (Before Flood Recedes)',
    targetStakeholders: ['National Seeds Corporation (NSC)', 'Assam Agriculture Dept', 'ICAR-CRRI'],
    confidenceScore: 89,
    status: 'SCHEDULED - SOWING WINDOW READY',
    impactMetrics: [
      { label: 'Seed Stock', value: '1,240 MT' },
      { label: 'Recovery Window', value: '-18 Days' },
      { label: 'Farmer Coverage', value: '2.8 Lakh' }
    ]
  },
  {
    id: 'rec-04',
    rank: 4,
    title: 'Trigger Automated Satellite-Based PMFBY Insurance Settlement',
    category: 'Financial Protection & Crop Insurance',
    priority: 'HIGH',
    actionText: 'Fast-track 2.8 lakh farmer crop-loss assessments utilizing ISRO RISAT-1A SAR synthetic aperture radar imagery & drone ground-truthing to disburse 25% on-account interim relief.',
    expectedImpact: 'Unlocks ₹310 Cr immediate liquidity into farmer Jan Dhan bank accounts without waiting for months of physical crop cutting experiments (CCE).',
    timeline: 'Next 10 Days',
    targetStakeholders: ['PMFBY Central PMU', 'Agriculture Insurance Co. (AIC)', 'State Lead Banks'],
    confidenceScore: 96,
    status: 'IN PROGRESS - 61% SATELLITE VERIFIED',
    impactMetrics: [
      { label: 'Interim Liquidity', value: '₹310 Cr' },
      { label: 'Claims Eligible', value: '2.8 Lakh' },
      { label: 'Verification Speed', value: '4x Faster' }
    ]
  },
  {
    id: 'rec-05',
    rank: 5,
    title: 'Deploy Anti-Hoarding Price Stability Measures on Rice & Veggies',
    category: 'Market Regulation & Consumer Protection',
    priority: 'WARNING',
    actionText: 'Impose stock holding limits on private wholesale traders in Guwahati, Tezpur, and Nagaon while releasing 1,500 MT of open-market subsidized rice under OMSS-D.',
    expectedImpact: 'Tames urban retail price volatility from projected +14% down to under +4%.',
    timeline: '3 to 5 Days',
    targetStakeholders: ['District Magistrates (Nagaon, Kamrup, Sonitpur)', 'Food Safety & Standards Authority'],
    confidenceScore: 86,
    status: 'ADVISORY ISSUED',
    impactMetrics: [
      { label: 'Price Dampening', value: '-10% Speculation' },
      { label: 'Wholesale Inspections', value: '142 Yards' }
    ]
  },
  {
    id: 'rec-06',
    rank: 6,
    title: 'Establish Emergency Riverine Livestock Fodder Corridors',
    category: 'Livestock & Rural Economy Protection',
    priority: 'WARNING',
    actionText: 'Deploy Ro-Pax barges on National Waterway 2 (Pandu to Dhubri) transporting 620 MT compressed silage and fortified cattle feed blocks to highland animal relief camps.',
    expectedImpact: 'Prevents mass livestock mortality and protects milk supply across 42 river island (char) communities.',
    timeline: '48 Hours',
    targetStakeholders: ['Inland Waterways Authority of India (IWAI)', 'Assam Animal Husbandry Dept'],
    confidenceScore: 92,
    status: 'BARGE CONVOY MOBILIZED',
    impactMetrics: [
      { label: 'Feed Dispatched', value: '620 MT' },
      { label: 'Cattle Protected', value: '1.4 Lakh' }
    ]
  }
];
