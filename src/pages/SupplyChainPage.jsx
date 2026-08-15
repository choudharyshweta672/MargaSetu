import React from 'react';
import { 
  Network, 
  Truck, 
  Store, 
  Warehouse, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp, 
  TrendingDown,
  ArrowRight,
  ShieldCheck,
  Package
} from 'lucide-react';
import { supplyChainNodes, logisticsOverview } from '../data/logisticsData';
import { commodityIntelligence } from '../data/commoditiesData';
import LogisticsMap from '../components/map/LogisticsMap';
import RiskBadge from '../components/common/RiskBadge';

export default function SupplyChainPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              Food Supply Chain Control Tower
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            End-to-end multi-echelon agri-logistics visibility: farm-gate, collection yards, APMC mandis, buffer silos & retail PDS.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="CHAIN UNDER STRESS" size="md" />
        </div>
      </div>

      {/* Top Telemetry KPI Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Blocked Freight Routes</span>
          <span className="text-2xl font-mono font-extrabold text-red-400 mt-1 block">42 Corridors</span>
          <span className="text-[11px] text-slate-400 mt-1 block">18 Damaged Bridges</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Average Delivery Delay</span>
          <span className="text-2xl font-mono font-extrabold text-amber-400 mt-1 block">4.8 Days</span>
          <span className="text-[11px] text-emerald-400 mt-1 block">Saved 4.4d via AI Bypass</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Freight Cost Surcharge</span>
          <span className="text-2xl font-mono font-extrabold text-amber-400 mt-1 block">+24%</span>
          <span className="text-[11px] text-slate-400 mt-1 block">Detour & Fuel Premium</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Active Freight Rakes</span>
          <span className="text-2xl font-mono font-extrabold text-cyan-300 mt-1 block">14 Rakes</span>
          <span className="text-[11px] text-slate-400 mt-1 block">Kisan Rail Express</span>
        </div>
      </div>

      {/* Embedded Logistics Corridor Map & Rerouting Engine */}
      <LogisticsMap />

      {/* Commodity Flow & Supply Gap Breakdown */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Essential Commodity Supply-Demand Balance Matrix
            </h3>
            <p className="text-xs text-slate-400">
              National supply gap & regional buffer stock durability analysis
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/30">
            FCI Buffer Watch
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {commodityIntelligence.map((cmd) => (
            <div key={cmd.id} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 className="font-bold text-white text-sm">{cmd.name}</h4>
                    <span className="text-[10px] text-slate-400 font-mono">{cmd.category}</span>
                  </div>
                  <RiskBadge level={cmd.riskStatus} size="sm" />
                </div>

                <div className="grid grid-cols-2 gap-2 my-2.5 p-2 rounded bg-slate-900 border border-slate-800/80">
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block">Expected Yield</span>
                    <span className="font-mono font-bold text-slate-200">{cmd.expectedProduction}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block">Post-Flood Yield</span>
                    <span className="font-mono font-bold text-red-400">{cmd.projectedProduction}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block">Supply Deficit</span>
                    <span className="font-mono font-bold text-amber-300">-{cmd.supplyGap}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block">Buffer Days Left</span>
                    <span className="font-mono font-bold text-cyan-400">{cmd.bufferDaysRemaining} Days</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-800/80">
                <span className="text-slate-400">Price Trend:</span>
                <span className="font-mono font-bold text-amber-400">{cmd.pricePressure} ({cmd.projectedPrice})</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
