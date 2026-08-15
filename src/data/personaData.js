export const userPersonas = [
  {
    id: 'national-ops',
    name: 'National Command Director',
    roleTitle: 'National Operations Center (NDMA / MoAFW)',
    department: 'Ministry of Agriculture & Disaster Management, New Delhi',
    jurisdiction: 'Pan-India Multi-State Corridors',
    badgeColor: 'cyan',
    icon: 'ShieldAlert',
    greeting: 'Welcome, Director Sharma (National Operations). 7 active disaster zones requiring multi-state coordination.',
    keyKpis: [
      { label: 'Active Disasters', value: '7' },
      { label: 'Total Agri Loss', value: '₹8,420 Cr' },
      { label: 'Inter-State Rakes', value: '14 Active' }
    ],
    primaryActions: ['Authorize Inter-State Grain Rebalancing', 'Trigger National Fast-Track PMFBY Payouts', 'Review Defense/Civil Bridge Units']
  },
  {
    id: 'state-agri',
    name: 'State Agriculture Commissioner',
    roleTitle: 'State Agriculture Dept (Govt of Assam)',
    department: 'Department of Agriculture & Horticulture, Dispur',
    jurisdiction: 'State of Assam (35 Districts)',
    badgeColor: 'saffron',
    icon: 'Building',
    greeting: 'Welcome, Commissioner Baruah. 18 Assam districts under flood alert; 4.8L Ha paddy submerged.',
    keyKpis: [
      { label: 'Assam Loss', value: '₹2,140 Cr' },
      { label: 'Paddy Submerged', value: '4.8L Ha' },
      { label: 'Seeds Required', value: '1,240 MT' }
    ],
    primaryActions: ['Requisition 8,700 MT Rice from FCI', 'Deploy Swarna Sub-1 Seeds to KVKs', 'Order Market Anti-Hoarding Inspections']
  },
  {
    id: 'district-magistrate',
    name: 'District Magistrate & Collector',
    roleTitle: 'District Administration (Nagaon, Assam)',
    department: 'District Emergency Operations Centre (DEOC), Nagaon',
    jurisdiction: 'Nagaon District (11 Revenue Circles)',
    badgeColor: 'red',
    icon: 'MapPin',
    greeting: 'Welcome, Collector Das. Nagaon flood inundation at 68,000 Ha. 42,800 farmer claims logged.',
    keyKpis: [
      { label: 'District Submerged', value: '68,000 Ha' },
      { label: 'Affected Farmers', value: '45,000' },
      { label: 'Fair Price Buffers', value: '9 Days left' }
    ],
    primaryActions: ['Approve Flood Relief Boat Supply Lines', 'Open 14 Animal Relief Fodder Shelters', 'Release Subsidized Grain to PDS Shops']
  },
  {
    id: 'farmer-biren',
    name: 'Biren Saikia (Farmer)',
    roleTitle: 'Paddy & Mustard Cultivator (Citizen Portal)',
    department: 'Kampur Block, Nagaon District, Assam',
    jurisdiction: 'Field Parcel #AS-NGN-204 (4.5 Acres)',
    badgeColor: 'green',
    icon: 'User',
    greeting: 'Namaskar Biren-ji (বীৰেন শইকীয়া). Your 4.5 acres Sali paddy field is under satellite-verified flood inundation.',
    keyKpis: [
      { label: 'Crop Damage', value: '78% (Submerged)' },
      { label: 'Estimated Loss', value: '₹84,500' },
      { label: 'PMFBY Status', value: 'Interim Approved (₹21,125)' }
    ],
    primaryActions: ['Upload Geo-Tagged Field Photos', 'Collect Free Swarna Sub-1 Seed Voucher', 'Check Nearest Safe High-Ground Relief Center']
  },
  {
    id: 'mandi-secretary',
    name: 'APMC Market Secretary',
    roleTitle: 'Mandi Authority (Guwahati Pamohi APMC)',
    department: 'Assam State Agricultural Marketing Board',
    jurisdiction: 'Kamrup Metro Trading Yard',
    badgeColor: 'amber',
    icon: 'Store',
    greeting: 'Welcome, Secretary Goswami. Daily mandi arrivals down 61%. Vegetable prices surging +35%.',
    keyKpis: [
      { label: 'Daily Arrivals', value: '720 MT (-61%)' },
      { label: 'Active Traders', value: '142 / 380' },
      { label: 'Price Index', value: '1.35x Normal' }
    ],
    primaryActions: ['Request Green Corridor Truck Clearances', 'Coordinate Direct Farmer Procurement Vans', 'Publish Daily Price Caps']
  },
  {
    id: 'warehouse-manager',
    name: 'FCI Silo Hub Manager',
    roleTitle: 'Warehouse & Storage Officer (Amguri Hub)',
    department: 'Food Corporation of India / CWC',
    jurisdiction: 'Guwahati-Amguri Strategic Silo Complex',
    badgeColor: 'blue',
    icon: 'Warehouse',
    greeting: 'Welcome, Manager Borah. Silo capacity at 74% (89,000 MT). 3 rail freight rakes arriving today.',
    keyKpis: [
      { label: 'Stock in Silos', value: '89,000 MT' },
      { label: 'Dispatch Speed', value: '4,200 MT/day' },
      { label: 'Flood Risk', value: 'Zero (Elevated)' }
    ],
    primaryActions: ['Prioritize Rake Loading for Silchar Buffer', 'Receive 5,200 MT Punjab Grain Rake', 'Check Moisture Telemetry in Bagged Godowns']
  },
  {
    id: 'logistics-head',
    name: 'Freight Corridor Director',
    roleTitle: 'Logistics & Supply Coordinator',
    department: 'North-East Freight Alliance / NHAI Logistics Wing',
    jurisdiction: 'Eastern Freight Corridors (NH-27 / NH-31 / NH-12)',
    badgeColor: 'purple',
    icon: 'Truck',
    greeting: 'Welcome, Director Roy. NH-27 submerged. Siliguri-Malda alternative corridor active with 3,400 trucks diverted.',
    keyKpis: [
      { label: 'Blocked Corridors', value: '14 Roads' },
      { label: 'Bypass Transit', value: '3.0 Days (Saved 4.4d)' },
      { label: 'Freight Surcharge', value: '+24%' }
    ],
    primaryActions: ['Issue FASTag Toll Exemption Passes', 'Assign Police Convoy Escorts to Siliguri Ring', 'Mobilize NW-2 Brahmaputra River Barges']
  },
  {
    id: 'insurance-surveyor',
    name: 'Lead PMFBY Crop Surveyor',
    roleTitle: 'Crop Insurance Assessment Lead',
    department: 'Agriculture Insurance Company of India (AIC)',
    jurisdiction: 'Assam & Eastern Flood Zone',
    badgeColor: 'emerald',
    icon: 'FileCheck',
    greeting: 'Welcome, Surveyor Sen. 2.8 Lakh claims registered. 61% auto-verified by ISRO Synthetic Aperture Radar.',
    keyKpis: [
      { label: 'Total Claim Pool', value: '₹1,240 Cr' },
      { label: 'Satellite Verified', value: '61% (1.71L Claims)' },
      { label: 'Interim Disbursed', value: '₹310 Cr' }
    ],
    primaryActions: ['Approve Drone Ground-Truthing Batches', 'Authorize Bulk Aadhaar-Linked Direct Disbursal', 'Cross-Check Waterlogging Duration vs NDVI']
  }
];
