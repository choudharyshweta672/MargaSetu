import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CloudRain, 
  Sprout, 
  Network, 
  AlertOctagon, 
  PackageCheck, 
  Store, 
  Warehouse, 
  Truck, 
  ShieldCheck, 
  RefreshCw, 
  Sparkles, 
  FileText, 
  Database, 
  Activity, 
  UserCheck,
  Home,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function Sidebar() {
  const location = useLocation();
  const { currentRole, setIsReportModalOpen } = useSimulation();

  const navGroups = [
    {
      group: 'COMMAND & SENSORS',
      items: [
        { name: 'Command Center', path: '/command-center', icon: LayoutDashboard, badge: 'Live' },
        { name: 'Disaster Intelligence', path: '/disasters', icon: CloudRain, badge: '7 Zones' },
        { name: 'Agricultural Damage', path: '/agri-damage', icon: Sprout, badge: '18.4L Ha' }
      ]
    },
    {
      group: 'SUPPLY CHAIN & PREDICTION',
      items: [
        { name: 'Supply Chain Flow', path: '/supply-chain', icon: Network },
        { name: 'Food Shortage Forecast', path: '/shortage-forecast', icon: AlertOctagon, badge: 'Critical' },
        { name: 'Mandi Intelligence', path: '/mandis', icon: Store, badge: '-21%' },
        { name: 'Warehouses & Silos', path: '/warehouses', icon: Warehouse, badge: '87 Flood' },
        { name: 'Logistics Corridors', path: '/logistics', icon: Truck, badge: '14 Blocked' }
      ]
    },
    {
      group: 'DECISION & RECOVERY',
      items: [
        { name: 'Resource Allocation', path: '/resource-allocation', icon: PackageCheck, badge: 'Rebalance' },
        { name: 'AI Decision Support', path: '/ai-recommendations', icon: Sparkles, badge: '6 Actions' },
        { name: 'Recovery Matrix', path: '/recovery', icon: RefreshCw, badge: '74 Days' },
        { name: 'Crop Insurance (PMFBY)', path: '/insurance', icon: ShieldCheck, badge: '61% Verified' },
        { name: 'Farmer Portal View', path: '/farmer-view', icon: UserCheck, badge: 'Citizen' }
      ]
    }
  ];

  return (
    <aside className="w-64 shrink-0 bg-slate-950/95 border-r border-slate-800 flex flex-col h-[calc(100vh-4rem)] sticky top-16 select-none overflow-y-auto">
      {/* Active Persona Banner */}
      <div className="p-3 mx-3 mt-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs">
        <div className="flex items-center justify-between text-[10px] uppercase font-mono text-cyan-400 font-bold mb-1">
          <span>Active Persona</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>
        <div className="font-bold text-white truncate">{currentRole.name}</div>
        <div className="text-[10px] text-slate-400 truncate">{currentRole.jurisdiction}</div>
      </div>

      {/* Main Navigation Links */}
      <div className="flex-1 px-3 py-3 space-y-4">
        {navGroups.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            <div className="px-3 text-[10px] font-mono font-bold tracking-wider text-slate-500 uppercase">
              {group.group}
            </div>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group ${
                    isActive
                      ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_-2px_rgba(0,229,255,0.2)]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                    <span className="truncate">{item.name}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase font-bold shrink-0 ${
                        item.badge === 'Live' || item.badge === 'Critical'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : isActive
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}

        {/* SITREP Executive Report Generator */}
        <div className="pt-2 border-t border-slate-800/80">
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900/70 hover:bg-slate-800 border border-slate-800 transition-colors group"
          >
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Situation Report</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300" />
          </button>
        </div>
      </div>

      {/* Footer / System Status & Data Feeds */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950 space-y-2 text-[11px]">
        <NavLink
          to="/data-sources"
          className="flex items-center justify-between px-2 py-1.5 rounded hover:bg-slate-900 text-slate-400 hover:text-cyan-300 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Database className="w-3.5 h-3.5 text-slate-400" />
            <span>Data Sources & Model</span>
          </div>
          <ExternalLink className="w-3 h-3 text-slate-600" />
        </NavLink>

        <NavLink
          to="/"
          className="flex items-center justify-between px-2 py-1.5 rounded hover:bg-slate-900 text-slate-400 hover:text-cyan-300 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Home className="w-3.5 h-3.5 text-slate-400" />
            <span>Return to Landing Page</span>
          </div>
        </NavLink>

        <div className="px-2 py-1.5 rounded bg-slate-900/60 border border-slate-800/60 flex items-center justify-between text-[10px]">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
            <span>ISRO/IMD Telemetry</span>
          </div>
          <span className="font-mono text-emerald-400 font-bold">ONLINE</span>
        </div>
      </div>
    </aside>
  );
}
