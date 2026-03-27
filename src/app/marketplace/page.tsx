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

        <h1 className="text-[28px] md:text-[36px] lg:text-[40px] font-display font-medium text-[var(--color-brand)] mb-6 tracking-tight">
          Discover Logic Templates
        </h1>

        {/* Filtering */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Scrollable category pills */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`h-[40px] px-5 rounded-full text-[13px] font-semibold transition-all duration-300 whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? "bg-[var(--color-accent-primary)] text-white"
                    : "bg-transparent text-[var(--color-brand)] border border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--color-brand-light)] pointer-events-none" />
              <input
                type="text"
                placeholder="Search by contract or name..."
                className="w-full h-[48px] pl-[48px] rounded-full border border-[var(--color-border-strong)] bg-transparent focus:border-[var(--color-accent-primary)] focus:outline-none transition-colors text-[var(--color-brand)] text-[14px]"
              />
            </div>
            <button className="w-[48px] h-[48px] shrink-0 rounded-full border border-[var(--color-border-strong)] bg-transparent text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors flex items-center justify-center">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* Spotlight Banner */}
        <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] p-6 lg:p-10 mb-10 relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#3358FF]/5 to-[#8B5CF6]/5 pointer-events-none rounded-[24px]"></div>
          <div className="flex flex-col md:flex-row md:items-center gap-6 relative z-10">
            <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-[20px] bg-gradient-to-br from-[#3358FF] to-[#8B5CF6] shadow-[0_8px_24px_rgba(51,88,255,0.3)] flex items-center justify-center">
              <Bot size={32} strokeWidth={1.5} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <div className="flex items-center gap-1.5 h-[24px] px-3 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#10B981] bg-[rgba(16,185,129,0.1)]"><Star fill="currentColor" size={10}/> Spotlighted</div>
                <div className="flex items-center gap-1.5 h-[24px] px-3 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#3358FF] bg-[rgba(51,88,255,0.1)]"><Zap size={10} strokeWidth={3}/> TEE Verified</div>
              </div>
              <h2 className="text-[22px] lg:text-[30px] font-display font-medium text-[var(--color-brand)] mb-2 tracking-tight">AlphaTrader Core</h2>
              <p className="text-[14px] text-[var(--color-brand-light)] leading-relaxed">ERC-7857 base logic for scalable DeFi execution on the 0G network.</p>
            </div>
            <div className="flex flex-row md:flex-col gap-3 shrink-0">
              <button className="h-[48px] px-6 rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] font-semibold text-[14px] whitespace-nowrap">Rent 0.05 USDC</button>
              <button className="h-[48px] px-6 rounded-full border border-[var(--color-border-strong)] bg-transparent text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] text-[14px] font-semibold transition-colors whitespace-nowrap">Buy iNFT</button>
            </div>
          </div>
        </div>

        {/* Agent Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 pb-20">
          {MOCK_AGENTS.filter(a => activeCategory === "All" || a.type === activeCategory).map((agent, i) => (
            <div
              key={agent.id}
              className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[20px] lg:rounded-[24px] flex flex-col group hover:border-[var(--color-border-strong)] hover:shadow-xl transition-all"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-5">
                  <div className="flex gap-4 items-center min-w-0">
                    <div className="w-12 h-12 shrink-0 rounded-full flex items-center justify-center bg-[var(--color-surface-bg)] border border-[var(--color-border)]">
                      <Activity size={22} strokeWidth={2.5} style={{ color: agent.color }} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-medium text-[17px] text-[var(--color-brand)] tracking-tight truncate">{agent.name}</h3>
                      <div className="flex items-center gap-1.5 text-[12px] font-bold font-mono text-[var(--color-brand-light)] mt-0.5">
                        <User size={12} /> {agent.creator}
                        {agent.verified && <Shield size={12} className="text-[var(--color-accent-primary)]" />}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  <span className="badge badge-neutral">{agent.badge}</span>
                  <span className="badge border border-[#F59E0B]/20 text-[#F59E0B] bg-[#F59E0B]/5 gap-1"><Star size={10} strokeWidth={2.5} fill="currentColor" /> {agent.rating}</span>
                  <span className="badge badge-neutral">{agent.executes} runs</span>
                </div>

                <div className="flex items-end justify-between bg-[var(--color-surface-bg)] p-4 rounded-[16px] border border-[var(--color-border)]">
                  <div>
                    <div className="text-[11px] font-semibold text-[var(--color-brand-light)] mb-1">Floor Price</div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-[18px] font-bold text-[var(--color-brand)] tabular-data">{agent.price}</span>
                      <span className="text-[12px] text-[var(--color-brand-light)]">{agent.currency}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-semibold text-[var(--color-brand-light)] mb-1">30D Returns</div>
                    <div className="font-bold text-[16px] tabular-data" style={{ color: agent.apy === "N/A" ? "var(--color-brand-light)" : "#10B981" }}>{agent.apy}</div>
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-[var(--color-border)] flex gap-3">
                <button className="h-[44px] rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] flex-1 text-[13px] font-semibold hover:opacity-90 transition-opacity">Rent Logic</button>
                <button className="w-[44px] h-[44px] rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] hover:bg-[var(--color-surface-hover)] flex items-center justify-center text-[var(--color-brand)] transition-colors shrink-0"><Shield size={18} /></button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
}
