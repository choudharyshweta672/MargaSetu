import React, { useState } from 'react';
import { 
  UserCheck, 
  ShieldAlert, 
  Building, 
  MapPin, 
  User, 
  Store, 
  Warehouse, 
  Truck, 
  FileCheck, 
  ChevronDown, 
  Check 
} from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';
import { userPersonas } from '../../data/personaData';

export default function RoleSelector() {
  const { currentRole, setCurrentRole } = useSimulation();
  const [isOpen, setIsOpen] = useState(false);

  const iconMap = {
    ShieldAlert,
    Building,
    MapPin,
    User,
    Store,
    Warehouse,
    Truck,
    FileCheck
  };

  const CurrentIcon = iconMap[currentRole.icon] || UserCheck;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-cyan-500/30 hover:border-cyan-400/60 text-left transition-all shadow-sm"
      >
        <div className="p-1.5 rounded bg-cyan-500/10 text-cyan-400">
          <CurrentIcon className="w-4 h-4" />
        </div>
        <div className="hidden xl:block">
          <div className="text-[10px] font-mono uppercase tracking-wider text-cyan-400">
            View Dashboard As
          </div>
          <div className="text-xs font-bold text-white truncate max-w-[160px]">
            {currentRole.name}
          </div>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
            <div className="px-3 py-2 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Switch Operational Persona
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                8 Integrated Roles
              </span>
            </div>

            <div className="max-h-96 overflow-y-auto py-1 space-y-1">
              {userPersonas.map((persona) => {
                const Icon = iconMap[persona.icon] || User;
                const isSelected = persona.id === currentRole.id;

                return (
                  <button
                    key={persona.id}
                    onClick={() => {
                      setCurrentRole(persona.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-lg text-left transition-colors ${
                      isSelected 
                        ? 'bg-cyan-950/60 border border-cyan-500/40 text-white' 
                        : 'hover:bg-slate-800/70 text-slate-300'
                    }`}
                  >
                    <div className={`p-2 rounded-lg mt-0.5 shrink-0 ${isSelected ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-400'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold truncate">
                          {persona.name}
                        </span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                      </div>
                      <div className="text-[11px] text-cyan-400/90 font-medium truncate">
                        {persona.roleTitle}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate mt-0.5">
                        {persona.department}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
