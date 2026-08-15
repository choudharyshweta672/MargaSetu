import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { nationalKpis as initialNationalKpis } from '../data/nationalStats';
import { stateDisasterProfiles } from '../data/indiaDisasterData';
import { assamScenarioData } from '../data/assamScenarioData';
import { commodityIntelligence as initialCommodities } from '../data/commoditiesData';
import { mandiList as initialMandis, mandiOverview as initialMandiOverview } from '../data/mandiData';
import { warehouseList as initialWarehouses, warehouseOverview as initialWarehouseOverview } from '../data/warehouseData';
import { alternativeRoutes as initialRoutes, logisticsOverview as initialLogisticsOverview } from '../data/logisticsData';
import { emergencyResourceRequirements as initialRequirements } from '../data/resourceAllocationData';
import { userPersonas } from '../data/personaData';

const SimulationContext = createContext();

export function SimulationProvider({ children }) {
  const [currentRole, setCurrentRole] = useState(userPersonas[0]);
  const [activeDisaster, setActiveDisaster] = useState(stateDisasterProfiles[0]); // Assam by default
  const [scenarioSeverity, setScenarioSeverity] = useState('severe'); // moderate, severe, catastrophic
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);
  const [isSimulationModalOpen, setIsSimulationModalOpen] = useState(false);
  const [isSimulationCompleted, setIsSimulationCompleted] = useState(true); // pre-loaded with Assam simulation
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Dynamic state data that reacts to simulation
  const [nationalKpis, setNationalKpis] = useState(initialNationalKpis);
  const [commodities, setCommodities] = useState(initialCommodities);
  const [mandis, setMandis] = useState(initialMandis);
  const [warehouses, setWarehouses] = useState(initialWarehouses);
  const [logisticsRoutes, setLogisticsRoutes] = useState(initialRoutes);
  const [resourceRequirements, setResourceRequirements] = useState(initialRequirements);
  const [allocationPlanGenerated, setAllocationPlanGenerated] = useState(false);

  // Active notifications
  const [toasts, setToasts] = useState([
    {
      id: 'toast-1',
      title: '🚨 Brahmaputra Basin Red Alert',
      message: 'Water levels +1.8m above danger threshold. 18 districts impacted.',
      type: 'critical',
      time: 'Just now'
    },
    {
      id: 'toast-2',
      title: '🚛 NH-27 Logistics Blockade',
      message: 'Siliguri-Malda green corridor diversion active.',
      type: 'warning',
      time: '10m ago'
    }
  ]);

  const addToast = (title, message, type = 'info') => {
    const id = 'toast-' + Date.now();
    setToasts(prev => [{ id, title, message, type, time: 'Just now' }, ...prev.slice(0, 4)]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleRoleChange = (roleId) => {
    const found = userPersonas.find(p => p.id === roleId);
    if (found) {
      setCurrentRole(found);
      addToast('Role Switched', `Active dashboard mode: ${found.roleTitle}`, 'info');
    }
  };

  // Run Step-by-Step Disaster Simulation
  const startSimulation = (stateId = 'assam', severity = 'severe') => {
    const selectedState = stateDisasterProfiles.find(s => s.id === stateId) || stateDisasterProfiles[0];
    setActiveDisaster(selectedState);
    setScenarioSeverity(severity);
    setIsSimulating(true);
    setSimulationStep(1);
    setIsSimulationCompleted(false);
    setIsSimulationModalOpen(true);

    const stepDurations = [1200, 1400, 1300, 1300, 1400, 1500];
    let currentStep = 1;

    const interval = setInterval(() => {
      currentStep++;
      if (currentStep <= 6) {
        setSimulationStep(currentStep);
      } else {
        clearInterval(interval);
        setIsSimulating(false);
        setIsSimulationCompleted(true);
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {
          // ignore if canvas-confetti is not loaded
        }
        addToast(
          'Simulation Completed',
          `Impact Cascade calculated for ${selectedState.name} (${severity.toUpperCase()}). All telemetry updated.`,
          'safe'
        );
      }
    }, 1300);
  };

  // Generate 1-click resource allocation plan
  const generateDynamicPlan = () => {
    setAllocationPlanGenerated(true);
    addToast(
      'Allocation Plan Executed',
      '8,700 MT Rice + 1,240 MT Seeds + ₹420 Cr emergency aid scheduled for immediate dispatch.',
      'safe'
    );
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch (e) {}
  };

  const resetSimulation = () => {
    setNationalKpis(initialNationalKpis);
    setCommodities(initialCommodities);
    setMandis(initialMandis);
    setWarehouses(initialWarehouses);
    setLogisticsRoutes(initialRoutes);
    setResourceRequirements(initialRequirements);
    setAllocationPlanGenerated(false);
    setIsSimulationCompleted(false);
    setSimulationStep(0);
    addToast('Simulation Reset', 'Telemetry returned to baseline state.', 'info');
  };

  return (
    <SimulationContext.Provider
      value={{
        currentRole,
        setCurrentRole: handleRoleChange,
        activeDisaster,
        setActiveDisaster,
        scenarioSeverity,
        setScenarioSeverity,
        isSimulating,
        simulationStep,
        isSimulationModalOpen,
        setIsSimulationModalOpen,
        isSimulationCompleted,
        startSimulation,
        resetSimulation,
        isReportModalOpen,
        setIsReportModalOpen,
        isCopilotOpen,
        setIsCopilotOpen,
        searchQuery,
        setSearchQuery,
        nationalKpis,
        commodities,
        mandis,
        warehouses,
        logisticsRoutes,
        resourceRequirements,
        allocationPlanGenerated,
        generateDynamicPlan,
        toasts,
        addToast,
        removeToast
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
}
