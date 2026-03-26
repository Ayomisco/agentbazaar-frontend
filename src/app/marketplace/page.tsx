"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Search, Filter, Star, Zap, Shield, User, Activity, Bot } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const CATEGORIES = ["All", "Trading", "Research", "DeFi", "Data", "Social", "Utility"];

const MOCK_AGENTS = [
  { id: 1, name: "AlphaTrader Pro", creator: "0xquant", type: "Trading", rating: 4.9, executes: "12k+", price: "0.05", currency: "USDC/run", apy: "24.5%", color: "var(--color-accent-primary)", verified: true, badge: "ERC-7857" },
  { id: 2, name: "DeepResearch Bot", creator: "ai_labs", type: "Research", rating: 4.7, executes: "5k+", price: "0.01", currency: "USDC/run", apy: "N/A", color: "var(--color-accent-purple)", verified: true, badge: "ERC-6551" },
  { id: 3, name: "Aave Liquidator v3", creator: "defi_ninja", type: "DeFi", rating: 4.8, executes: "45k+", price: "10%", currency: "cut", apy: "32.1%", color: "#10B981", verified: true, badge: "Hybrid" },
  { id: 4, name: "Social Sentiment", creator: "data_guru", type: "Data", rating: 4.5, executes: "8k+", price: "0.005", currency: "USDC/run", apy: "N/A", color: "#F59E0B", verified: false, badge: "API" },
  { id: 5, name: "Arbitrage Scanner", creator: "0xquant", type: "Trading", rating: 4.6, executes: "22k+", price: "0.10", currency: "USDC/run", apy: "18.2%", color: "var(--color-accent-primary)", verified: true, badge: "ERC-7857" },
  { id: 6, name: "Wallet Tracker", creator: "anon_dev", type: "Utility", rating: 4.2, executes: "3k+", price: "0.00", currency: "Free", apy: "N/A", color: "var(--color-brand-light)", verified: false, badge: "Open" },
];

