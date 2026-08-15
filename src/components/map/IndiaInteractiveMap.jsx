import React, { useState } from 'react';
import { 
  Layers, 
  MapPin, 
  AlertTriangle, 
  CloudRain, 
  Wind, 
  Sun, 
  ChevronRight, 
  Eye,
  Activity,
  Maximize2,
  Info,
  Play
} from 'lucide-react';
import { stateDisasterProfiles } from '../../data/indiaDisasterData';
import { useSimulation } from '../../context/SimulationContext';
import RiskBadge from '../common/RiskBadge';

export default function IndiaInteractiveMap({ onStateSelect, className = '' }) {
  const { startSimulation, activeDisaster, setActiveDisaster } = useSimulation();
  const [selectedState, setSelectedState] = useState(activeDisaster || stateDisasterProfiles[0]);
  const [activeLayer, setActiveLayer] = useState('all'); // all, floods, cyclones, droughts, logistics
  const [hoveredState, setHoveredState] = useState(null);

  // Approximate relative coordinates for interactive SVG overlay of Indian states
  const stateCoordinates = {
    assam: { x: 790, y: 310, radius: 24, label: 'Assam' },
    bihar: { x: 590, y: 320, radius: 22, label: 'Bihar' },
    'west-bengal': { x: 670, y: 390, radius: 20, label: 'West Bengal' },
    odisha: { x: 590, y: 460, radius: 22, label: 'Odisha' },
    maharashtra: { x: 340, y: 510, radius: 26, label: 'Maharashtra' },
    punjab: { x: 320, y: 190, radius: 18, label: 'Punjab (Surplus)' },
    haryana: { x: 350, y: 225, radius: 16, label: 'Haryana (Surplus)' },
    karnataka: { x: 340, y: 640, radius: 22, label: 'Karnataka' },
    'andhra-pradesh': { x: 440, y: 600, radius: 22, label: 'Andhra Pradesh' }
  };

  const handleStateClick = (state) => {
    setSelectedState(state);
    setActiveDisaster(state);
    if (onStateSelect) onStateSelect(state);
  };

  const getMarkerColor = (risk) => {
    if (risk === 'CRITICAL') return { fill: '#ef4444', pulse: 'bg-red-500' };
    if (risk === 'HIGH') return { fill: '#f97316', pulse: 'bg-orange-500' };
    if (risk === 'MODERATE' || risk === 'WARNING') return { fill: '#f59e0b', pulse: 'bg-amber-500' };
    return { fill: '#10b981', pulse: 'bg-emerald-500' };
  };

  const filteredStates = stateDisasterProfiles.filter(st => {
    if (activeLayer === 'all') return true;
    if (activeLayer === 'floods') return st.disasterType === 'Flood';
    if (activeLayer === 'cyclones') return st.disasterType === 'Cyclone';
    if (activeLayer === 'droughts') return st.disasterType === 'Drought';
    if (activeLayer === 'surplus') return st.riskLevel === 'SAFE';
    return true;
  });

  return (
    <div className={`relative rounded-xl bg-slate-950 border border-slate-800 overflow-hidden ${className}`}>
      {/* Top Map Bar with Layer Toggles */}
      <div className="p-3.5 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-white">
            National Agricultural Disaster Geospatial Matrix
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            ISRO SAR & Doppler Synced
          </span>
        </div>

        {/* Layer Filters */}
        <div className="flex items-center gap-1 overflow-x-auto">
          {[
            { id: 'all', label: 'All Hazards (7)' },
            { id: 'floods', label: 'Floods (3)' },
            { id: 'cyclones', label: 'Cyclones (2)' },
            { id: 'droughts', label: 'Droughts (2)' },
            { id: 'surplus', label: 'Surplus Feeder Hubs' }
          ].map(layer => (
            <button
              key={layer.id}
              onClick={() => setActiveLayer(layer.id)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap ${
                activeLayer === layer.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50'
                  : 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              {layer.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map Body: Interactive SVG Canvas + State Inspector Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
        {/* Left 8 Cols: Geospatial Vector Map */}
        <div className="lg:col-span-8 relative flex items-center justify-center p-4 bg-gradient-to-b from-[#070d19] via-[#091322] to-[#070d19]">
          {/* Subtle Grid Radar Background */}
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]" />

          <svg
            viewBox="0 0 950 820"
            className="w-full h-auto max-h-[440px] select-none"
            style={{ filter: 'drop-shadow(0 0 20px rgba(0,229,255,0.05))' }}
          >
            {/* Stylized India Landmass Outline */}
            <path
              d="M 320 90 L 370 120 L 410 110 L 440 160 L 480 180 L 530 220 L 580 230 L 640 260 L 710 260 L 760 220 L 820 230 L 860 290 L 840 340 L 780 370 L 730 330 L 680 340 L 660 410 L 620 480 L 550 560 L 480 670 L 420 740 L 380 770 L 350 740 L 320 660 L 300 580 L 260 520 L 230 460 L 220 380 L 240 310 L 270 250 L 290 170 Z"
              fill="#0d1b2a"
              stroke="#1e2d4d"
              strokeWidth="2"
              strokeDasharray="4 4"
              opacity="0.85"
            />

            {/* Inter-State Freight Corridor Links */}
            <line x1="320" y1="190" x2="670" y2="390" stroke="#00e5ff" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.4" />
            <line x1="670" y1="390" x2="790" y2="310" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 3" opacity="0.8" />
            <line x1="340" y1="510" x2="590" y2="460" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />

            {/* Render State Hotspot Nodes */}
            {filteredStates.map((state) => {
              const coords = stateCoordinates[state.id] || { x: 450, y: 400, radius: 20, label: state.name };
              const isSelected = selectedState.id === state.id;
              const markerColor = getMarkerColor(state.riskLevel);

              return (
                <g
                  key={state.id}
                  onClick={() => handleStateClick(state)}
                  onMouseEnter={() => setHoveredState(state)}
                  onMouseLeave={() => setHoveredState(null)}
                  className="cursor-pointer transition-transform duration-200 hover:scale-110"
                >
                  {/* Radar Pulse Ring for Critical Nodes */}
                  {(state.riskLevel === 'CRITICAL' || isSelected) && (
                    <circle
                      cx={coords.x}
                      cy={coords.y}
                      r={coords.radius * 1.8}
                      fill="none"
                      stroke={markerColor.fill}
                      strokeWidth="1.5"
                      opacity="0.4"
                      className="animate-ping origin-center"
                    />
                  )}

                  {/* Outer Glowing Ring */}
                  <circle
                    cx={coords.x}
                    cy={coords.y}
                    r={coords.radius * (isSelected ? 1.3 : 1.0)}
                    fill={isSelected ? '#00e5ff' : markerColor.fill}
                    fillOpacity={isSelected ? 0.35 : 0.2}
                    stroke={isSelected ? '#00f0ff' : markerColor.fill}
                    strokeWidth={isSelected ? 3 : 1.5}
                  />

                  {/* Center Node Core */}
                  <circle
                    cx={coords.x}
                    cy={coords.y}
                    r={coords.radius * 0.45}
                    fill={markerColor.fill}
                  />

                  {/* Node Label Text */}
                  <text
                    x={coords.x}
                    y={coords.y - coords.radius - 6}
                    textAnchor="middle"
                    fill={isSelected ? '#00e5ff' : '#f1f5f9'}
                    fontSize="13"
                    fontWeight="bold"
                    fontFamily="Inter, sans-serif"
                    style={{ textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}
                  >
                    {coords.label}
                  </text>

                  {/* Subtitle / Risk Tag */}
                  <text
                    x={coords.x}
                    y={coords.y + coords.radius + 14}
                    textAnchor="middle"
                    fill={markerColor.fill}
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {state.riskLevel === 'SAFE' ? 'SURPLUS' : `${state.disasterType} (${state.riskLevel})`}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Quick Legend Overlay */}
          <div className="absolute bottom-3 left-3 p-2.5 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-800 text-[10px] space-y-1">
            <div className="text-slate-400 font-bold uppercase tracking-wider mb-1">Live Risk Legend</div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span className="text-slate-300">Critical (&gt;₹2,000 Cr loss)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              <span className="text-slate-300">High Risk (&gt;₹1,000 Cr)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span className="text-slate-300">Warning / Moisture Stress</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-slate-300">Surplus Rebalancing Hub</span>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Selected State Telemetry Drawer */}
        <div className="lg:col-span-4 p-4 lg:p-5 bg-slate-900/95 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-black text-white">
                    {selectedState.name}
                  </h3>
                  <span className="text-xs text-slate-400 font-sans">
                    ({selectedState.hindiName})
                  </span>
                </div>
                <span className="text-xs text-cyan-400 font-mono font-medium">
                  {selectedState.disasterSubtype}
                </span>
              </div>
              <RiskBadge level={selectedState.riskLevel} size="md" />
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 gap-2 my-3">
              <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80">
                <span className="text-[10px] font-semibold text-slate-400 uppercase block">Affected Districts</span>
                <span className="text-sm font-bold text-white font-mono">{selectedState.affectedDistricts} / {selectedState.totalDistricts}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80">
                <span className="text-[10px] font-semibold text-slate-400 uppercase block">Agri Area at Risk</span>
                <span className="text-sm font-bold text-cyan-300 font-mono">{selectedState.affectedAgriArea}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80">
                <span className="text-[10px] font-semibold text-slate-400 uppercase block">Crop Damage Loss</span>
                <span className="text-sm font-bold text-red-400 font-mono">{selectedState.estimatedCropLoss}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80">
                <span className="text-[10px] font-semibold text-slate-400 uppercase block">Mandi Supply Drop</span>
                <span className="text-sm font-bold text-amber-400 font-mono">{selectedState.mandiSupplyDrop}</span>
              </div>
            </div>

            {/* Active Alerts List */}
            <div className="my-3">
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                Active Ground Alerts ({selectedState.activeAlerts?.length || 0})
              </span>
              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {selectedState.activeAlerts?.map((alert, idx) => (
                  <div key={idx} className="p-2 rounded bg-slate-950 text-[11px] text-slate-300 border-l-2 border-cyan-400 flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{alert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Action: Run Simulation on Selected State */}
          <div className="pt-3 border-t border-slate-800 mt-2">
            <button
              onClick={() => startSimulation(selectedState.id, 'severe')}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-md transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Simulate {selectedState.name} Impact Cascade</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
