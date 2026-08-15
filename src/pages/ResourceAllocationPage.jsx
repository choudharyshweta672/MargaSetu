import React from 'react';
import { 
  PackageCheck, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  DollarSign, 
  Fuel, 
  Sprout, 
  ShieldCheck, 
  Truck, 
  Train 
} from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { emergencyResourceRequirements, nationalSurplusMatrix } from '../data/resourceAllocationData';
import RiskBadge from '../components/common/RiskBadge';

export default function ResourceAllocationPage() {
  const { resourceRequirements, allocationPlanGenerated, generateDynamicPlan } = useSimulation();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <PackageCheck className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              Emergency Resource Allocation & Surplus Rebalancing
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            AI-assisted dynamic grain, seed, fodder, and fiscal relief orchestration from national surplus reserves to high-deficit zones.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={generateDynamicPlan}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-extrabold text-xs shadow-lg transition-all ${
              allocationPlanGenerated
                ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/20'
                : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-cyan-500/30'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{allocationPlanGenerated ? 'Plan Executed & Dispatched' : 'Generate Allocation Plan'}</span>
          </button>
        </div>
      </div>

      {/* Top 4 Allocation KPI Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Immediate Rice Deficit</span>
          <span className="text-2xl font-mono font-extrabold text-red-400 mt-1 block">8,700 MT</span>
          <span className="text-[11px] text-emerald-400 mt-1 block">100% Allocated from Punjab</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Certified Seeds Required</span>
          <span className="text-2xl font-mono font-extrabold text-cyan-300 mt-1 block">1,240 MT</span>
          <span className="text-[11px] text-cyan-400 mt-1 block">Swarna Sub-1 Fast Germination</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Animal Feed & Fodder</span>
          <span className="text-2xl font-mono font-extrabold text-amber-400 mt-1 block">620 MT</span>
          <span className="text-[11px] text-slate-400 mt-1 block">42 Char Cattle Shelters</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Emergency Fiscal Aid</span>
          <span className="text-2xl font-mono font-extrabold text-emerald-400 mt-1 block">₹420 Cr</span>
          <span className="text-[11px] text-slate-400 mt-1 block">State Disaster Response Fund</span>
        </div>
      </div>

      {/* National Surplus Matrix Banner */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              National Surplus Grain & Seed Reserves Matrix (Surplus Feeder States)
            </h3>
            <p className="text-xs text-slate-400">
              FCI central pool stock availability ready for instant rail freight mobilization
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
            FCI Surplus Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {nationalSurplusMatrix.map((surplus, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-white text-sm">{surplus.state}</span>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <div className="text-[11px] text-cyan-300 font-mono mb-2">{surplus.commodity}</div>
              <div className="space-y-1 text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Available Surplus:</span>
                  <span className="font-mono font-bold text-white">{surplus.availableSurplusMT}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Rail Rakes on Standby:</span>
                  <span className="font-mono font-bold text-emerald-400">{surplus.railRakesAvailable} Rakes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* State-by-State Emergency Requirements & Sourcing Plan */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Target State Multi-Commodity Allocation & Dispatch Schedule
            </h3>
            <p className="text-xs text-slate-400">
              Automated multi-modal freight routes matched to block-level deficit urgency
            </p>
          </div>
          <RiskBadge level="OPTIMIZED ALLOCATION" size="sm" />
        </div>

        <div className="space-y-4">
          {emergencyResourceRequirements.map((req, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-white text-base">{req.state}</h4>
                  <RiskBadge level={req.priority} size="sm" />
                </div>
                <div className="flex items-center gap-3 font-mono">
                  <span className="text-slate-400">Aid: <strong className="text-emerald-400">₹{req.estimatedFinancialAidCr} Cr</strong></span>
                  <span className="text-cyan-400 font-bold bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/30">
                    {req.dispatchStatus}
                  </span>
                </div>
              </div>

              {/* Requirement Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Food Grain Allocation</span>
                  <span className="font-mono font-bold text-white text-sm">{req.riceRequiredMT.toLocaleString()} MT Rice</span>
                </div>
                <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Certified Seeds</span>
                  <span className="font-mono font-bold text-cyan-300 text-sm">{req.seedsRequiredMT.toLocaleString()} MT ({req.seedType})</span>
                </div>
                <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Animal Fodder</span>
                  <span className="font-mono font-bold text-amber-300 text-sm">{req.animalFeedMT} MT Fortified Feed</span>
                </div>
                <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Emergency Fuel</span>
                  <span className="font-mono font-bold text-slate-200 text-sm">{req.fuelLitersLakh} Lakh Liters</span>
                </div>
              </div>

              {/* Multi-State Sourcing Links */}
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-mono">
                  Sourced Dispatch Routes:
                </span>
                <div className="space-y-1.5">
                  {req.sourceAllocations.map((src, sIdx) => (
                    <div key={sIdx} className="flex items-center justify-between p-2 rounded bg-slate-900 text-xs border border-slate-800/60">
                      <div className="flex items-center gap-2">
                        <Train className="w-3.5 h-3.5 text-cyan-400" />
                        <span className="text-white font-bold">{src.source}</span>
                        <span className="text-slate-500">→</span>
                        <span className="text-cyan-300">{src.commodity} ({src.quantityMT.toLocaleString()} MT)</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">{src.transportMode}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
