import React, { useState } from 'react';
import { 
  CloudRain, 
  Wind, 
  Sun, 
  AlertTriangle, 
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  ShieldAlert, 
  Activity,
  Layers,
  Radio
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { activeDisasterList, nationalMultiTimeline } from '../data/nationalStats';
import { assamScenarioData } from '../data/assamScenarioData';
import RiskBadge from '../components/common/RiskBadge';

export default function DisasterIntelligencePage() {
  const [selectedTimeline, setSelectedTimeline] = useState('30d'); // 7d, 30d, 90d
  const forecasts = assamScenarioData.aiForecast;

  const currentForecast = selectedTimeline === '7d' 
    ? forecasts.sevenDays 
    : selectedTimeline === '30d' 
    ? forecasts.thirtyDays 
    : forecasts.ninetyDays;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <CloudRain className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              Disaster Early Warning & Predictive Intelligence
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Multi-temporal hydro-meteorological anomaly modeling & downstream agricultural vulnerability index.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="7 ACTIVE DISASTER ZONES" size="md" />
        </div>
      </div>

      {/* Multi-Hazard Active Disaster Feed Cards */}
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono mb-3 flex items-center justify-between">
          <span>Active Hazard Early Warnings (7 Multi-State Watch Zones)</span>
          <span className="text-cyan-400">ISRO SAR / IMD Radar Feed</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {activeDisasterList.map((disaster) => (
            <div
              key={disaster.id}
              className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-all text-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded bg-slate-800 text-cyan-400">
                      {disaster.type === 'Flood' ? <CloudRain className="w-4 h-4" /> : disaster.type === 'Cyclone' ? <Wind className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    </span>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">{disaster.state}</span>
                      <h4 className="font-bold text-white leading-tight">{disaster.title}</h4>
                    </div>
                  </div>
                  <RiskBadge level={disaster.severity} size="sm" />
                </div>

                <div className="grid grid-cols-2 gap-2 my-3 p-2 rounded-lg bg-slate-950/80 border border-slate-800/80">
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block font-semibold">Agri Land at Risk</span>
                    <span className="text-xs font-mono font-bold text-cyan-300">{disaster.affectedArea}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block font-semibold">Crop Loss Est.</span>
                    <span className="text-xs font-mono font-bold text-red-400">{disaster.cropLossEst}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block font-semibold">Districts</span>
                    <span className="text-xs font-mono font-bold text-slate-200">{disaster.districtsCount} Districts</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-slate-400 block font-semibold">Supply Impact</span>
                    <span className="text-xs font-mono font-bold text-amber-400">{disaster.foodSupplyRisk}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-800/80">
                <span className="text-red-400 font-bold">{disaster.alertLevel}</span>
                <span className="font-mono">{disaster.updatedAgo}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Disaster Impact Trajectory Forecast Section */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              <h3 className="text-base font-bold text-white tracking-wide font-mono uppercase">
                AI Disaster Downstream Impact Forecast
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Simulating downstream supply shockwaves, price pressure, and buffer depletion across multi-temporal horizons.
            </p>
          </div>

          {/* Horizon Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-lg bg-slate-950 border border-slate-800">
            {[
              { id: '7d', label: 'Next 7 Days (Emergency)' },
              { id: '30d', label: 'Next 30 Days (Stabilization)' },
              { id: '90d', label: 'Next 90 Days (Recovery)' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedTimeline(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                  selectedTimeline === tab.id
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Horizon Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">Direct Farm Loss</span>
            <span className="text-base font-mono font-extrabold text-red-400">{currentForecast.cropLossEconomic}</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">Total Economic Shock</span>
            <span className="text-base font-mono font-extrabold text-amber-300">{currentForecast.projectedEconomicImpact}</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">Mandi Supply Drop</span>
            <span className="text-base font-mono font-extrabold text-red-400">-{currentForecast.expectedMandiSupplyDrop}</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">Shortage Probability</span>
            <span className="text-base font-mono font-extrabold text-red-400">{currentForecast.shortageProbability}%</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">Retail Price Pressure</span>
            <span className="text-base font-mono font-extrabold text-amber-400">{currentForecast.pricePressureRange}</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">Critical Districts</span>
            <span className="text-base font-mono font-extrabold text-cyan-300">{currentForecast.criticalDistricts} Districts</span>
          </div>
        </div>

        {/* Predictive Multi-Timeline Trajectory Chart */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono mb-4">
            90-Day Supply vs Price Trajectory Simulation (Normal baseline = 100)
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={nationalMultiTimeline} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSupply" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#00e5ff" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[50, 130]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0e172a', borderColor: '#1e2d4d', fontSize: '11px', borderRadius: '8px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="projectedSupply" stroke="#00e5ff" strokeWidth={2} fillOpacity={1} fill="url(#colorSupply)" name="Projected Food Supply Index" />
                <Area type="monotone" dataKey="priceIndex" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" name="Retail Food Price Index" />
                <Line type="monotone" dataKey="bufferStockDays" stroke="#10b981" strokeWidth={2} strokeDasharray="4 4" name="Buffer Stock Days Remaining" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Methodology Explanation Box */}
        <div className="p-3.5 rounded-lg bg-cyan-950/30 border border-cyan-500/30 text-xs text-slate-300">
          <strong className="text-cyan-300">AI Predictive Methodology Note:</strong> The MargaSetu model estimates downstream food-supply disruption based on crop damage, historical production patterns, mandi dependency, road connectivity, warehouse capacity, and disaster severity. Clearly labeled as <em>prototype simulation predictions</em>.
        </div>
      </div>
    </div>
  );
}
