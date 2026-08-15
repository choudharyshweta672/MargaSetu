import React from 'react';
import { Radio, RotateCcw, Play, FileText, ArrowUpRight } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function SimulationBanner() {
  const { 
    isSimulationCompleted, 
    startSimulation, 
    resetSimulation, 
    setIsReportModalOpen,
    activeDisaster,
    scenarioSeverity
  } = useSimulation();

  if (!isSimulationCompleted) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-red-950/90 via-slate-900/95 to-orange-950/90 border-b border-red-500/30 px-4 py-2.5 text-xs text-slate-200">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Active Simulation Badge */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/40 font-mono font-bold text-[10px] uppercase">
            <Radio className="w-3 h-3 animate-pulse text-red-500" />
            <span>Active Scenario</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bold text-white">
              {activeDisaster?.name || 'Assam'} {activeDisaster?.disasterType || 'Flood'} Live Simulation
            </span>
            <span className="text-slate-500 hidden sm:inline">•</span>
            <span className="text-cyan-300 font-mono hidden md:inline">
              4.8L Ha Inundated | ₹2,140 Cr Crop Loss | 32% Mandi Drop | 14 Corridors Blocked
            </span>
          </div>
        </div>

        {/* Right: Quick Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold border border-slate-700 transition-colors"
          >
            <FileText className="w-3 h-3 text-cyan-400" />
            <span>Generate SITREP</span>
          </button>

          <button
            onClick={() => startSimulation('assam', 'severe')}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-950 hover:bg-cyan-900 text-cyan-300 text-[11px] font-semibold border border-cyan-500/30 transition-colors"
          >
            <Play className="w-3 h-3" />
            <span>Rerun Simulation</span>
          </button>

          <button
            onClick={resetSimulation}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            title="Reset Simulation"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
