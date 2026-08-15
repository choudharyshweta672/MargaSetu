import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, 
  Play, 
  ArrowRight, 
  Sparkles, 
  Radio, 
  Layers, 
  TrendingUp, 
  Truck, 
  Store, 
  Sprout, 
  Database,
  CheckCircle2,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { nationalKpis } from '../data/nationalStats';

export default function LandingPage() {
  const navigate = useNavigate();
  const { startSimulation } = useSimulation();

  const handleRunDemo = () => {
    startSimulation('assam', 'severe');
    navigate('/command-center');
  };

  return (
    <div className="min-h-screen bg-[#070d19] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Government Platform Bar */}
      <div className="bg-slate-950 border-b border-slate-800/80 px-4 py-2 text-[11px] text-slate-400">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-200 tracking-wider">GOVERNMENT OF INDIA</span>
            <span>•</span>
            <span className="hidden sm:inline">Ministry of Agriculture & Farmers Welfare | National Disaster Management Authority</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] text-cyan-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>NATIONAL RESILIENCE GRID ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 px-4 lg:px-8 border-b border-slate-800/60 hero-radial-glow">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Top Innovation Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-semibold mb-6 shadow-[0_0_20px_-3px_rgba(0,229,255,0.3)] animate-pulse-slow">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>National Agricultural Disaster Intelligence & Food Supply Chain Platform</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight uppercase font-mono">
            Marga<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">Setu</span>
            <span className="block text-2xl sm:text-3xl lg:text-4xl font-sans font-extrabold text-slate-300 mt-2">
              (मार्गसेतु) — Predict. Protect. Bridge. Recover.
            </span>
          </h1>

          {/* Subheading / Value Proposition */}
          <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
            When disasters hit farms, the damage creates a chain reaction across food production, mandi arrivals, warehouses, logistics corridors, prices, and consumer food security.
          </p>

          <div className="mt-4 p-3 rounded-xl bg-slate-900/80 border border-slate-800 max-w-2xl mx-auto text-xs sm:text-sm text-cyan-300 font-medium">
            💡 <strong>Beyond "X hectares damaged"</strong>: MargaSetu tells authorities <em>what happens next</em>, <em>where shortages will strike</em>, and <em>what actions to take right now</em>.
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate('/command-center')}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-sm tracking-wide shadow-xl shadow-cyan-500/30 hover:shadow-[0_0_30px_-5px_rgba(0,229,255,0.6)] transition-all transform hover:-translate-y-0.5"
            >
              <span>Enter National Command Center</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={handleRunDemo}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-black text-sm tracking-wide shadow-xl shadow-red-900/50 hover:shadow-[0_0_30px_-5px_rgba(239,68,68,0.5)] transition-all transform hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Run Assam Flood Simulation</span>
            </button>

            <a
              href="/margasetu.zip"
              download="margasetu.zip"
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-950/90 border border-emerald-500/50 hover:border-emerald-400 text-emerald-300 hover:text-emerald-200 font-bold text-sm tracking-wide shadow-xl shadow-emerald-950/50 hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)] transition-all transform hover:-translate-y-0.5"
            >
              <span>Download ZIP Package (130 KB)</span>
            </a>
          </div>
        </div>
      </section>

      {/* 30-Second Judge Presentation Storyline Banner */}
      <section className="bg-slate-900/80 border-b border-slate-800 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                The 30-Second Innovation Storyline
              </span>
            </div>
            <span className="text-xs text-slate-400 font-mono">Assam Live Scenario</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center text-xs">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block font-mono">STEP 01</span>
              <div className="font-bold text-red-400 mt-1">Flood Surge</div>
              <div className="text-[11px] text-slate-300 mt-0.5">4.8L Ha Area</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block font-mono">STEP 02</span>
              <div className="font-bold text-red-400 mt-1">Crop Damage</div>
              <div className="text-[11px] text-slate-300 mt-0.5">₹2,140 Cr Loss</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block font-mono">STEP 03</span>
              <div className="font-bold text-amber-400 mt-1">Mandi Drop</div>
              <div className="text-[11px] text-slate-300 mt-0.5">-32% Arrivals</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block font-mono">STEP 04</span>
              <div className="font-bold text-amber-400 mt-1">Logistics Cut</div>
              <div className="text-[11px] text-slate-300 mt-0.5">NH-27 Flooded</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block font-mono">STEP 05</span>
              <div className="font-bold text-red-400 mt-1">Shortage Risk</div>
              <div className="text-[11px] text-slate-300 mt-0.5">12 Districts</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block font-mono">STEP 06</span>
              <div className="font-bold text-amber-400 mt-1">Price Spike</div>
              <div className="text-[11px] text-slate-300 mt-0.5">+8% to +14%</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-cyan-500/40 bg-cyan-950/30">
              <span className="text-[10px] text-cyan-400 block font-mono">STEP 07</span>
              <div className="font-bold text-cyan-300 mt-1">Rebalancing</div>
              <div className="text-[11px] text-slate-200 mt-0.5">8,700 MT Rice</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-emerald-500/40 bg-emerald-950/30">
              <span className="text-[10px] text-emerald-400 block font-mono">STEP 08</span>
              <div className="font-bold text-emerald-300 mt-1">Recovery</div>
              <div className="text-[11px] text-slate-200 mt-0.5">74 Days Plan</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Tier Innovation Architecture Section */}
      <section className="py-16 px-4 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">
            Platform Architecture
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            From Disaster Detection to Decision Intelligence
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl mx-auto">
            A 4-tier pipeline connecting geospatial radar imagery to automated inter-state food freight allocation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Tier 1: Input Layer */}
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10">
                  TIER 01
                </span>
                <Database className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-sm font-bold text-white mb-2">Multi-Source Input Layer</h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li>• ISRO RISAT-1A SAR Radar</li>
                <li>• IMD Doppler Weather Feeds</li>
                <li>• Agmarknet APMC Mandis</li>
                <li>• FCI Silo & CWC Inventories</li>
                <li>• NHAI FASTag Freight Telemetry</li>
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
              Raw Geospatial & Economic Feeds
            </div>
          </div>

          {/* Tier 2: AI Analysis Layer */}
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10">
                  TIER 02
                </span>
                <Sparkles className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-sm font-bold text-white mb-2">AI Analysis Layer</h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li>• Flood Inundation & Silt Index</li>
                <li>• Crop Loss Estimation Model</li>
                <li>• Mandi Supply Decay Predictor</li>
                <li>• Transport Bottleneck Engine</li>
                <li>• 7/30/90-Day Economic Forecast</li>
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
              Machine Learning Predictive Models
            </div>
          </div>

          {/* Tier 3: Decision Layer */}
          <div className="p-5 rounded-xl bg-slate-900 border border-cyan-500/40 bg-cyan-950/20 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10">
                  TIER 03
                </span>
                <ShieldAlert className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-sm font-bold text-white mb-2">Decision Support Layer</h3>
              <ul className="space-y-1.5 text-xs text-slate-200 font-medium">
                <li>• Food Shortage Risk Scoring</li>
                <li>• Multi-State Surplus Rebalancing</li>
                <li>• Alternative Corridor Rerouting</li>
                <li>• PMFBY Fast-Track Verification</li>
                <li>• 3-Phase Recovery Allocation</li>
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-cyan-400 font-mono">
              Actionable Directives & Allocations
            </div>
          </div>

          {/* Tier 4: Real-World Outcome */}
          <div className="p-5 rounded-xl bg-slate-900 border border-emerald-500/40 bg-emerald-950/20 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10">
                  TIER 04
                </span>
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="text-sm font-bold text-white mb-2">Resilience Outcomes</h3>
              <ul className="space-y-1.5 text-xs text-slate-200">
                <li>• <strong>-21%</strong> Shortage Risk</li>
                <li>• <strong>Saved 4.4 Days</strong> Freight Delay</li>
                <li>• <strong>₹310 Cr</strong> Instant Liquidity</li>
                <li>• <strong>-18 Days</strong> Sowing Turnaround</li>
                <li>• Protected 18.4L Citizens</li>
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-emerald-400 font-mono">
              Measured Humanitarian & Economic Impact
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-8 px-4 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300 font-mono">MargaSetu (मार्गसेतु)</span>
            <span>•</span>
            <span>National Agri-Disaster Intelligence Platform</span>
          </div>
          <div className="text-[11px] text-slate-500">
            Smart India Hackathon Prototype • Prototype Demo Engine
          </div>
        </div>
      </footer>
    </div>
  );
}
