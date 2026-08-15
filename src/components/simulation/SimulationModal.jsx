import React, { useState } from 'react';
import { 
  Play, 
  RotateCcw, 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  CloudRain, 
  Sprout, 
  Store, 
  AlertOctagon, 
  Truck, 
  PackageCheck,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Radio
} from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';
import { stateDisasterProfiles } from '../../data/indiaDisasterData';
import RiskBadge from '../common/RiskBadge';

export default function SimulationModal() {
  const { 
    isSimulationModalOpen, 
    setIsSimulationModalOpen, 
    isSimulating, 
    simulationStep, 
    isSimulationCompleted, 
    startSimulation, 
    resetSimulation,
    activeDisaster,
    scenarioSeverity,
    setScenarioSeverity
  } = useSimulation();

  const [selectedStateId, setSelectedStateId] = useState(activeDisaster?.id || 'assam');
  const [selectedDisasterType, setSelectedDisasterType] = useState('Flood');
  const [selectedSeverity, setSelectedSeverity] = useState('severe');

  if (!isSimulationModalOpen) return null;

  const simulationSteps = [
    {
      step: 1,
      title: 'Disaster Detected & Hydrological Surge Modeled',
      icon: CloudRain,
      metric: '4.8 Lakh Ha Inundated',
      detail: 'ISRO RISAT-1A SAR radar detects rapid embankment breaches across 18 districts. Rainfall anomaly +240% above normal.',
      status: 'active'
    },
    {
      step: 2,
      title: 'Agricultural Loss & Standing Crop Damage Calculated',
      icon: Sprout,
      metric: '₹2,140 Cr Crop Damage',
      detail: 'Sali paddy submerged for >5 consecutive days. 8.7L MT farm-gate production deficit logged across 2.8L farmers.',
      status: 'active'
    },
    {
      step: 3,
      title: 'Mandi Supply Disruption & Arrival Plunge Modeled',
      icon: Store,
      metric: '-32% Mandi Arrivals',
      detail: '18 district APMC mandis cut off. Nagaon & Darrang yards flooded; daily arrivals down from 42,000 MT to 28,500 MT.',
      status: 'active'
    },
    {
      step: 4,
      title: 'Food Shortage Prediction & Price Pressure Forecasted',
      icon: AlertOctagon,
      metric: '12 Districts Exposed (+12% Price)',
      detail: 'Rice buffer stocks drop below 18 days. Urban retail prices surge +12%. 12 high-dependency districts flag critical shortage.',
      status: 'active'
    },
    {
      step: 5,
      title: 'Logistics Corridors Analyzed & Alternative Routes Activated',
      icon: Truck,
      metric: '14 Blocked • Siliguri Bypass Active',
      detail: 'NH-27 submerged. AI corridor engine redirects freight via Siliguri-Malda (NH-31D/12) saving 4.4 days transit delay.',
      status: 'active'
    },
    {
      step: 6,
      title: 'Multi-State Resource Allocation & Recovery Plan Dispatched',
      icon: PackageCheck,
      metric: '8,700 MT Rice + 1,240 MT Seeds',
      detail: 'Dynamic inter-state rebalancing triggered from Punjab & Haryana FCI buffers. 3-Phase structured recovery initiated.',
      status: 'active'
    }
  ];

  const handleRun = () => {
    startSimulation(selectedStateId, selectedSeverity);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-cyan-500/40 shadow-[0_0_50px_-10px_rgba(0,229,255,0.3)] p-6 text-slate-100">
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <h2 className="text-xl font-extrabold text-white tracking-wide flex items-center gap-2">
                Disaster Impact Cascade Simulator
              </h2>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                MargaSetu Engine v2.4
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Simulate end-to-end downstream shockwaves from disaster onset to automated multi-state food supply rescue.
            </p>
          </div>

          <button
            onClick={() => setIsSimulationModalOpen(false)}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Configuration Controls Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
          {/* Select Disaster */}
          <div>
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Disaster Hazard
            </label>
            <select
              value={selectedDisasterType}
              onChange={(e) => setSelectedDisasterType(e.target.value)}
              disabled={isSimulating}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-cyan-500 focus:outline-none"
            >
              <option value="Flood">Riverine Flood (Brahmaputra/Kosi)</option>
              <option value="Cyclone">Coastal Cyclone & Surge</option>
              <option value="Drought">Agricultural Moisture Drought</option>
            </select>
          </div>

          {/* Select State */}
          <div>
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Target State / Region
            </label>
            <select
              value={selectedStateId}
              onChange={(e) => setSelectedStateId(e.target.value)}
              disabled={isSimulating}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-cyan-500 focus:outline-none"
            >
              <option value="assam">Assam (18 Flooded Districts)</option>
              <option value="bihar">Bihar (14 Flood Districts)</option>
              <option value="odisha">Odisha (11 Cyclone Districts)</option>
              <option value="maharashtra">Maharashtra (8 Drought Districts)</option>
            </select>
          </div>

          {/* Select Severity */}
          <div>
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Disaster Severity Level
            </label>
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              disabled={isSimulating}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-cyan-500 focus:outline-none"
            >
              <option value="moderate">Moderate (Yellow Alert)</option>
              <option value="severe">Severe / High Inundation (Orange)</option>
              <option value="catastrophic">Catastrophic / Basin Wipeout (Red Alert)</option>
            </select>
          </div>
        </div>

        {/* Action Trigger Buttons */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-mono">
              Status: {isSimulating ? `Calculating Stage ${simulationStep} of 6...` : isSimulationCompleted ? 'Simulation Active & Synced' : 'Ready to Run'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={resetSimulation}
              disabled={isSimulating}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-colors disabled:opacity-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <button
              onClick={handleRun}
              disabled={isSimulating}
              className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/30 transition-all disabled:opacity-50"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>{isSimulating ? 'Propagating Simulation...' : 'Execute Live Simulation'}</span>
            </button>
          </div>
        </div>

        {/* Step-by-Step Interactive Cascade Pipeline */}
        <div className="space-y-3">
          {simulationSteps.map((stg) => {
            const Icon = stg.icon;
            const isCompleted = isSimulationCompleted || simulationStep > stg.step;
            const isCurrent = isSimulating && simulationStep === stg.step;
            const isPending = !isSimulationCompleted && simulationStep < stg.step;

            let cardBg = 'bg-slate-950/60 border-slate-800 text-slate-400';
            if (isCurrent) {
              cardBg = 'bg-cyan-950/60 border-cyan-500 text-white ring-1 ring-cyan-500 shadow-[0_0_20px_-3px_rgba(0,229,255,0.3)] animate-pulse';
            } else if (isCompleted) {
              cardBg = 'bg-slate-900/90 border-slate-700 text-slate-200';
            }

            return (
              <div
                key={stg.step}
                className={`p-3.5 rounded-xl border transition-all duration-300 flex items-start gap-3.5 ${cardBg}`}
              >
                <div className={`p-2 rounded-lg mt-0.5 shrink-0 ${
                  isCurrent 
                    ? 'bg-cyan-500 text-slate-950' 
                    : isCompleted 
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                    : 'bg-slate-800 text-slate-500'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-cyan-400">
                        Step 0{stg.step}
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        {stg.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-extrabold text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/30">
                        {stg.metric}
                      </span>
                      {isCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                      {isCurrent && <Radio className="w-4 h-4 text-cyan-400 animate-spin shrink-0" />}
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {stg.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info and close button */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="text-[11px] text-slate-400">
            *Simulation engine calculates inter-state mandi dependency, railway rake scheduling, warehouse flooding vulnerability, and PMFBY claim pools.
          </div>
          <button
            onClick={() => setIsSimulationModalOpen(false)}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
          >
            Apply to Live Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
