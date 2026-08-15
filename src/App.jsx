import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/common/Header';
import Sidebar from './components/common/Sidebar';
import SimulationModal from './components/simulation/SimulationModal';
import SituationReportModal from './components/reports/SituationReportModal';
import MargaSetuCopilot from './components/copilot/MargaSetuCopilot';

import LandingPage from './pages/LandingPage';
import CommandCenterPage from './pages/CommandCenterPage';
import DisasterIntelligencePage from './pages/DisasterIntelligencePage';
import AgriDamagePage from './pages/AgriDamagePage';
import SupplyChainPage from './pages/SupplyChainPage';
import ShortageForecastPage from './pages/ShortageForecastPage';
import MandiNetworkPage from './pages/MandiNetworkPage';
import WarehousePage from './pages/WarehousePage';
import LogisticsPage from './pages/LogisticsPage';
import ResourceAllocationPage from './pages/ResourceAllocationPage';
import AIRecommendationsPage from './pages/AIRecommendationsPage';
import RecoveryPage from './pages/RecoveryPage';
import InsurancePage from './pages/InsurancePage';
import FarmerViewPage from './pages/FarmerViewPage';
import DataSourcesPage from './pages/DataSourcesPage';

export default function App() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  if (isLandingPage) {
    return (
      <div className="min-h-screen bg-[#070d19] text-slate-100">
        <LandingPage />
        <SimulationModal />
        <SituationReportModal />
        <MargaSetuCopilot />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070d19] text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Operations Header */}
      <Header />

      {/* Main Workspace with Fixed Sidebar */}
      <div className="flex-1 flex w-full">
        <Sidebar />

        {/* Dynamic Page Content View */}
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto max-w-[1600px] mx-auto w-full">
          <Routes>
            <Route path="/command-center" element={<CommandCenterPage />} />
            <Route path="/disasters" element={<DisasterIntelligencePage />} />
            <Route path="/agri-damage" element={<AgriDamagePage />} />
            <Route path="/supply-chain" element={<SupplyChainPage />} />
            <Route path="/shortage-forecast" element={<ShortageForecastPage />} />
            <Route path="/mandis" element={<MandiNetworkPage />} />
            <Route path="/warehouses" element={<WarehousePage />} />
            <Route path="/logistics" element={<LogisticsPage />} />
            <Route path="/resource-allocation" element={<ResourceAllocationPage />} />
            <Route path="/ai-recommendations" element={<AIRecommendationsPage />} />
            <Route path="/recovery" element={<RecoveryPage />} />
            <Route path="/insurance" element={<InsurancePage />} />
            <Route path="/farmer-view" element={<FarmerViewPage />} />
            <Route path="/data-sources" element={<DataSourcesPage />} />
            <Route path="*" element={<CommandCenterPage />} />
          </Routes>
        </main>
      </div>

      {/* Floating Modals and AI Decision Copilot */}
      <SimulationModal />
      <SituationReportModal />
      <MargaSetuCopilot />
    </div>
  );
}
