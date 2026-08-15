# MargaSetu (मार्गसेतु) 🌾🛡️
### National Agricultural Disaster Intelligence & Food Supply Chain Resilience Platform
> **Predict. Protect. Bridge. Recover.**

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4.17-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📌 Problem Statement & Solution

A disaster such as a flood, drought, cyclone, or extreme weather anomaly does not only damage crops in agricultural fields. It triggers a cascading domino effect across the entire food supply chain:

$$\text{Disaster} \longrightarrow \text{Crop Damage} \longrightarrow \text{Production Loss} \longrightarrow \text{Mandi Supply Drop} \longrightarrow \text{Logistics Disruption} \longrightarrow \text{Food Shortage Risk} \longrightarrow \text{Price Surge} \longrightarrow \text{Resource Rebalancing} \longrightarrow \text{Recovery Planning}$$

**MargaSetu** does not stop at showing *"X hectares damaged"*. It answers:
- **What happens next?** (Mandi arrival drops, warehouse inundation, road blockades)
- **Where will shortages strike?** (District-level buffer burn rates and price pressure)
- **What should authorities do now?** (Automated multi-state grain dispatch, FASTag green corridor bypasses, and fast-tracked PMFBY satellite claims)

---

## 🚀 Key Modules

1. **National Operations Command Center**: 8 Top Telemetry KPIs, Geospatial India Multi-Hazard Map, Commodity Health Bar, and Active Alert Feeds.
2. **Interactive 8-Stage Impact Cascade**: Visual flow from Brahmaputra flood surge to 74-day recovery plan.
3. **Live Disaster Simulation Engine**: 6-step animated disaster impact propagation engine with configurable parameters and real-time reactive sync across all dashboards.
4. **Supply Chain Control Tower & Corridor Rerouting**: Real-time road and bridge status comparing NH-27 [Blocked] vs Siliguri-Malda bypass (+142 km, saved 4.4 days transit delay).
5. **AI Resource Allocation & Surplus Rebalancing**: 1-Click dynamic dispatch of 8,700 MT Rice and 1,240 MT Seeds from Punjab/Haryana surplus buffers.
6. **AI Decision Support**: 6 Actionable directive cards with quantified outcomes and execution triggers.
7. **8 User Personas**: Switch between National Ops, State Agriculture Dept, DM Nagaon, Farmer (Biren Saikia), APMC Mandi Secretary, Warehouse Officer, Logistics Transporter, and Insurance Surveyor.
8. **PMFBY Crop Insurance**: Satellite-verified loss assessment (61% auto-verified) releasing ₹310 Cr interim liquidity.
9. **Farmer Citizen Portal**: Vernacular damage claim tracker, free Swarna Sub-1 seed voucher & nearest relief center.
10. **MargaSetu Copilot**: Floating conversational AI assistant with instant situational reasoning.
11. **Official Situation Report (SITREP)**: Printable and exportable government briefing report.

---

## 🛠️ Quick Start & Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (or `pnpm` / `yarn`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/margasetu.git

# 2. Navigate to project directory
cd margasetu

# 3. Install dependencies
npm install

# 4. Start local development server
npm run dev
```

Open your browser and visit: **`http://localhost:5173/`**

### Building for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
margasetu/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── README.md
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── context/
│   │   └── SimulationContext.jsx      # Global reactive state for simulation & personas
│   ├── data/
│   │   ├── nationalStats.js          # Master KPI and disaster statistics
│   │   ├── indiaDisasterData.js      # State profiles and district risk data
│   │   ├── assamScenarioData.js      # Assam flood hero simulation data
│   │   ├── commoditiesData.js        # Crop yields, buffer stocks, price pressure
│   │   ├── mandiData.js              # APMC mandi arrivals and price indices
│   │   ├── warehouseData.js          # FCI & CWC storage hubs and flood risks
│   │   ├── logisticsData.js          # Corridors, bridges and bypass routing
│   │   ├── resourceAllocationData.js # Emergency requirements & surplus matrix
│   │   ├── aiRecommendationsData.js  # Prescriptive AI decision cards
│   │   ├── recoveryData.js           # 3-phase recovery timeline milestones
│   │   ├── insuranceData.js          # PMFBY satellite claims and verification
│   │   └── personaData.js            # 8 distinct user roles
│   ├── components/
│   │   ├── common/                   # Header, Sidebar, RoleSelector, KpiCard, ImpactCascade, RiskBadge
│   │   ├── map/                      # IndiaInteractiveMap, LogisticsMap
│   │   ├── simulation/               # SimulationModal, SimulationBanner
│   │   ├── copilot/                  # MargaSetuCopilot
│   │   └── reports/                  # SituationReportModal
│   └── pages/                        # 15 Modular dashboard pages
```

---

## 🏛️ Tech Stack

- **Framework**: React 18 / React 19 + Vite
- **Styling**: Tailwind CSS + Custom ISRO / Government Command Center Theme
- **Data Visualization**: Recharts (multi-axis trend graphs, buffer curves, arrival drop-offs)
- **Maps**: Interactive Vector Geospatial Hotspot Map + Leaflet
- **Icons**: Lucide React
- **Routing**: React Router DOM v6
- **Celebration Effects**: Canvas Confetti

---

## 📜 License

This project is licensed under the MIT License.
