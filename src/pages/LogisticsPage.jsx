import React from 'react';
import { 
  Truck, 
  MapPin, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Navigation,
  Train,
  Anchor
} from 'lucide-react';
import LogisticsMap from '../components/map/LogisticsMap';
import { logisticsOverview, alternativeRoutes } from '../data/logisticsData';
import RiskBadge from '../components/common/RiskBadge';

export default function LogisticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              Logistics Infrastructure & Alternative Freight Corridors
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time highway waterlogging, pontoon bridge readiness, FASTag green corridor dispatch, and National Waterway 2 barges.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="42 ROADS BLOCKED" size="md" />
        </div>
      </div>

      {/* Top 4 Logistics KPI Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Blocked Highways</span>
          <span className="text-2xl font-mono font-extrabold text-red-400 mt-1 block">42 Corridors</span>
          <span className="text-[11px] text-slate-400 mt-1 block">NH-27 Submerged</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Damaged Bridges / Culverts</span>
          <span className="text-2xl font-mono font-extrabold text-red-400 mt-1 block">18 Bridges</span>
          <span className="text-[11px] text-amber-400 mt-1 block">BRO Deploying Pontoons</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Delayed Freight Routes</span>
          <span className="text-2xl font-mono font-extrabold text-amber-400 mt-1 block">67 Routes</span>
          <span className="text-[11px] text-slate-400 mt-1 block">Avg +4.8 Days Transit</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Transit Time Saved</span>
          <span className="text-2xl font-mono font-extrabold text-emerald-400 mt-1 block">4.4 Days</span>
          <span className="text-[11px] text-cyan-300 mt-1 block">Via AI Bypass Corridor</span>
        </div>
      </div>

      {/* Interactive Logistics Corridor Optimization Component */}
      <LogisticsMap />

      {/* Inter-Modal Transport Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
          <div className="flex items-center gap-2 mb-2">
            <Truck className="w-4 h-4 text-cyan-400" />
            <h4 className="font-bold text-white uppercase font-mono">National Highways (NHAI)</h4>
          </div>
          <p className="text-slate-300 leading-relaxed mb-3">
            Siliguri-Malda (NH-31D/12) operating with 24x7 green corridor priority. FASTag toll exemptions authorized for essential food grain convoys.
          </p>
          <div className="p-2 rounded bg-slate-950 text-cyan-400 font-mono text-[11px]">
            Capacity: 3,400 Trucks Cleared / Day
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
          <div className="flex items-center gap-2 mb-2">
            <Train className="w-4 h-4 text-cyan-400" />
            <h4 className="font-bold text-white uppercase font-mono">Indian Railways (Kisan Rail)</h4>
          </div>
          <p className="text-slate-300 leading-relaxed mb-3">
            14 dedicated grain rakes running on Lumding-Badarpur and Siliguri-Guwahati railway tracks. Bypasses 100% of flooded road surface.
          </p>
          <div className="p-2 rounded bg-slate-950 text-emerald-400 font-mono text-[11px]">
            Active: 8,700 MT Rice in Transit
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
          <div className="flex items-center gap-2 mb-2">
            <Anchor className="w-4 h-4 text-cyan-400" />
            <h4 className="font-bold text-white uppercase font-mono">Inland Waterways (NW-2)</h4>
          </div>
          <p className="text-slate-300 leading-relaxed mb-3">
            Brahmaputra Ro-Pax cargo vessels moving 3,200 MT cattle feed and relief packets directly from Pandu Port to flood-isolated river islands.
          </p>
          <div className="p-2 rounded bg-slate-950 text-cyan-300 font-mono text-[11px]">
            Active: 6 Heavy Riverine Barges
          </div>
        </div>
      </div>
    </div>
  );
}
