import React from 'react';
import { 
  Database, 
  Layers, 
  Radio, 
  Satellite, 
  CloudRain, 
  Store, 
  Warehouse, 
  Truck, 
  ShieldAlert, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import RiskBadge from '../components/common/RiskBadge';

export default function DataSourcesPage() {
  const sources = [
    {
      name: 'ISRO Bhuvan & RISAT-1A SAR',
      domain: 'Geospatial Radar Imagery',
      description: 'Synthetic Aperture Radar penetrates cloud cover to map standing water depth, embankment breaches, and agricultural submergence acreage.',
      status: 'MOCKED SIMULATION',
      updateFrequency: 'Every 6 Hours (Overpass)',
      icon: Satellite
    },
    {
      name: 'India Meteorological Department (IMD)',
      domain: 'Hydro-Meteorological Telemetry',
      description: 'Doppler weather radar, 72-hour quantitative precipitation forecasts (QPF), and river catchment runoff anomaly models.',
      status: 'MOCKED SIMULATION',
      updateFrequency: 'Real-Time Hourly',
      icon: CloudRain
    },
    {
      name: 'Agmarknet APMC Mandi Feeds',
      domain: 'Agricultural Market Volumes & Prices',
      description: 'Daily arrival volumes in quintals, modal auction prices, and seasonal commodity supply baseline deviations across 2,840 mandis.',
      status: 'MOCKED SIMULATION',
      updateFrequency: 'Daily 18:00 IST',
      icon: Store
    },
    {
      name: 'FCI & WDRA Warehouse Registers',
      domain: 'Strategic Grain Storage Inventories',
      description: 'Covered godown & bulk steel silo utilization, buffer stock durability, plinth flooding exposure, and rail siding readiness.',
      status: 'MOCKED SIMULATION',
      updateFrequency: 'Daily Shift Telemetry',
      icon: Warehouse
    },
    {
      name: 'NHAI FASTag Freight Telemetry',
      domain: 'Supply Chain & Transport Corridors',
      description: 'Highway toll plaza vehicle throughput, freight speed tracking, road waterlogging alerts, and bridge structural clearance.',
      status: 'MOCKED SIMULATION',
      updateFrequency: 'Real-Time 15 mins',
      icon: Truck
    },
    {
      name: 'PMFBY National Portal',
      domain: 'Crop Insurance & PM-KISAN Cadastre',
      description: 'Cadastral land parcel boundaries, Aadhaar-linked cultivator accounts, and automated satellite CCE claim processing.',
      status: 'MOCKED SIMULATION',
      updateFrequency: 'On-Demand Batch',
      icon: ShieldAlert
    }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              Data Integrations & Simulation Architecture
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Enterprise system integration blueprint connecting national earth observation, agricultural commerce, and freight networks.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold">
            Simulated Prototype Feeds
          </span>
        </div>
      </div>

      {/* Mandatory Prototype Transparency Notice */}
      <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-xs text-slate-200 space-y-2">
        <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
          <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>Prototype Architecture & Demonstration Notice</span>
        </div>
        <p className="leading-relaxed">
          For prototype and hackathon evaluation purposes, all data presented within <strong>MargaSetu</strong> is powered by an interconnected, internally consistent mathematical simulation engine. This allows full end-to-end evaluation of the disaster-to-resilience chain without requiring restricted government API tokens or external credentials.
        </p>
      </div>

      {/* Integrated Data Feed Sources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sources.map((src, i) => {
          const Icon = src.icon;
          return (
            <div key={i} className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-lg bg-slate-950 text-cyan-400 border border-slate-800">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h4 className="font-bold text-white text-sm">{src.name}</h4>
                      <span className="text-[10px] text-cyan-400 font-mono">{src.domain}</span>
                    </div>
                  </div>
                  <RiskBadge level={src.status} size="sm" />
                </div>

                <p className="text-slate-300 leading-relaxed my-2">
                  {src.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>Update Cadence:</span>
                <span className="text-slate-200">{src.updateFrequency}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
