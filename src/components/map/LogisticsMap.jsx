import React, { useState } from 'react';
import { 
  Truck, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  Clock, 
  Fuel, 
  DollarSign, 
  ShieldCheck,
  Navigation,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { alternativeRoutes, supplyChainNodes, logisticsOverview } from '../../data/logisticsData';
import RiskBadge from '../common/RiskBadge';

export default function LogisticsMap({ className = '' }) {
  const [selectedRouteId, setSelectedRouteId] = useState('route-guwahati-wb-patna-alt');
  const routes = alternativeRoutes;
  const currentRoute = routes.find(r => r.id === selectedRouteId) || routes[1];

  return (
    <div className={`rounded-xl bg-slate-900/90 border border-slate-800 p-5 ${className}`}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Supply Chain Corridors & AI Rerouting Engine
            </h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              FASTag Dynamic Green Channel
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time highway inundation analysis, bridge integrity monitoring, and automated alternative corridor dispatch.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="14 CORRIDORS BLOCKED" size="sm" />
        </div>
      </div>

      {/* End-to-End Farm to Fork Nodes Bar */}
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 mb-6">
        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-400 mb-3">
          End-to-End Agri-Logistics Telemetry Nodes
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {supplyChainNodes.map((node, i) => (
            <div key={i} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mb-1">
                <span>Node 0{i + 1}</span>
                <span className="text-cyan-400">{node.time}</span>
              </div>
              <div className="font-bold text-white truncate">{node.step}</div>
              <div className="text-[10px] text-slate-300 truncate mt-0.5">{node.details}</div>
              <div className="mt-1.5 pt-1.5 border-t border-slate-800/60">
                <span className={`text-[9px] font-semibold px-1.5 py-0.2 rounded ${
                  node.status.includes('Disrupted') || node.status.includes('Drop')
                    ? 'bg-red-500/20 text-red-300'
                    : node.status.includes('Rerouted')
                    ? 'bg-cyan-500/20 text-cyan-300'
                    : 'bg-emerald-500/20 text-emerald-300'
                }`}>
                  {node.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alternative Corridor Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 5 Cols: Corridor Selector List */}
        <div className="lg:col-span-5 space-y-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
            Monitored Transport Corridors
          </span>

          {routes.map((rt) => {
            const isSelected = rt.id === selectedRouteId;
            const isBlocked = rt.status.includes('BLOCKED');

            return (
              <div
                key={rt.id}
                onClick={() => setSelectedRouteId(rt.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'bg-cyan-950/40 border-cyan-500 shadow-[0_0_15px_-3px_rgba(0,229,255,0.2)]'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="text-xs font-bold text-white leading-snug">
                    {rt.name}
                  </h4>
                  <RiskBadge level={rt.riskLevel} size="sm" />
                </div>

                <div className="text-[11px] text-slate-400 mb-2">
                  {rt.origin} <span className="text-cyan-400 font-bold">→</span> {rt.destination}
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800/80">
                  <span>Distance: {rt.standardDistanceKm} km</span>
                  <span className={isBlocked ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>
                    {rt.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 7 Cols: Detailed Route Intelligence Card */}
        <div className="lg:col-span-7 p-4 lg:p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3 pb-3 mb-3 border-b border-slate-800">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                  Active Corridor Intelligence
                </span>
                <h3 className="text-base font-extrabold text-white mt-0.5">
                  {currentRoute.name}
                </h3>
              </div>
              <RiskBadge level={currentRoute.status} size="md" />
            </div>

            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              <strong className="text-white">Status Assessment:</strong> {currentRoute.blockageReason}
            </p>

            {/* Key Tradeoff Comparison Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4">
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold mb-1">
                  <Navigation className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Distance Delta</span>
                </div>
                <span className="text-sm font-extrabold text-white font-mono">
                  {currentRoute.additionalDistanceKm || `${currentRoute.standardDistanceKm} km`}
                </span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold mb-1">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Transit Time Delta</span>
                </div>
                <span className="text-sm font-extrabold text-emerald-400 font-mono">
                  {currentRoute.timeSavedVsStalled || `${currentRoute.standardTransitHours} hrs`}
                </span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold mb-1">
                  <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                  <span>Freight Cost</span>
                </div>
                <span className="text-sm font-extrabold text-amber-300 font-mono">
                  {currentRoute.freightCostPerTruck}
                </span>
              </div>
            </div>

            {/* Transit Route Checkpoints */}
            <div className="my-3">
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-2">
                Transit Checkpoint Flow
              </span>
              <div className="space-y-1.5">
                {currentRoute.pathPoints.map((pt, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded bg-slate-900 text-xs border border-slate-800/80">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-cyan-400 font-bold">0{idx + 1}</span>
                      <span className="font-bold text-white">{pt.name}</span>
                    </div>
                    <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded ${
                      pt.status.includes('Blocked')
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : pt.status.includes('Clear') || pt.status.includes('Pass')
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}>
                      {pt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Recommendation Summary */}
          {currentRoute.greenCorridorPriority && (
            <div className="p-3 rounded-lg bg-cyan-950/50 border border-cyan-500/30 mt-3 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-200">{currentRoute.greenCorridorPriority}</span>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 font-bold">DISPATCH READY</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
