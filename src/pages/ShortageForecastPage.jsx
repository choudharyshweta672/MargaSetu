import React, { useState } from 'react';
import { 
  AlertOctagon, 
  TrendingUp, 
  DollarSign, 
  BarChart3, 
  ShieldAlert, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { commodityIntelligence } from '../data/commoditiesData';
import RiskBadge from '../components/common/RiskBadge';

export default function ShortageForecastPage() {
  const [selectedCommodityId, setSelectedCommodityId] = useState('rice');

  const foodRiskTable = [
    { region: 'Assam', commodity: 'Rice (Paddy)', supplyLoss: '-31%', demand: 'High', shortageRisk: 'CRITICAL', priceImpact: '+12%', bufferDays: 18 },
    { region: 'Bihar', commodity: 'Rice (Paddy)', supplyLoss: '-14%', demand: 'High', shortageRisk: 'HIGH', priceImpact: '+7%', bufferDays: 24 },
    { region: 'West Bengal', commodity: 'Rice (Paddy)', supplyLoss: '-11%', demand: 'High', shortageRisk: 'MEDIUM', priceImpact: '+5%', bufferDays: 32 },
    { region: 'Odisha', commodity: 'Rice (Paddy)', supplyLoss: '-18%', demand: 'Medium', shortageRisk: 'HIGH', priceImpact: '+8%', bufferDays: 22 },
    { region: 'Assam', commodity: 'Perishable Vegetables', supplyLoss: '-48%', demand: 'High', shortageRisk: 'CRITICAL', priceImpact: '+35%', bufferDays: 6 },
    { region: 'Maharashtra', commodity: 'Tur Dal / Pulses', supplyLoss: '-24%', demand: 'High', shortageRisk: 'CRITICAL', priceImpact: '+16%', bufferDays: 16 },
    { region: 'Bihar', commodity: 'Maize / Feed', supplyLoss: '-22%', demand: 'Medium', shortageRisk: 'HIGH', priceImpact: '+11%', bufferDays: 21 },
    { region: 'Karnataka', commodity: 'Maize & Millets', supplyLoss: '-14%', demand: 'Medium', shortageRisk: 'WARNING', priceImpact: '+6%', bufferDays: 29 }
  ];

  const currentCommodity = commodityIntelligence.find(c => c.id === selectedCommodityId) || commodityIntelligence[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-red-500/20 text-red-400">
              <AlertOctagon className="w-5 h-5 text-red-500 animate-pulse" />
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              Food Supply Risk & Shortage Forecasting
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Predictive demand-supply gap modeling, buffer stock burn-rate velocity, and downstream retail price pressure.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="CRITICAL SHORTAGE RISK" size="md" />
        </div>
      </div>

      {/* Main Food Shortage Matrix Table */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-2 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Inter-State Food Shortage Risk Matrix
            </h3>
            <p className="text-xs text-slate-400">
              Cross-impact evaluation across flooded, cyclone-hit, and moisture-deficit consumer zones
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-400">
            8 Regional Watch Sectors
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 font-mono">
              <tr>
                <th className="p-3">Target Region</th>
                <th className="p-3">Commodity</th>
                <th className="p-3">Supply Deficit</th>
                <th className="p-3">Consumer Demand</th>
                <th className="p-3">Buffer Stock Days</th>
                <th className="p-3">Shortage Risk Level</th>
                <th className="p-3">Expected Price Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {foodRiskTable.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-950/50 transition-colors">
                  <td className="p-3 font-bold text-white">{row.region}</td>
                  <td className="p-3 font-semibold text-slate-200">{row.commodity}</td>
                  <td className="p-3 font-mono font-bold text-red-400">{row.supplyLoss}</td>
                  <td className="p-3 font-mono text-slate-300">{row.demand}</td>
                  <td className="p-3 font-mono text-cyan-300">{row.bufferDays} Days</td>
                  <td className="p-3">
                    <RiskBadge level={row.shortageRisk} size="sm" />
                  </td>
                  <td className="p-3 font-mono font-bold text-amber-400">{row.priceImpact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Production -> Supply -> Demand -> Rebalanced Shortage Dynamics */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-2 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Commodity Production vs Demand vs Buffer Rebalance Simulation
            </h3>
            <p className="text-xs text-slate-400">
              Inspect how multi-state grain rebalancing bridges the supply gap in Lakh MT
            </p>
          </div>

          {/* Commodity Switcher Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {commodityIntelligence.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCommodityId(c.id)}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
                  selectedCommodityId === c.id
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Chart */}
          <div className="lg:col-span-8 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentCommodity.chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} unit="L MT" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0e172a', borderColor: '#1e2d4d', fontSize: '11px', borderRadius: '8px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="production" fill="#ef4444" name="Yield / Production (Lakh MT)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="demand" fill="#3b82f6" name="Regional Demand (Lakh MT)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="buffer" fill="#10b981" name="Buffer Stock (Lakh MT)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Side Commodity Deep Dive Summary */}
          <div className="lg:col-span-4 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h4 className="font-bold text-white text-base">{currentCommodity.name}</h4>
                  <span className="text-[10px] text-slate-400 font-mono">{currentCommodity.category}</span>
                </div>
                <RiskBadge level={currentCommodity.riskStatus} size="sm" />
              </div>

              <div className="space-y-2 mt-3">
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Current Market Price:</span>
                  <span className="font-mono font-bold text-white">{currentCommodity.currentPrice}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Projected Disruption Price:</span>
                  <span className="font-mono font-bold text-red-400">{currentCommodity.projectedPrice}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Shortage Probability:</span>
                  <span className="font-mono font-bold text-red-400">{currentCommodity.shortageProbability}%</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Buffer Reserves:</span>
                  <span className="font-mono font-bold text-emerald-400">{currentCommodity.bufferStock}</span>
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded bg-cyan-950/40 border border-cyan-500/30 text-[11px] text-cyan-200 mt-4">
              <strong>AI Rebalance Directive:</strong> Moving surplus grain from FCI northern hubs closes the supply gap by 78% within 14 days.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
