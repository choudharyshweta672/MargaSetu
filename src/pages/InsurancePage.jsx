import React from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  FileCheck, 
  DollarSign, 
  Layers, 
  Users,
  Search
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  Legend 
} from 'recharts';
import { insuranceOverview, districtClaimDistribution, claimStatusBreakdown } from '../data/insuranceData';
import RiskBadge from '../components/common/RiskBadge';

export default function InsurancePage() {
  const data = insuranceOverview;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide font-mono">
              Pradhan Mantri Fasal Bima Yojana (PMFBY) Satellite Claim Intelligence
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Automated remote-sensing crop loss assessment, Synthetic Aperture Radar ground-truthing, and fast-track direct benefit transfers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge level="61% AUTO-VERIFIED" size="md" />
        </div>
      </div>

      {/* Top 4 PMFBY KPI Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block font-mono">Potential Farmer Claims</span>
          <span className="text-2xl font-mono font-extrabold text-white mt-1 block">2.8 Lakh</span>
          <span className="text-[11px] text-slate-400 mt-1 block">18 Flood Impacted Taluks</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block font-mono">Total Estimated Claim Value</span>
          <span className="text-2xl font-mono font-extrabold text-red-400 mt-1 block">₹1,240 Cr</span>
          <span className="text-[11px] text-slate-400 mt-1 block">Avg ₹44,280 per Cultivator</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block font-mono">Satellite Verified (SAR)</span>
          <span className="text-2xl font-mono font-extrabold text-emerald-400 mt-1 block">61%</span>
          <span className="text-[11px] text-emerald-400 mt-1 block">1.71 Lakh Claims Auto-Cleared</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-[10px] uppercase font-semibold text-slate-400 block font-mono">Interim Liquidity Released</span>
          <span className="text-2xl font-mono font-extrabold text-cyan-300 mt-1 block">₹310 Cr</span>
          <span className="text-[11px] text-cyan-400 mt-1 block">25% Direct Bank Deposit</span>
        </div>
      </div>

      {/* Verification Methodology Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 5 Cols: Donut Chart */}
        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Claim Verification Pipeline
              </h3>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded">
                ISRO / AIC Portal
              </span>
            </div>

            <div className="h-52 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={claimStatusBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {claimStatusBreakdown.map((entry, index) => (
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

          <div className="text-[11px] text-slate-400 p-2.5 rounded bg-slate-950/80 border border-slate-800 mt-2">
            *ISRO Synthetic Aperture Radar (SAR) penetrates monsoon cloud cover to measure standing water depth and crop root damage within 12 hours of overpass.
          </div>
        </div>

        {/* Right 7 Cols: Verification Highlights */}
        <div className="lg:col-span-7 p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono pb-2 border-b border-slate-800">
            Automated Satellite Claims Protocol
          </h3>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs">
            <div className="font-bold text-white mb-1">1. Geo-Referenced Land Parcel Mapping</div>
            <p className="text-slate-300">
              Cross-referencing PM-KISAN Aadhaar records with cadastral land map layers to identify exact submerged farm coordinates.
            </p>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs">
            <div className="font-bold text-white mb-1">2. Synthetic Aperture Radar Inundation Overlay</div>
            <p className="text-slate-300">
              Automated thresholding tags parcels submerged for &gt;72 hours as severe crop loss, bypassing traditional manual survey delays.
            </p>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs">
            <div className="font-bold text-white mb-1">3. Direct DBT Aadhaar Disbursement</div>
            <p className="text-slate-300">
              Interim relief (25% on-account payment) automatically credited to verified bank accounts within 10 days of disaster declaration.
            </p>
          </div>
        </div>
      </div>

      {/* District-by-District Claim Matrix Table */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              District PMFBY Claim Pool & Verification Status
            </h3>
            <p className="text-xs text-slate-400">
              Aggregated across 12 high-priority flood affected districts
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-400">
            2.8 Lakh Claims
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 font-mono">
              <tr>
                <th className="p-3">District</th>
                <th className="p-3">Primary Insured Crop</th>
                <th className="p-3">Enrolled Farmers</th>
                <th className="p-3">Claims Logged</th>
                <th className="p-3">Satellite Verified %</th>
                <th className="p-3">Total Claim Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {districtClaimDistribution.map((dist, i) => (
                <tr key={i} className="hover:bg-slate-950/50 transition-colors">
                  <td className="p-3 font-bold text-white">{dist.district}</td>
                  <td className="p-3 font-medium text-cyan-300">{dist.highRiskCrop}</td>
                  <td className="p-3 font-mono">{dist.enrolledFarmers.toLocaleString()}</td>
                  <td className="p-3 font-mono font-bold text-white">{dist.claimsFiled.toLocaleString()}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-emerald-400 font-bold">{dist.verifiedPercentage}%</span>
                      <div className="w-16 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full bg-emerald-400" style={{ width: `${dist.verifiedPercentage}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="p-3 font-mono font-bold text-red-400">₹{dist.claimAmountCr} Cr</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
