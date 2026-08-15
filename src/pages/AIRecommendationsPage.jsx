import React from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  ShieldAlert, 
  Clock, 
  Send,
  Zap,
  Users,
  Target
} from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { aiRecommendations } from '../data/aiRecommendationsData';
import RiskBadge from '../components/common/RiskBadge';

export default function AIRecommendationsPage() {
  const { addToast } = useSimulation();

  const handleExecute = (rec) => {
    addToast(
      `Directive Executed: ${rec.title}`,
      `Authorized action protocol sent to ${rec.targetStakeholders.join(', ')}.`,
      'safe'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              AI Decision Support & Policy Directives Command
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Prescriptive intelligence matching real-time multi-hazard telemetry with high-impact government action protocols.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="6 DIRECTIVES ACTIVE" size="md" />
        </div>
      </div>

      {/* Strategic AI Directives List */}
      <div className="space-y-4">
        {aiRecommendations.map((rec) => (
          <div
            key={rec.id}
            className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 transition-all text-xs flex flex-col justify-between"
          >
            <div>
              {/* Top Row: Rank, Category & Priority */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <span className="h-7 w-7 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-mono font-black text-xs">
                    0{rec.rank}
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-white">
                      {rec.title}
                    </h3>
                    <span className="text-[10px] text-cyan-400 font-mono">
                      {rec.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-slate-400">
                    Confidence: <strong className="text-cyan-300">{rec.confidenceScore}%</strong>
                  </span>
                  <RiskBadge level={rec.priority} size="sm" />
                </div>
              </div>

              {/* Action Description */}
              <p className="text-sm text-slate-200 leading-relaxed mb-4">
                {rec.actionText}
              </p>

              {/* Quantified Impact Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
                {rec.impactMetrics.map((met, mIdx) => (
                  <div key={mIdx} className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] uppercase font-semibold text-slate-400 block">
                      {met.label}
                    </span>
                    <span className="text-base font-mono font-extrabold text-cyan-300 mt-0.5 block">
                      {met.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Target Stakeholders & Timeline */}
              <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span><strong>Target Executing Agencies:</strong> {rec.targetStakeholders.join(' • ')}</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Timeline: {rec.timeline}</span>
                </div>
              </div>
            </div>

            {/* Bottom Action Execution Button */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] text-emerald-400 font-mono font-semibold">
                ✓ {rec.expectedImpact}
              </span>
              <button
                onClick={() => handleExecute(rec)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs shadow-md transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Execute & Dispatch Directive</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
