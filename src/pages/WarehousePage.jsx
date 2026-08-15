import React from 'react';
import { 
  Warehouse, 
  Layers, 
  AlertTriangle, 
  CheckCircle2, 
  Train, 
  Truck, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { warehouseOverview, warehouseList } from '../data/warehouseData';
import RiskBadge from '../components/common/RiskBadge';

export default function WarehousePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Warehouse className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              Central Warehouses & Strategic Silo Network
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            FCI, CWC & State Warehousing Corp storage node telemetry, waterlogging exposure & emergency stock evacuation routing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="87 HUBS UNDER THREAT" size="md" />
        </div>
      </div>

      {/* Top 4 Warehouse KPI Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Total Storage Capacity</span>
          <span className="text-2xl font-mono font-extrabold text-white mt-1 block">48.5 Lakh MT</span>
          <span className="text-[11px] text-slate-400 mt-1 block">1,840 Strategic Hubs</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Available Storage</span>
          <span className="text-2xl font-mono font-extrabold text-emerald-400 mt-1 block">72%</span>
          <span className="text-[11px] text-slate-400 mt-1 block">34.9 Lakh MT Utilized</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Flood-Impacted Hubs</span>
          <span className="text-2xl font-mono font-extrabold text-red-400 mt-1 block">87</span>
          <span className="text-[11px] text-red-400 mt-1 block">14 Critical Waterlogged Zones</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Stock Safely Evacuated</span>
          <span className="text-2xl font-mono font-extrabold text-cyan-300 mt-1 block">82,000 MT</span>
          <span className="text-[11px] text-emerald-400 mt-1 block">Zero Grain Loss in Silos</span>
        </div>
      </div>

      {/* Warehouse Status List */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              FCI & CWC Key Strategic Grain Silo Telemetry
            </h3>
            <p className="text-xs text-slate-400">
              Monitoring water table intrusion, rail siding clearance, and daily dispatch capacity
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-400">
            7 Regional Hubs Monitored
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {warehouseList.map((wh) => (
            <div
              key={wh.id}
              className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 className="font-bold text-white text-sm">{wh.name}</h4>
                    <span className="text-[10px] text-slate-400 font-mono">{wh.location} • {wh.type}</span>
                  </div>
                  <RiskBadge level={wh.status} size="sm" />
                </div>

                {/* Storage Capacity Bar */}
                <div className="my-3">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                    <span>Stock: {wh.currentStockMT.toLocaleString()} MT / {wh.totalCapacityMT.toLocaleString()} MT</span>
                    <span className="font-bold text-cyan-300">{wh.utilizationRate}% Capacity</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        wh.utilizationRate > 85
                          ? 'bg-amber-400'
                          : wh.status.includes('FLOODED')
                          ? 'bg-red-500'
                          : 'bg-cyan-500'
                      }`}
                      style={{ width: `${wh.utilizationRate}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5 p-2 rounded bg-slate-900 border border-slate-800/80 text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Commodity Stored:</span>
                    <span className="font-semibold text-white">{wh.commodityStored}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Flood Inundation Risk:</span>
                    <span className="font-semibold text-slate-300">{wh.floodVulnerability}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Rail Siding Access:</span>
                    <span className={`font-semibold ${wh.railSidingAccess ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {wh.railSidingAccess ? 'Active 24x7 Rail Siding' : 'Road Only / Submerged Feeder'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-cyan-300 font-medium">
                ⚡ <strong>Dispatch Status:</strong> {wh.dispatchStatus}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
