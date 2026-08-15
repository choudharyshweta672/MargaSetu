import React from 'react';
import { 
  ShieldAlert, 
  CloudRain, 
  Sprout, 
  Store, 
  Truck, 
  Warehouse, 
  DollarSign, 
  AlertOctagon, 
  Activity, 
  Sparkles,
  ArrowRight,
  Play
} from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import KpiCard from '../components/common/KpiCard';
import IndiaInteractiveMap from '../components/map/IndiaInteractiveMap';
import ImpactCascade from '../components/common/ImpactCascade';
import SimulationBanner from '../components/simulation/SimulationBanner';
import RiskBadge from '../components/common/RiskBadge';
import { commodityIntelligence } from '../data/commoditiesData';
import { aiRecommendations } from '../data/aiRecommendationsData';

export default function CommandCenterPage() {
  const { 
    nationalKpis, 
    startSimulation, 
    setIsReportModalOpen, 
    activeDisaster 
  } = useSimulation();

  return (
    <div className="space-y-6">
      {/* Simulation Banner if Active */}
      <SimulationBanner />

      {/* Main Page Title & Top Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" />
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-wide uppercase font-mono">
              National Agricultural Resilience Command Center
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              NDMA / MoAFW Grid
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time disaster impact analysis, food supply forecasting and recovery intelligence across 28 States & UTs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => startSimulation('assam', 'severe')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs shadow-md transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>Launch Live Scenario</span>
          </button>
        </div>
      </div>

      {/* Top 8 Command Center KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        <KpiCard
          title="Active Disasters"
          value={nationalKpis.activeDisasters.value}
          trend={nationalKpis.activeDisasters.trend}
          trendType={nationalKpis.activeDisasters.trendType}
          icon={CloudRain}
          description="IMD & ISRO zones"
          accent="red"
        />
        <KpiCard
          title="Agri Area at Risk"
          value={nationalKpis.agriculturalAreaAtRisk.value}
          unit="Lakh Ha"
          trend={nationalKpis.agriculturalAreaAtRisk.trend}
          trendType={nationalKpis.agriculturalAreaAtRisk.trendType}
          icon={Sprout}
          description="Inundated acreage"
          accent="red"
        />
        <KpiCard
          title="Est. Crop Loss"
          value={nationalKpis.estimatedCropLoss.value}
          unit="Cr"
          trend={nationalKpis.estimatedCropLoss.trend}
          trendType={nationalKpis.estimatedCropLoss.trendType}
          icon={DollarSign}
          description="Farm-gate valuation"
          accent="red"
        />
        <KpiCard
          title="Food Supply at Risk"
          value={nationalKpis.foodSupplyAtRisk.value}
          unit="Lakh MT"
          trend={nationalKpis.foodSupplyAtRisk.trend}
          trendType={nationalKpis.foodSupplyAtRisk.trendType}
          icon={AlertOctagon}
          description="45-day downstream"
          accent="amber"
        />
        <KpiCard
          title="Districts at Risk"
          value={nationalKpis.districtsAtRisk.value}
          unit="Districts"
          trend={nationalKpis.districtsAtRisk.trend}
          trendType={nationalKpis.districtsAtRisk.trendType}
          icon={ShieldAlert}
          description="Emergency monitoring"
          accent="amber"
        />
        <KpiCard
          title="Supply Routes Blocked"
          value={nationalKpis.criticalSupplyRoutes.value}
          unit="Corridors"
          trend={nationalKpis.criticalSupplyRoutes.trend}
          trendType={nationalKpis.criticalSupplyRoutes.trendType}
          icon={Truck}
          description="NH & SH cut off"
          accent="red"
        />
        <KpiCard
          title="Warehouses Affected"
          value={nationalKpis.warehousesAffected.value}
          unit="Hubs"
          trend={nationalKpis.warehousesAffected.trend}
          trendType={nationalKpis.warehousesAffected.trendType}
          icon={Warehouse}
          description="FCI & CWC godowns"
          accent="amber"
        />
        <KpiCard
          title="Recovery Aid Needed"
          value={nationalKpis.recoveryResourcesRequired.value}
          unit="Cr"
          trend={nationalKpis.recoveryResourcesRequired.trend}
          trendType={nationalKpis.recoveryResourcesRequired.trendType}
          icon={Activity}
          description="Seed + Grain + Subsidy"
          accent="cyan"
        />
      </div>

      {/* Geospatial India Map */}
      <IndiaInteractiveMap />

      {/* Interactive Impact Cascade Component */}
      <ImpactCascade />

      {/* Bottom Section: Commodity Risk Bar + High-Priority AI Directives */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 Cols: National Commodity Health Matrix */}
        <div className="lg:col-span-7 p-5 rounded-xl bg-slate-900/90 border border-slate-800">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                National Commodity Buffer Stock & Price Pressure Monitor
              </h3>
              <p className="text-xs text-slate-400">
                Tracking 7 essential food commodities across disaster impact zones
              </p>
            </div>
            <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/30">
              FCI Central Pool
            </span>
          </div>

          <div className="space-y-3">
            {commodityIntelligence.slice(0, 5).map((cmd) => (
              <div
                key={cmd.id}
                className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-[130px]">
                  <div className="font-bold text-white">{cmd.name}</div>
                  <div className="text-[10px] text-slate-400">{cmd.category}</div>
                </div>

                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Supply Gap</div>
                  <div className="font-mono font-bold text-red-400">-{cmd.supplyGap}</div>
                </div>

                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Buffer Remaining</div>
                  <div className="font-mono font-bold text-cyan-300">{cmd.bufferDaysRemaining} Days</div>
                </div>

                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Price Pressure</div>
                  <div className="font-mono font-bold text-amber-400">{cmd.pricePressure}</div>
                </div>

                <RiskBadge level={cmd.riskStatus} size="sm" />
              </div>
            ))}
          </div>
        </div>

        {/* Right 5 Cols: AI Decision Support Actions Preview */}
        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  AI Decision Directives
                </h3>
              </div>
              <RiskBadge level="6 ACTIONS READY" size="sm" />
            </div>

            <div className="space-y-2.5">
              {aiRecommendations.slice(0, 3).map((rec) => (
                <div
                  key={rec.id}
                  className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-white truncate max-w-[200px]">
                      {rec.title}
                    </span>
                    <span className="text-[10px] font-mono text-red-400 font-bold">
                      {rec.priority}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                    {rec.actionText}
                  </p>
                  <div className="mt-2 pt-1.5 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-cyan-400 font-medium">
                    <span>{rec.expectedImpact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800">
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors text-center block"
            >
              Generate Official Situation Briefing (SITREP)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
