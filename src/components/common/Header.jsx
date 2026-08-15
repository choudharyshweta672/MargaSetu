import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Search, 
  Bell, 
  FileText, 
  PlayCircle, 
  Bot, 
  Radio, 
  Globe2, 
  Layers,
  X,
  Clock
} from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';
import RoleSelector from './RoleSelector';
import RiskBadge from './RiskBadge';

export default function Header() {
  const { 
    startSimulation, 
    setIsReportModalOpen, 
    setIsCopilotOpen, 
    toasts, 
    removeToast,
    searchQuery,
    setSearchQuery
  } = useSimulation();

  const [currentTime, setCurrentTime] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }) + ' IST'
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 lg:px-6 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      {/* Left: National Identity & Live Clock */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 p-0.5 shadow-[0_0_15px_-2px_rgba(0,229,255,0.4)] flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center">
              <span className="font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-300 text-sm">
                MS
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-white tracking-wider uppercase font-mono">
                MargaSetu
              </span>
              <span className="text-[11px] text-cyan-400 font-sans font-medium">
                (मार्गसेतु)
              </span>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-red-500/15 text-red-400 border border-red-500/30">
                <Radio className="w-2.5 h-2.5 animate-pulse text-red-500" />
                LIVE OPS
              </span>
            </div>
            <div className="text-[10px] text-slate-400 hidden sm:block">
              National Operations Center • Integrated Disaster-to-Logistics Command
            </div>
          </div>
        </div>

        {/* Live Date / Time */}
        <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-slate-800 text-xs font-mono text-slate-300">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>{currentTime || '15 Aug 2026, 14:40:00 IST'}</span>
        </div>
      </div>

      {/* Middle: Global Search */}
      <div className="hidden md:flex items-center flex-1 max-w-xs mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search state, mandi, corridor, commodity..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
          />
        </div>
      </div>

      {/* Right: Actions, Simulation CTA, SITREP & Persona Switcher */}
      <div className="flex items-center gap-2.5">
        {/* Simulation Hero Trigger */}
        <button
          onClick={() => startSimulation('assam', 'severe')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-md shadow-red-950/50 hover:shadow-[0_0_20px_-3px_rgba(239,68,68,0.5)] transition-all animate-pulse-slow"
        >
          <PlayCircle className="w-4 h-4 text-white shrink-0" />
          <span className="hidden sm:inline">Run Simulation</span>
          <span className="sm:hidden">Simulate</span>
        </button>

        {/* Download Project ZIP Button */}
        <a
          href="/margasetu.zip"
          download="margasetu.zip"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-500/40 hover:border-emerald-400 text-emerald-300 hover:text-emerald-200 text-xs font-bold transition-all shadow-sm"
          title="Download Complete Source Code ZIP (130 KB)"
        >
          <FileText className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden md:inline">Download ZIP</span>
        </a>

        {/* SITREP Executive Report Modal Button */}
        <button
          onClick={() => setIsReportModalOpen(true)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 hover:text-cyan-300 text-xs font-semibold transition-colors"
          title="Generate Official Situation Report (SITREP)"
        >
          <FileText className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden xl:inline">SITREP</span>
        </button>

        {/* AI Copilot Button */}
        <button
          onClick={() => setIsCopilotOpen(true)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 text-xs font-semibold transition-colors"
          title="Open MargaSetu Copilot AI"
        >
          <Bot className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="hidden xl:inline">Copilot AI</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <Bell className="w-4 h-4" />
            {toasts.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                {toasts.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <div className="absolute right-0 mt-2 w-80 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Live Disaster Alerts ({toasts.length})
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">ISRO/IMD Feeds</span>
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto">
                  {toasts.map((toast) => (
                    <div
                      key={toast.id}
                      className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs relative group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-white">{toast.title}</span>
                        <button
                          onClick={() => removeToast(toast.id)}
                          className="text-slate-500 hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-slate-300 text-[11px] leading-relaxed">{toast.message}</p>
                      <span className="text-[9px] text-slate-500 font-mono mt-1 block">{toast.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Role Persona Switcher */}
        <RoleSelector />
      </div>
    </header>
  );
}
