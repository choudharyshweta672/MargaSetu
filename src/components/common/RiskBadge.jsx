import React from 'react';

export default function RiskBadge({ level = 'SAFE', size = 'md', className = '' }) {
  const norm = String(level).toUpperCase();

  let colors = {
    bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    dot: 'bg-emerald-400',
    label: 'SAFE'
  };

  if (norm.includes('CRITICAL') || norm.includes('RED') || norm.includes('SEVERE')) {
    colors = {
      bg: 'bg-red-500/15 text-red-400 border-red-500/40 shadow-sm shadow-red-500/10',
      dot: 'bg-red-500 animate-pulse',
      label: 'CRITICAL'
    };
  } else if (norm.includes('HIGH') || norm.includes('ORANGE')) {
    colors = {
      bg: 'bg-orange-500/15 text-orange-400 border-orange-500/40',
      dot: 'bg-orange-400',
      label: 'HIGH RISK'
    };
  } else if (norm.includes('WARN') || norm.includes('YELLOW') || norm.includes('MODERATE')) {
    colors = {
      bg: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
      dot: 'bg-amber-400',
      label: 'WARNING'
    };
  } else if (norm.includes('INFO') || norm.includes('BLUE') || norm.includes('SURPLUS')) {
    colors = {
      bg: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
      dot: 'bg-cyan-400',
      label: norm.includes('SURPLUS') ? 'SURPLUS HUB' : 'INFORMATIONAL'
    };
  }

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 tracking-wider',
    md: 'text-xs px-2.5 py-1 font-semibold tracking-wide',
    lg: 'text-sm px-3.5 py-1.5 font-bold tracking-wider'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border uppercase ${colors.bg} ${sizeClasses[size] || sizeClasses.md} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} />
      {level || colors.label}
    </span>
  );
}