export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  
  return (
    <DashboardLayout>
      <div className="animate-enter">

        <h1 className="text-[32px] md:text-[40px] font-display font-medium text-[var(--color-brand)] mb-8 tracking-tight">
          Discover Logic Templates
        </h1>
        
        {/* Filtering Header Area */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
           
           {/* Filter Radio Group */}
           <div className="flex flex-wrap items-center gap-4">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`h-[44px] px-6 rounded-full text-[14px] font-semibold transition-all duration-300 ${
                    activeCategory === cat 
                      ? "bg-[var(--color-accent-primary)] text-white border-transparent" 
                      : "bg-transparent text-[var(--color-brand)] border border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
           </div>
           
           {/* Search & Actions */}
           <div className="flex items-center gap-4 w-full md:w-auto">
             <div className="relative flex-1 lg:w-96">
               <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--color-brand-light)] pointer-events-none" />
               <input 
                 type="text" 
                 placeholder="Search by contract or name..." 
                 className="w-full h-[52px] pl-[54px] rounded-full border border-[var(--color-border-strong)] bg-transparent focus:border-[var(--color-accent-primary)] focus:outline-none transition-colors text-[var(--color-brand)] text-[15px]" 
               />
             </div>
             <button className="h-[52px] px-6 rounded-full border border-[var(--color-border-strong)] bg-transparent text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors flex items-center justify-center">
               <Filter size={20} />
             </button>
           </div>
        </div>

        {/* Hero Banner Component (Spotlight) */}
        <div className="surface-card p-1.5 relative overflow-hidden mb-12 border-[#3358FF]/20 shadow-[0_12px_48px_rgba(51,88,255,0.08)] rounded-[24px]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#3358FF]/5 to-[#8B5CF6]/5 pointer-events-none"></div>
          <div className="rounded-[20px] p-8 lg:p-12 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10 bg-[var(--color-surface-card)]">
             
             <div className="flex flex-col md:flex-row md:items-center gap-10 flex-1">
               <div className="w-28 h-28 flex-shrink-0 rounded-[28px] bg-gradient-to-br from-[#3358FF] to-[#8B5CF6] shadow-[0_16px_48px_rgba(51,88,255,0.3)] flex flex-col items-center justify-center relative transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                  <Bot size={48} strokeWidth={1.5} className="text-white opacity-95" />
                  <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-border)] flex items-center justify-center shadow-lg">
                    <Shield size={20} strokeWidth={3} className="text-[var(--color-accent-primary)]" />
                  </div>
               </div>
               
               <div className="flex-1 text-center md:text-left">
                 <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-5">
                   <div className="flex items-center gap-2 h-[28px] px-3 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#10B981] bg-[rgba(16,185,129,0.1)]"><Star fill="currentColor" size={12}/> Spotlighted Base Agent</div>
                   <div className="flex items-center gap-2 h-[28px] px-3 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#3358FF] bg-[rgba(51,88,255,0.1)]"><Zap size={12} strokeWidth={3}/> TEE Verified</div>
                 </div>
                 <h2 className="text-[32px] lg:text-[40px] font-display font-medium text-[var(--color-brand)] mb-4 tracking-tight leading-none">
                   AlphaTrader Core (ERC-7857)
                 </h2>
                 <p className="text-[16px] text-[var(--color-brand-light)] max-w-2xl leading-relaxed font-body">
                   The highly praised base logic for scalable DeFi execution. Plugs natively into standard 0G nodes yielding historically consistent APY metrics.
                 </p>
               </div>
             </div>

             <div className="flex flex-col sm:flex-row md:flex-col gap-4 w-full md:w-auto flex-shrink-0">
                <button className="h-[56px] px-10 rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] shadow-[0_8px_24px_rgba(255,255,255,0.1)] text-[15px] font-semibold w-full">
                  Rent for 0.05 USDC
                </button>
                <button className="h-[56px] px-10 rounded-full border border-[var(--color-border-strong)] bg-transparent text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] text-[15px] w-full font-semibold transition-colors">
                  Purchase iNFT Logic
                </button>
             </div>
             
          </div>
        </div>

        {/* Grid Composition */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-24">
           {MOCK_AGENTS.filter(a => activeCategory === "All" || a.type === activeCategory).map((agent, i) => (
             <div 
               key={agent.id} 
               className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] flex flex-col animate-enter group hover:border-[var(--color-border-strong)] hover:shadow-2xl transition-all"
               style={{ animationDelay: `${(i + 2) * 50}ms`, boxShadow: "0 8px 32px rgba(0,0,0,0.03)" }}
             >
                <div className="p-8 pb-6 flex-1 cursor-pointer">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex gap-5 items-center">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center shadow-inner transition-transform group-hover:scale-105" style={{ backgroundColor: "var(--color-surface-bg)", border: "1px solid var(--color-border)" }}>
                         <Activity size={28} strokeWidth={2.5} style={{ color: agent.color }} />
                      </div>
                      <div>
                        <h3 className="font-display font-medium text-[22px] text-[var(--color-brand)] tracking-tight leading-snug mb-1">{agent.name}</h3>
                        <div className="flex items-center gap-2 text-[13px] font-bold font-mono text-[var(--color-brand-light)] tracking-tight">
                          <User size={16} strokeWidth={2.5} /> {agent.creator} 
                          {agent.verified && <Shield size={16} strokeWidth={2.5} className="ml-1 text-[var(--color-accent-primary)]" />}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="badge badge-neutral bg-[var(--color-surface-bg)] border border-[var(--color-border)]">{agent.badge}</span>
                    <span className="badge border border-[#F59E0B]/20 text-[#F59E0B] bg-[#F59E0B]/5 gap-1"><Star size={12} strokeWidth={2.5} fill="currentColor" /> {agent.rating}</span>
                    <span className="badge badge-neutral bg-[var(--color-surface-bg)] border border-[var(--color-border)]">{agent.executes} runs</span>
                  </div>

                  {/* Sub Metadata */}
                  <div className="flex items-end justify-between bg-[var(--color-surface-bg)] p-6 rounded-[20px] border border-[var(--color-border)]">
                    <div>
                      <div className="text-[12px] font-semibold text-[var(--color-brand-light)] mb-1">Floor Price</div>
                      <div className="tabular-data flex items-baseline gap-1.5">
                         <span className="text-[20px] font-bold text-[var(--color-brand)] tracking-tight">{agent.price}</span>
                         <span className="text-[13px] font-medium text-[var(--color-brand-light)]">{agent.currency}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[12px] font-semibold text-[var(--color-brand-light)] mb-1">30D Returns</div>
                      <div className="tabular-data font-bold text-[18px]" style={{ color: agent.apy === "N/A" ? "var(--color-brand-light)" : "#10B981" }}>
                        {agent.apy}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Card Footer Actions */}
                <div className="p-6 border-t border-[var(--color-border)] flex gap-4">
                  <button className="h-[48px] rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] shadow-md flex-1 text-[14px] font-semibold hover:opacity-90 transition-opacity">Rent Logic</button>
                  <button className="w-[48px] h-[48px] rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] hover:bg-[var(--color-surface-hover)] flex items-center justify-center text-[var(--color-brand)] transition-colors"><Shield size={20} /></button>
                </div>
             </div>
           ))}
        </div>

      </div>
    </DashboardLayout>
  );
}
