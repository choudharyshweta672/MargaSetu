export const recoveryPhases = [
  {
    phase: 1,
    name: 'Phase 1 — Emergency Relief & Deficit Containment',
    timeWindow: '0 to 7 Days',
    status: 'IN PROGRESS (84% Executed)',
    budgetAllocatedCr: 420,
    budgetSpentCr: 352,
    completionPercentage: 84,
    color: 'red',
    focusArea: 'Life, Food Security, Emergency Freight & Rapid Flood Drainage',
    tasks: [
      { id: 't-1-1', title: 'Deploy Emergency Grain Rakes (8,700 MT Rice to Assam)', completed: true, agency: 'FCI & Railway Board' },
      { id: 't-1-2', title: 'Open Siliguri-Malda Green Freight Bypass with FASTag Toll Waivers', completed: true, agency: 'NHAI & Traffic Police' },
      { id: 't-1-3', title: 'Evacuate 82,000 MT at-risk grain from flooded CWC/FCI godowns', completed: true, agency: 'CWC & ASWC' },
      { id: 't-1-4', title: 'Activate 42 riverine fodder barges for livestock on chars', completed: false, agency: 'IWAI & Animal Husbandry' },
      { id: 't-1-5', title: 'Issue 25% on-account PMFBY interim liquidity to 2.8L farmers', completed: false, agency: 'AIC & State Lead Bank' }
    ]
  },
  {
    phase: 2,
    name: 'Phase 2 — Agri-Stabilization & Market Normalization',
    timeWindow: '7 to 30 Days',
    status: 'ACTIVATING (35% Pre-staged)',
    budgetAllocatedCr: 1150,
    budgetSpentCr: 180,
    completionPercentage: 35,
    color: 'orange',
    focusArea: 'Certified Seeds Pre-positioning, Mandi De-siltation & Soil Rejuvenation',
    tasks: [
      { id: 't-2-1', title: 'Distribute 1,240 MT flood-resistant Swarna Sub-1 paddy seeds', completed: false, agency: 'National Seeds Corp' },
      { id: 't-2-2', title: 'Repair 18 key bridge culverts & restore NH-27 heavy vehicular lanes', completed: false, agency: 'BRO & State PWD' },
      { id: 't-2-3', title: 'De-silt & disinfect 34 flood-damaged APMC mandi auction floors', completed: false, agency: 'Assam State Agri Marketing Board' },
      { id: 't-2-4', title: 'Release 1,500 MT open-market grain to prevent retail price gouging', completed: false, agency: 'Food & Civil Supplies Dept' },
      { id: 't-2-5', title: 'Provide ₹15,000/Ha direct input subsidy for soil silt neutralization', completed: false, agency: 'Dept of Agriculture' }
    ]
  },
  {
    phase: 3,
    name: 'Phase 3 — Long-Term Resilient Recovery & Infrastructure Hardening',
    timeWindow: '30 to 180 Days',
    status: 'PLANNING (12% Initiated)',
    budgetAllocatedCr: 1710,
    budgetSpentCr: 60,
    completionPercentage: 12,
    color: 'cyan',
    focusArea: 'Boro Replanting, Climate-Resilient Silos, Permanent Embankments & PMFBY Closure',
    tasks: [
      { id: 't-3-1', title: 'Full settlement of ₹1,240 Cr PMFBY crop insurance claims via satellite', completed: false, agency: 'MoA&FW / PMFBY PMU' },
      { id: 't-3-2', title: 'Construct elevated flood-proof steel grain silos (50,000 MT) at Nagaon & Barpeta', completed: false, agency: 'FCI & WDRA' },
      { id: 't-3-3', title: 'Armour Brahmaputra agricultural embankments with geo-textile tubes', completed: false, agency: 'Water Resources Dept' },
      { id: 't-3-4', title: 'Deploy IoT moisture and river-level telemetry mesh across 18 flood taluks', completed: false, agency: 'ISRO & CWC' },
      { id: 't-3-5', title: 'Recapitalize Primary Agricultural Credit Societies (PACS) credit lines', completed: false, agency: 'NABARD' }
    ]
  }
];
