import React, { useState } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  HelpCircle, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle,
  RotateCcw,
  Zap
} from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function MargaSetuCopilot() {
  const { isCopilotOpen, setIsCopilotOpen, startSimulation, generateDynamicPlan } = useSimulation();

  const suggestedQuestions = [
    'What is the downstream impact of Assam floods?',
    'Which districts are at highest food shortage risk?',
    'Where should food stocks and seeds be redirected?',
    'Which logistics routes are currently blocked?',
    'What resources are required for recovery?',
    'Which surplus states can supply the deficit?',
    'What will happen over the next 30 days?'
  ];

  const [messages, setMessages] = useState([
    {
      id: 'msg-1',
      sender: 'bot',
      text: "Namaste. I am **MargaSetu Copilot**, your National Agri-Disaster Intelligence Decision Assistant. I analyze telemetry across ISRO SAR satellite imagery, IMD precipitation models, Agmarknet mandi arrivals, and NHAI logistics corridors to predict downstream supply disruptions and recommend actions.",
      time: 'Just now'
    },
    {
      id: 'msg-2',
      sender: 'bot',
      text: "Current Focus: **Assam Flood Surge (18 Districts Impacted)**. How can I assist you with situational awareness, corridor rerouting, or surplus rebalancing today?",
      time: 'Just now'
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!isCopilotOpen) {
    return (
      <button
        onClick={() => setIsCopilotOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold shadow-2xl shadow-cyan-500/40 hover:shadow-[0_0_25px_-2px_rgba(0,229,255,0.6)] transition-all transform hover:-translate-y-0.5 group"
      >
        <Bot className="w-5 h-5 fill-slate-950 animate-bounce" />
        <span className="text-xs tracking-wide">MargaSetu Copilot</span>
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-950"></span>
        </span>
      </button>
    );
  }

  const handleSend = (queryText) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    const userMsg = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: textToSend,
      time: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = '';
      const q = textToSend.toLowerCase();

      if (q.includes('impact') || q.includes('assam')) {
        botResponse = `### Assam Brahmaputra Flood Impact Summary:
* **Submerged Agriculture**: 4.8 Lakh Hectares across 18 districts.
* **Direct Crop Loss**: Estimated **₹2,140 Crores** (predominantly Sali paddy, vegetables, jute).
* **Mandi Disruption**: **32% drop** in APMC mandi arrivals (down from 42,000 MT/day to 28,500 MT/day).
* **Downstream Shortage**: 12 districts face rice buffer depletion within 18 days.
* **Price Impact**: Retail rice inflation projected between **+8% to +14%** in Guwahati and Tezpur markets.`;
      } else if (q.includes('districts') || q.includes('shortage')) {
        botResponse = `### High Shortage Risk Districts (Assam & Feeder):
1. **Nagaon (Critical)**: 68,000 Ha flooded, 2,400 MT/week rice deficit, buffer down to 9 days.
2. **Barpeta (Critical)**: 54,000 Ha flooded, 1,900 MT/week deficit, 5 mandis inundated.
3. **Morigaon (Critical)**: 48,000 Ha flooded, 1,650 MT/week deficit, vegetable supply down 73%.
4. **Darrang (Critical)**: 42,000 Ha flooded, 1,450 MT/week deficit.
5. **Dhubri & Cachar (High Risk)**: Border logistics bottlenecks incurring +28% transport delay.`;
      } else if (q.includes('redirect') || q.includes('stock') || q.includes('seeds')) {
        botResponse = `### AI Decision Support: Stock & Seed Rebalancing
* **Emergency Rice Dispatch**: Move **8,700 MT Rice** from FCI Ludhiana (5,200 MT via freight rake) and Siliguri buffer (3,500 MT via truck shuttle).
* **Recovery Seed Pre-positioning**: Dispatch **1,240 MT flood-tolerant Swarna Sub-1 paddy seeds** from NSC Karnal before sowing window closes.
* **Expected Result**: Reduces shortage probability by **21%** and saves 18 days in post-flood re-cultivation.`;
      } else if (q.includes('routes') || q.includes('logistics') || q.includes('blocked')) {
        botResponse = `### Logistics & Freight Corridor Intelligence:
* **Primary Blockade**: **NH-27 submerged** between Nagaon & Lumding (Kapili bridge scouring). 14 corridors blocked.
* **AI Recommended Bypass**: **Siliguri-Malda Corridor (NH-31D & NH-12)**.
* **Tradeoff Analysis**:
  * Distance: **+142 km**
  * Transit Time: **Saved 4.4 Days** (from 7.4d down to 3.0d)
  * Freight Cost: +₹18,400 per 25-ton truck (Offset by FASTag green waiver).`;
      } else if (q.includes('surplus') || q.includes('states')) {
        botResponse = `### Available National Surplus Buffers:
* **Punjab (FCI Ludhiana/Sangrur)**: 42.0 Lakh MT Wheat/Rice surplus; 18 rail freight rakes on standby.
* **Haryana (Karnal Hub)**: 28.5 Lakh MT reserve + certified seed stock.
* **Madhya Pradesh**: 19.2 Lakh MT pulses & soybean cattle fodder.
* **Recommendation**: Trigger 3 dedicated Kisan Rail express rakes from Ludhiana to Guwahati freight siding.`;
      } else if (q.includes('30') || q.includes('forecast') || q.includes('trajectory')) {
        botResponse = `### 30-Day Predictive Trajectory:
* **0–7 Days**: Critical emergency phase. Mandi arrivals bottom out at -32%. Food buffer drops to 14 days.
* **7–30 Days**: Silt clearance & Swarna Sub-1 re-sowing. Mandi arrivals recover to -18%. Open market OMSS-D stabilizes price pressure to +4%.
* **30–90 Days**: Boro crop vegetative stage. PMFBY ₹1,240 Cr claims disbursed. Supply stabilizes to 94% normal.`;
      } else {
        botResponse = `MargaSetu AI analyzed your query: "${textToSend}".
Based on current satellite indices (NDVI: -38% in Nagaon) and road sensor feeds, the primary priority is executing the **8,700 MT Rice Rebalancing** from Punjab and deploying **alternative route clearances via Siliguri**. Would you like me to trigger the automated allocation plan?`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: 'bot-' + Date.now(),
          sender: 'bot',
          text: botResponse,
          time: 'Just now'
        }
      ]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[450px] h-[600px] max-h-[85vh] rounded-2xl bg-slate-900 border border-cyan-500/50 shadow-[0_0_40px_-5px_rgba(0,229,255,0.3)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
      {/* Copilot Header */}
      <div className="p-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-extrabold text-white tracking-wide">
                MargaSetu Copilot
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                AI DSS
              </span>
            </div>
            <div className="text-[10px] text-slate-400">
              National Agri-Disaster Decision Support Assistant
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsCopilotOpen(false)}
          className="p-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-slate-950/60 text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] p-3 rounded-xl leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-cyan-600 text-white rounded-br-none shadow-md'
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none shadow-sm'
              }`}
            >
              <div className="whitespace-pre-line prose prose-invert prose-xs">
                {msg.text}
              </div>
            </div>
            <span className="text-[9px] text-slate-500 font-mono mt-1 px-1">
              {msg.sender === 'user' ? 'You' : 'MargaSetu AI'} • {msg.time}
            </span>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-900 border border-slate-800 max-w-[120px]">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse delay-150" />
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse delay-300" />
            <span className="text-[10px] text-cyan-400 font-mono">Analyzing...</span>
          </div>
        )}
      </div>

      {/* Suggested Quick Questions */}
      <div className="p-2 bg-slate-950 border-t border-slate-800/80 overflow-x-auto">
        <div className="text-[10px] font-mono text-slate-500 uppercase px-1 mb-1">
          Quick Prompts
        </div>
        <div className="flex gap-1.5 pb-1">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="px-2.5 py-1 rounded-full bg-slate-900 hover:bg-cyan-950 hover:text-cyan-300 border border-slate-800 hover:border-cyan-500/40 text-[10px] text-slate-300 whitespace-nowrap transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input Bar */}
      <div className="p-3 bg-slate-900 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask about crop damage, price risk, or rerouting..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim()}
            className="p-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-colors disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
