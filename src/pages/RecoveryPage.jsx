import React, { useState } from 'react';
import { 
  RefreshCw, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  Circle, 
  Layers, 
  ShieldCheck, 
  Building2 
} from 'lucide-react';
import { recoveryPhases } from '../data/recoveryData';
import RiskBadge from '../components/common/RiskBadge';

export default function RecoveryPage() {
  const [phases, setPhases] = useState(recoveryPhases);

  const toggleTask = (phaseIdx, taskIdx) => {
    setPhases(prev => {
      const copy = [...prev];
      copy[phaseIdx].tasks[taskIdx].completed = !copy[phaseIdx].tasks[taskIdx].completed;
      const completedCount = copy[phaseIdx].tasks.filter(t => t.completed).length;
      copy[phaseIdx].completionPercentage = Math.round((completedCount / copy[phaseIdx].tasks.length) * 100);
      return copy;
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              3-Phase Agricultural Rehabilitation & Recovery Matrix
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Structured 0 to 180 day rehabilitation trajectory connecting immediate humanitarian relief with long-term climate resilience.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="74 DAYS TARGET CYCLE" size="md" />
        </div>
      </div>

      {/* Top 3 Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block font-mono">Total Recovery Fund</span>
          <span className="text-2xl font-mono font-extrabold text-emerald-400 mt-1 block">₹3,280 Cr</span>
          <span className="text-[11px] text-slate-400 mt-1 block">₹592 Cr Disbursed (18%)</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block font-mono">Target Acreage Rejuvenation</span>
          <span className="text-2xl font-mono font-extrabold text-cyan-300 mt-1 block">4.8 Lakh Ha</span>
          <span className="text-[11px] text-cyan-400 mt-1 block">3.2L Ha Sowing Swarna Sub-1</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block font-mono">Estimated Normalization</span>
          <span className="text-2xl font-mono font-extrabold text-white mt-1 block">74 Days</span>
          <span className="text-[11px] text-emerald-400 mt-1 block">-18 Days via Fast-Track Protocol</span>
        </div>
      </div>

      {/* 3-Phase Progression Stream */}
      <div className="space-y-6">
        {phases.map((phase, pIdx) => (
          <div
            key={phase.phase}
            className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4"
          >
            {/* Phase Title & Progress Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <span className={`h-8 w-8 rounded-lg flex items-center justify-center font-mono font-bold text-sm ${
                  phase.phase === 1
                    ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                    : phase.phase === 2
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                    : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                }`}>
                  0{phase.phase}
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    {phase.name}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">
                    Time Window: <strong className="text-cyan-300">{phase.timeWindow}</strong> • Budget: <strong>₹{phase.budgetAllocatedCr} Cr</strong>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[10px] uppercase text-slate-400 block font-mono">Execution Progress</span>
                  <span className="text-sm font-bold font-mono text-white">{phase.completionPercentage}%</span>
                </div>
                <RiskBadge level={phase.status} size="sm" />
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  phase.phase === 1 ? 'bg-red-500' : phase.phase === 2 ? 'bg-amber-400' : 'bg-cyan-500'
                }`}
                style={{ width: `${phase.completionPercentage}%` }}
              />
            </div>

            {/* Strategic Focus Text */}
            <div className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <strong className="text-cyan-400">Core Strategic Focus:</strong> {phase.focusArea}
            </div>

            {/* Tasks Action Checklist */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
                Key Milestone Deliverables & Agency Sign-Offs:
              </span>
              <div className="space-y-2">
                {phase.tasks.map((task, tIdx) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(pIdx, tIdx)}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 cursor-pointer text-xs transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {task.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-600 shrink-0" />
                      )}
                      <span className={task.completed ? 'text-slate-400 line-through' : 'text-white font-medium'}>
                        {task.title}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono text-cyan-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 shrink-0">
                      {task.agency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
