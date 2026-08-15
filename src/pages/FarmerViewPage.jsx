import React, { useState } from 'react';
import { 
  User, 
  Sprout, 
  ShieldCheck, 
  MapPin, 
  Store, 
  Warehouse, 
  Upload, 
  CheckCircle2, 
  AlertTriangle, 
  FileText,
  Camera,
  PhoneCall
} from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import RiskBadge from '../components/common/RiskBadge';

export default function FarmerViewPage() {
  const { addToast } = useSimulation();
  const [photoUploaded, setPhotoUploaded] = useState(false);

  const handleUploadPhoto = () => {
    setPhotoUploaded(true);
    addToast(
      'Field Evidence Submitted',
      'Geo-tagged photo & GPS coordinates successfully linked to Parcel #AS-NGN-204.',
      'safe'
    );
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Farmer Greeting Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/80 via-slate-900 to-cyan-950/80 border border-emerald-500/30">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="h-12 w-12 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold text-lg">
              BS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black text-white">
                  Biren Saikia (বীৰেন শইকীয়া)
                </h1>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  PM-KISAN ID: AS-2049182
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Kampur Block, Nagaon District, Assam • Parcel: #AS-NGN-204 (4.5 Acres)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <RiskBadge level="FLOOD INUNDATED" size="md" />
          </div>
        </div>
      </div>

      {/* 3 Main Action Cards for Farmer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Crop Damage Status */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between text-xs">
          <div>
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
              <span className="text-slate-400 font-bold uppercase tracking-wider font-mono">Your Crop Status</span>
              <Sprout className="w-4 h-4 text-red-400" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Crop Cultivated:</span>
                <span className="font-bold text-white">Sali Paddy (Autumn)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Satellite Assessed Damage:</span>
                <span className="font-mono font-bold text-red-400">78% Submerged</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Estimated Field Loss:</span>
                <span className="font-mono font-bold text-red-400">₹84,500</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Waterlogging Duration:</span>
                <span className="font-mono text-amber-400">6 Consecutive Days</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800">
            <span className="text-[10px] text-slate-400 block mb-2">
              Auto-assessed by ISRO Synthetic Aperture Radar
            </span>
            <button
              onClick={handleUploadPhoto}
              disabled={photoUploaded}
              className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg font-bold text-xs transition-colors ${
                photoUploaded
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{photoUploaded ? '✓ Geo-Photos Uploaded' : 'Upload Field Photo Evidence'}</span>
            </button>
          </div>
        </div>

        {/* Card 2: PMFBY Insurance Claim */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between text-xs">
          <div>
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
              <span className="text-slate-400 font-bold uppercase tracking-wider font-mono">PMFBY Insurance</span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Policy Reference:</span>
                <span className="font-mono text-slate-200">#PMFBY-AS-94021</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Claim Approval Status:</span>
                <span className="font-bold text-emerald-400">Satellite Auto-Approved</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Claim Entitlement:</span>
                <span className="font-mono font-bold text-white">₹65,910</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">25% Interim Disbursal:</span>
                <span className="font-mono font-bold text-cyan-300">₹21,125 (Credited)</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800">
            <span className="text-[10px] text-emerald-400 font-mono block">
              ✓ Direct Bank Transfer to SBI A/C ending ...4920
            </span>
          </div>
        </div>

        {/* Card 3: Free Seed & Input Relief */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between text-xs">
          <div>
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
              <span className="text-slate-400 font-bold uppercase tracking-wider font-mono">Government Seed Aid</span>
              <Sprout className="w-4 h-4 text-cyan-400" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Allocated Seed Voucher:</span>
                <span className="font-bold text-cyan-300">Swarna Sub-1 Paddy</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Quantity Entitled:</span>
                <span className="font-mono font-bold text-white">45 kg (Free Distribution)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Pickup Location:</span>
                <span className="text-slate-200">Kampur Block KVK Center</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Optimal Sowing Window:</span>
                <span className="font-mono text-amber-400">Next 14 Days</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800">
            <button
              onClick={() => addToast('Voucher Downloaded', 'Seed collection QR token saved to phone.', 'safe')}
              className="w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors text-center block"
            >
              Download Seed Pickup QR Token
            </button>
          </div>
        </div>
      </div>

      {/* Nearest Mandi & Relief Infrastructure for Farmer */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono pb-2 mb-4 border-b border-slate-800">
          Nearest Essential Relief Infrastructure (Kampur Sector)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
            <div className="flex items-center gap-2 mb-1.5">
              <Store className="w-4 h-4 text-cyan-400" />
              <h4 className="font-bold text-white">Nearest Operating Mandi</h4>
            </div>
            <div className="font-bold text-cyan-300">Nagaon Secondary Yard</div>
            <div className="text-slate-400 text-[11px] mt-1">Distance: 14 km (Via Haibargaon dry route)</div>
            <div className="text-emerald-400 font-mono text-[10px] mt-1">Paddy Price: ₹2,820/qtl</div>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
            <div className="flex items-center gap-2 mb-1.5">
              <Warehouse className="w-4 h-4 text-cyan-400" />
              <h4 className="font-bold text-white">Animal Fodder Relief Camp</h4>
            </div>
            <div className="font-bold text-cyan-300">Kampur High School Relief Shelter</div>
            <div className="text-slate-400 text-[11px] mt-1">Distance: 2.8 km (Dry elevated ridge)</div>
            <div className="text-emerald-400 font-mono text-[10px] mt-1">Free Cattle Feed Available</div>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
            <div className="flex items-center gap-2 mb-1.5">
              <PhoneCall className="w-4 h-4 text-cyan-400" />
              <h4 className="font-bold text-white">Kisan Toll-Free Helpline</h4>
            </div>
            <div className="font-bold text-cyan-300">1800-180-1551</div>
            <div className="text-slate-400 text-[11px] mt-1">24x7 Vernacular Emergency Desk</div>
            <div className="text-cyan-400 font-mono text-[10px] mt-1">Assamese / Bengali / Hindi</div>
          </div>
        </div>
      </div>
    </div>
  );
}
