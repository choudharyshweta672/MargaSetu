import React from 'react';
import { 
  Sprout, 
  Layers, 
  TrendingDown, 
  Users, 
  MapPin, 
  CheckCircle2, 
  AlertTriangle,
  FileSpreadsheet
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { assamScenarioData } from '../data/assamScenarioData';
import RiskBadge from '../components/common/RiskBadge';

export default function AgriDamagePage() {
  const data = assamScenarioData;

  const cropLossBreakdown = [
    { name: 'Sali / Autumn Paddy', lossCr: 1320, areaHa: 295000, color: '#ef4444' },
    { name: 'Horticulture & Veggies', lossCr: 410, areaHa: 88000, color: '#f97316' },
    { name: 'Jute & Fiber Crops', lossCr: 230, areaHa: 52000, color: '#f59e0b' },
    { name: 'Mustard / Early Oilseeds', lossCr: 180, areaHa: 45000, color: '#eab308' }
  ];

  const damageSeverityDistribution = [
    { name: 'Total Submergence (>5 Days)', value: 58, color: '#ef4444' },
    { name: 'Partial Inundation (2-5 Days)', value: 26, color: '#f97316' },
    { name: 'Waterlogging Stress (<2 Days)', value: 16, color: '#f59e0b' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Sprout className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              Agricultural Damage & Field Inundation Assessment
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Satellite Synthetic Aperture Radar (SAR) field-level crop loss metrics and standing acreage devastation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="4.8 LAKH HA SUBMERGED" size="md" />
        </div>
      </div>

      {/* Top 4 Agri Telemetry Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Submerged Farmland</span>
          <span className="text-2xl font-mono font-extrabold text-red-400 mt-1 block">4.8 Lakh Ha</span>
          <span className="text-[11px] text-slate-400 mt-1 block">18 Districts Impacted</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Estimated Crop Loss</span>
          <span className="text-2xl font-mono font-extrabold text-red-400 mt-1 block">₹2,140 Cr</span>
          <span className="text-[11px] text-slate-400 mt-1 block">Direct Farm Gate Valuation</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Affected Cultivators</span>
          <span className="text-2xl font-mono font-extrabold text-cyan-300 mt-1 block">2.8 Lakh</span>
          <span className="text-[11px] text-slate-400 mt-1 block">1,240 Villages Covered</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block">Production Deficit</span>
          <span className="text-2xl font-mono font-extrabold text-amber-400 mt-1 block">8.7 Lakh MT</span>
          <span className="text-[11px] text-slate-400 mt-1 block">32% Regional Yield Deficit</span>
        </div>
      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 Cols: Crop-Wise Loss Bar Chart */}
        <div className="lg:col-span-7 p-5 rounded-xl bg-slate-900/90 border border-slate-800">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Crop-Wise Economic Loss & Submerged Hectares
              </h3>
              <p className="text-xs text-slate-400">Economic damage valuation in ₹ Crores</p>
            </div>
            <RiskBadge level="CRITICAL" size="sm" />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cropLossBreakdown} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} interval={0} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0e172a', borderColor: '#1e2d4d', fontSize: '11px', borderRadius: '8px' }}
                />
                <Bar dataKey="lossCr" fill="#ef4444" radius={[4, 4, 0, 0]} name="Crop Loss (₹ Cr)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 5 Cols: Inundation Severity Pie Chart */}
        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Flood Submergence Duration
              </h3>
              <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950 px-2 py-0.5 rounded">
                ISRO SAR
              </span>
            </div>

            <div className="h-52 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={damageSeverityDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {damageSeverityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0e172a', borderColor: '#1e2d4d', fontSize: '11px', borderRadius: '8px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 mt-2">
            *Paddy submerged for &gt;5 consecutive days suffers irreversible hypoxia, requiring complete re-sowing with submergence-tolerant Swarna Sub-1 varieties.
          </div>
        </div>
      </div>

      {/* Comprehensive District Damage Table */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              District-by-District Agricultural Damage Matrix (12 Highest Impact Taluks)
            </h3>
            <p className="text-xs text-slate-400">
              Aggregated from ISRO Bhuvan satellite NDVI & district agriculture officer reports
            </p>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Total 18 Districts Monitored
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 font-mono">
              <tr>
                <th className="p-3">District</th>
                <th className="p-3">Flooded Farmland</th>
                <th className="p-3">Estimated Loss</th>
                <th className="p-3">Farmers Impacted</th>
                <th className="p-3">Weekly Rice Deficit</th>
                <th className="p-3">Risk Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {data.districtBreakdown.map((dist, i) => (
                <tr key={i} className="hover:bg-slate-950/50 transition-colors">
                  <td className="p-3 font-bold text-white">{dist.name}</td>
                  <td className="p-3 font-mono text-cyan-300">{dist.floodedAreaHa.toLocaleString()} Ha</td>
                  <td className="p-3 font-mono text-red-400 font-bold">₹{dist.cropLossCr} Cr</td>
                  <td className="p-3 font-mono">{dist.popAffected}</td>
                  <td className="p-3 font-mono text-amber-300">{dist.riceDeficitMT} MT/wk</td>
                  <td className="p-3">
                    <RiskBadge level={dist.risk} size="sm" />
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
