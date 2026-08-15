import React from 'react';
import { 
  Store, 
  TrendingDown, 
  TrendingUp, 
  MapPin, 
  AlertTriangle, 
  CheckCircle2, 
  Activity 
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { mandiOverview, mandiList, mandiArrivalTrend } from '../data/mandiData';
import RiskBadge from '../components/common/RiskBadge';

export default function MandiNetworkPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Store className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              APMC Mandi Intelligence & Arrival Telemetry
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time daily arrival volumes, price volatility indices, and yard inundation telemetry across 2,840 regulated APMC mandis.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="126 MANDIS IMPACTED" size="md" />
        </div>
      </div>

      {/* Top 4 Mandi KPI Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Total Mandis Monitored</span>
          <span className="text-2xl font-mono font-extrabold text-white mt-1 block">2,840</span>
          <span className="text-[11px] text-emerald-400 mt-1 block">2,714 Operational</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Flood-Impacted Yards</span>
          <span className="text-2xl font-mono font-extrabold text-red-400 mt-1 block">126</span>
          <span className="text-[11px] text-red-400 mt-1 block">34 Critical / Submerged</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Average Supply Reduction</span>
          <span className="text-2xl font-mono font-extrabold text-amber-400 mt-1 block">-21%</span>
          <span className="text-[11px] text-red-400 mt-1 block">Peak -32% in Brahmaputra</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Daily Arrival Volume</span>
          <span className="text-2xl font-mono font-extrabold text-cyan-300 mt-1 block">1.12 Lakh MT</span>
          <span className="text-[11px] text-slate-400 mt-1 block">Normal: 1.42 Lakh MT/day</span>
        </div>
      </div>

      {/* Pre vs Post Disaster Arrival Trend Chart */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Assam APMC Mandi Daily Arrivals: Pre vs Post Flood Trajectory (MT/Day)
            </h3>
            <p className="text-xs text-slate-400">
              Tracking arrival collapse during peak surge and progressive recovery curves
            </p>
          </div>
          <RiskBadge level="-32% DROP" size="sm" />
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mandiArrivalTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} unit=" MT" />
              <Tooltip
                contentStyle={{ backgroundColor: '#0e172a', borderColor: '#1e2d4d', fontSize: '11px', borderRadius: '8px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Line type="monotone" dataKey="nationalNormal" stroke="#64748b" strokeDasharray="4 4" name="National Mandi Normal (Benchmark)" />
              <Line type="monotone" dataKey="assamArrivals" stroke="#ef4444" strokeWidth={3} name="Assam Impacted Mandis Arrival" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Mandi Yard Status Directory Table */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              APMC Principal Market Yards Status & Price Spikes
            </h3>
            <p className="text-xs text-slate-400">
              Granular yard-level connectivity scores, feeder road status, and auction price fluctuations
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-400">
            9 Critical Trade Hubs
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 font-mono">
              <tr>
                <th className="p-3">APMC Mandi Yard</th>
                <th className="p-3">District / State</th>
                <th className="p-3">Arrival Volume (Pre → Now)</th>
                <th className="p-3">Arrival Drop</th>
                <th className="p-3">Price (Pre → Current)</th>
                <th className="p-3">Feeder Road Status</th>
                <th className="p-3">Operational Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {mandiList.map((m) => (
                <tr key={m.id} className="hover:bg-slate-950/50 transition-colors">
                  <td className="p-3">
                    <div className="font-bold text-white">{m.name}</div>
                    <div className="text-[10px] text-cyan-400">{m.primaryCommodity}</div>
                  </td>
                  <td className="p-3 font-medium text-slate-300">{m.district}, {m.state}</td>
                  <td className="p-3 font-mono">
                    <span className="text-slate-400 line-through mr-1">{m.preArrivalVolume}</span>
                    <span className="text-white font-bold">{m.currentArrivalVolume}</span>
                  </td>
                  <td className="p-3 font-mono font-bold text-red-400">{m.dropPercentage}</td>
                  <td className="p-3 font-mono">
                    <span className="text-slate-400 line-through mr-1">{m.averagePricePre}</span>
                    <span className="text-amber-400 font-bold">{m.averagePriceCurrent}</span>
                  </td>
                  <td className="p-3 text-[11px] text-slate-300 max-w-[200px] truncate" title={m.feederRoadStatus}>
                    {m.feederRoadStatus}
                  </td>
                  <td className="p-3">
                    <RiskBadge level={m.status} size="sm" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
