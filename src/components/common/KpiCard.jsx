import React from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

export default function KpiCard({
  title,
  value,
  unit = '',
  trend,
  trendType = 'info',
  icon: Icon,
  description,
  accent = 'cyan',
  className = '',
  onClick
}) {
  const getTrendBadge = () => {
    if (!trend) return null;
    let color = 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
    let TrendIcon = Info;

    if (trendType === 'critical' || trendType === 'negative') {
      color = 'bg-red-500/10 text-red-400 border-red-500/30';
      TrendIcon = TrendingUp;
    } else if (trendType === 'warning') {
      color = 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      TrendIcon = AlertTriangle;
    } else if (trendType === 'safe' || trendType === 'positive') {
      color = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      TrendIcon = CheckCircle2;
    }

    return (
      <div className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full border ${color}`}>
        <TrendIcon className="w-3 h-3" />
        <span>{trend}</span>
      </div>
    );
  };

  const accentBorder = {
    cyan: 'hover:border-cyan-500/50 group-hover:shadow-[0_0_20px_-5px_rgba(0,229,255,0.15)]',
    red: 'hover:border-red-500/50 group-hover:shadow-[0_0_20px_-5px_rgba(239,68,68,0.15)]',
    amber: 'hover:border-amber-500/50 group-hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.15)]',
    emerald: 'hover:border-emerald-500/50 group-hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.15)]'
  };

  return (
    <div
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-800 p-4 transition-all duration-300 ${accentBorder[accent] || accentBorder.cyan} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Top light beam accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent opacity-40 group-hover:opacity-100 transition-opacity" />

      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
          {title}
        </span>
        {Icon && (
          <div className="p-2 rounded-lg bg-slate-800/80 text-cyan-400 group-hover:bg-cyan-500/10 group-hover:text-cyan-300 transition-colors">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight font-mono">
          {value}
        </span>
        {unit && (
          <span className="text-xs font-medium text-slate-400">
            {unit}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/60 mt-1">
        {getTrendBadge()}
        {description && (
          <span className="text-[11px] text-slate-400 truncate max-w-[140px]" title={description}>
            {description}
          </span>
        )}
      </div>
    </div>
  );
}
