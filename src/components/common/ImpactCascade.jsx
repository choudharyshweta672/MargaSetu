import React, { useState } from 'react';
import { 
  CloudRain, 
  Sprout, 
  Store, 
  Truck, 
  AlertTriangle, 
  TrendingUp, 
  PackageCheck, 
  RefreshCw,
  ChevronRight,
  Info
} from 'lucide-react';
import { assamScenarioData } from '../../data/assamScenarioData';
import RiskBadge from './RiskBadge';

export default function ImpactCascade({ className = '' }) {
  const [activeStageId, setActiveStageId] = useState('flood-surge');
  const stages = assamScenarioData.cascadeStages;

  const stageIcons = {
    1: CloudRain,
    2: Sprout,
    3: Store,
    4: Truck,
    5: AlertTriangle,
    6: TrendingUp,
    7: PackageCheck,
    8: RefreshCw
  };

  const currentStage = stages.find(s => s.id === activeStageId) || stages[0];

  return (
    <div className={`rounded-xl bg-slate-900/90 border border-slate-800 p-5 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Disaster-to-Decision Impact Cascade Flow
            </h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              Interactive Propagation Chain
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Click any node below to inspect downstream transmission from raw flood surge to national supply chain recovery.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="CRITICAL CASCADE ACTIVE" size="sm" />
        </div>
      </div>

      {/* Horizontal Cascade Step Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-6">
        {stages.map((stg) => {
          const Icon = stageIcons[stg.stage] || CloudRain;
          const isSelected = stg.id === activeStageId;
          
          let borderStyle = 'border-slate-800 hover:border-slate-700 bg-slate-950/50';
          if (isSelected) {
            borderStyle = 'border-cyan-500 bg-cyan-950/40 shadow-[0_0_15px_-3px_rgba(0,229,255,0.3)] ring-1 ring-cyan-500';
          }

          return (
            <button
              key={stg.id}
              onClick={() => setActiveStageId(stg.id)}
              className={`relative flex flex-col items-start p-3 rounded-lg border text-left transition-all duration-200 group ${borderStyle}`}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded">
                  0{stg.stage}
                </span>
                <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-300' : 'text-slate-400 group-hover:text-slate-200'}`} />
              </div>

              <span className={`text-xs font-bold truncate w-full ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                {stg.title}
              </span>

              <span className="text-[10px] font-semibold text-cyan-400 mt-1 truncate w-full">
                {stg.metric}
              </span>

              {/* Connecting chevron indicator */}
              {stg.stage < 8 && (
                <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-slate-600 pointer-events-none">
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Node Detailed Inspection Panel */}
      <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-4 lg:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4 pb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              {React.createElement(stageIcons[currentStage.stage] || CloudRain, { className: 'w-6 h-6' })}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                  Stage 0{currentStage.stage} of 08
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-xs text-slate-400 font-semibold">
                  {currentStage.tag}
                </span>
              </div>
              <h4 className="text-lg font-bold text-white mt-0.5">
                {currentStage.title} — {currentStage.subtitle}
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[10px] uppercase font-semibold text-slate-400 block">Primary Measured Impact</span>
              <span className="text-base font-bold text-cyan-300 font-mono">{currentStage.metric}</span>
            </div>
            <RiskBadge level={currentStage.status} size="md" />
          </div>
        </div>

        <p className="text-sm text-slate-300 mb-4 leading-relaxed">
          {currentStage.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {currentStage.details.map((detail, idx) => (
            <div key={idx} className="flex items-start gap-2.5 p-3 rounded-md bg-slate-900/60 border border-slate-800/60">
              <Info className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
              <span className="text-xs text-slate-300 leading-normal">{detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
