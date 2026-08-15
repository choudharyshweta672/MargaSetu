import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  ShieldCheck, 
  FileText, 
  Calendar, 
  MapPin, 
  AlertTriangle,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';
import { assamScenarioData } from '../../data/assamScenarioData';
import RiskBadge from '../common/RiskBadge';

export default function SituationReportModal() {
  const { isReportModalOpen, setIsReportModalOpen, activeDisaster, scenarioSeverity } = useSimulation();

  if (!isReportModalOpen) return null;

  const data = assamScenarioData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-6 lg:p-8 text-slate-100 print:bg-white print:text-black print:p-0 print:border-none">
        {/* Top Actions Bar (Hidden on print) */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800 print:hidden">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <FileText className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-white">
                Official Situation Report (SITREP)
              </h3>
              <p className="text-xs text-slate-400">
                Document Ref: GOI/NDMA/MARGASETU-2026/08/SITREP-04
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={() => setIsReportModalOpen(false)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Report Header */}
        <div className="text-center pb-6 border-b border-slate-800 print:border-black">
          <div className="flex items-center justify-center gap-2 mb-1">
            <ShieldCheck className="w-6 h-6 text-cyan-400 print:text-black" />
            <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase print:text-black">
              Government of India • Ministry of Agriculture & Farmers Welfare
            </span>
          </div>
          <h1 className="text-xl lg:text-2xl font-extrabold text-white uppercase tracking-wider print:text-black mt-1">
            MargaSetu National Agricultural Disaster & Supply Chain Situation Report
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 print:text-gray-600 mt-2 font-mono">
            <span>Incident: Brahmaputra Basin Severe Flooding</span>
            <span>•</span>
            <span>Alert Level: RED / CRITICAL</span>
            <span>•</span>
            <span>Generated: 15 Aug 2026, 14:40 IST</span>
          </div>
        </div>

        {/* Executive Summary Grid */}
        <div className="my-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 print:text-black mb-3">
            1. Executive Telemetry Overview
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 print:border-gray-300">
              <span className="text-[10px] text-slate-400 block uppercase font-medium">Inundated Agri Land</span>
              <span className="text-base font-extrabold text-white font-mono print:text-black">4.8 Lakh Ha</span>
              <span className="text-[10px] text-red-400 block mt-0.5">18 Districts Impacted</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 print:border-gray-300">
              <span className="text-[10px] text-slate-400 block uppercase font-medium">Farm-Gate Crop Loss</span>
              <span className="text-base font-extrabold text-red-400 font-mono print:text-black">₹2,140 Cr</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">2.8 Lakh Farmers</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 print:border-gray-300">
              <span className="text-[10px] text-slate-400 block uppercase font-medium">Mandi Arrival Drop</span>
              <span className="text-base font-extrabold text-amber-400 font-mono print:text-black">-32% Supply</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">34 APMC Yards Flooded</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 print:border-gray-300">
              <span className="text-[10px] text-slate-400 block uppercase font-medium">Required Emergency Aid</span>
              <span className="text-base font-extrabold text-cyan-400 font-mono print:text-black">₹420 Cr</span>
              <span className="text-[10px] text-emerald-400 block mt-0.5">8,700 MT Rice Deficit</span>
            </div>
          </div>
        </div>

        {/* District Damage Breakdown Table */}
        <div className="my-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 print:text-black mb-3">
            2. District-Wise Agricultural & Food Deficit Matrix
          </h4>
          <div className="overflow-x-auto rounded-lg border border-slate-800 print:border-gray-300">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 print:bg-gray-100 print:text-black">
                <tr>
                  <th className="p-2.5 font-semibold">District</th>
                  <th className="p-2.5 font-semibold">Flooded Area</th>
                  <th className="p-2.5 font-semibold">Est. Crop Loss</th>
                  <th className="p-2.5 font-semibold">Weekly Rice Deficit</th>
                  <th className="p-2.5 font-semibold">Risk Classification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 print:divide-gray-200">
                {data.districtBreakdown.slice(0, 6).map((dist, i) => (
                  <tr key={i} className="hover:bg-slate-950/40">
                    <td className="p-2.5 font-bold text-white print:text-black">{dist.name}</td>
                    <td className="p-2.5 font-mono">{dist.floodedAreaHa.toLocaleString()} Ha</td>
                    <td className="p-2.5 font-mono text-red-400 print:text-black">₹{dist.cropLossCr} Cr</td>
                    <td className="p-2.5 font-mono text-cyan-300 print:text-black">{dist.riceDeficitMT} MT</td>
                    <td className="p-2.5">
                      <RiskBadge level={dist.risk} size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Strategic Decision Recommendations */}
        <div className="my-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 print:text-black mb-3">
            3. AI Prescriptive Decision Directives
          </h4>
          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 print:border-gray-300">
              <div className="font-bold text-white print:text-black flex items-center justify-between">
                <span>Directive 01: Inter-State Grain Rebalancing (Punjab/Siliguri $\to$ Assam)</span>
                <span className="text-[10px] text-red-400 font-mono">PRIORITY: CRITICAL</span>
              </div>
              <p className="text-slate-300 print:text-gray-700 mt-1">
                Release 8,700 MT rice via 3 dedicated Kisan Rail freight rakes to mitigate 12-district buffer shortfall within 48 hours.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 print:border-gray-300">
              <div className="font-bold text-white print:text-black flex items-center justify-between">
                <span>Directive 02: Activate Siliguri-Malda Green Freight Bypass</span>
                <span className="text-[10px] text-red-400 font-mono">PRIORITY: CRITICAL</span>
              </div>
              <p className="text-slate-300 print:text-gray-700 mt-1">
                NH-27 submerged. Divert essential food convoys via NH-31D/12 with FASTag waivers, saving 4.4 days in transit time.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 print:border-gray-300">
              <div className="font-bold text-white print:text-black flex items-center justify-between">
                <span>Directive 03: Pre-Position 1,240 MT Swarna Sub-1 Certified Seeds</span>
                <span className="text-[10px] text-amber-400 font-mono">PRIORITY: HIGH</span>
              </div>
              <p className="text-slate-300 print:text-gray-700 mt-1">
                Deliver submergence-tolerant seed packages to 18 block KVKs before water recedes to shorten recovery window by 18 days.
              </p>
            </div>
          </div>
        </div>

        {/* Verification & Signoff */}
        <div className="mt-8 pt-4 border-t border-slate-800 print:border-black flex flex-wrap items-center justify-between text-xs text-slate-400 print:text-black">
          <div>
            <span className="block font-bold">MargaSetu Automated Intelligence Engine</span>
            <span className="text-[10px] text-slate-500">Cross-verified by ISRO RISAT-1A + IMD Doppler Telemetry</span>
          </div>
          <div className="text-right">
            <span className="block font-bold">National Operations Center Director</span>
            <span className="text-[10px] text-slate-500 font-mono">Electronic Signature: #MS-NDMA-AUTH-9402</span>
          </div>
        </div>
      </div>
    </div>
  );
}
