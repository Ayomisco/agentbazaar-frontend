"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { ArrowDownLeft, ArrowUpRight, RefreshCw, Wallet } from "lucide-react";

export default function EarningsPage() {
  return (
    <DashboardLayout>
      <div className="animate-enter">
        <h1 className="text-[28px] md:text-[36px] lg:text-[40px] font-display font-medium text-[var(--color-brand)] mb-8 md:mb-10 tracking-tight">
          Escrow & Earnings
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-12">
           <div className="lg:col-span-2 bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] p-6 md:p-12 relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.03)]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#8B5CF6] rounded-full blur-[120px] opacity-10 pointer-events-none"></div>
              
              <div className="flex items-center gap-3 mb-6 relative z-10">
                 <div className="w-10 h-10 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center text-[#8B5CF6]">
                    <Wallet size={20} strokeWidth={2.5} />
                 </div>
                 <h3 className="text-[14px] font-semibold text-[var(--color-brand-light)]">Total Aggregated Escrow</h3>
              </div>

              <div className="flex items-baseline gap-2 md:gap-3 mb-6 relative z-10">
                <span className="font-display font-medium text-[40px] md:text-[56px] tracking-tight leading-none tabular-data text-[var(--color-brand)]">4,284.50</span>
                <span className="font-medium text-[16px] md:text-[20px] text-[var(--color-brand-light)]">USDC</span>
              </div>
              <p className="text-[15px] md:text-[16px] font-medium max-w-sm mb-10 relative z-10 text-[var(--color-brand-light)] leading-relaxed">Funds locked securely across 3 TokenBound Accounts (ERC-6551) on the 0G mesh.</p>
              
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 relative z-10">
                <button className="h-[52px] px-10 rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] font-semibold text-[15px] shadow-lg hover:scale-[1.02] transition-transform w-full sm:w-auto">
                  Withdraw Funds
                </button>
                <button className="h-[52px] px-8 rounded-full border border-[var(--color-border-strong)] bg-transparent text-[var(--color-brand)] font-semibold text-[15px] hover:bg-[var(--color-surface-hover)] transition-colors w-full sm:w-auto">
                  Top Up Balance
                </button>
              </div>
           </div>

           <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] p-8 md:p-10 flex flex-col justify-center shadow-[0_8px_32px_rgba(0,0,0,0.03)] relative overflow-hidden">
              <div className="absolute inset-0 bg-radial-gradient from-[#10B981]/5 to-transparent"></div>
              <div className="w-12 h-12 rounded-full bg-[var(--color-surface-bg)] border border-[var(--color-border-strong)] flex items-center justify-center mb-6 md:mb-8 shadow-sm text-[var(--color-brand-light)] relative z-10">
                 <RefreshCw size={22} strokeWidth={2} />
              </div>
              <h3 className="text-[13px] font-semibold text-[var(--color-brand-light)] mb-3 relative z-10">Monthly Accrued</h3>
              <div className="tabular-data font-display font-medium text-[36px] md:text-[42px] tracking-tight leading-none mb-3 text-[#10B981] relative z-10">
                 +340.20
              </div>
              <p className="text-[13px] md:text-[14px] font-medium text-[var(--color-brand-light)] opacity-80 relative z-10 tracking-tight">~ 2.1% MoM Growth</p>
           </div>
        </div>

        <h3 className="text-[18px] md:text-[22px] font-display font-medium tracking-tight mb-6 md:mb-8 text-[var(--color-brand)]">Recent Micro-Transactions</h3>
        
        <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] overflow-hidden shadow-[0_4px_32px_rgba(0,0,0,0.02)]">
           <div className="divide-y divide-[var(--color-border)]">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex justify-between items-center p-5 md:p-8 transition-colors hover:bg-[var(--color-surface-hover)]">
                  <div className="flex items-center gap-4 md:gap-6 min-w-0">
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border shrink-0`} 
                         style={{ 
                           backgroundColor: i % 2 === 0 ? "rgba(245, 158, 11, 0.05)" : "rgba(16, 185, 129, 0.05)",
                           borderColor: i % 2 === 0 ? "rgba(245, 158, 11, 0.1)" : "rgba(16, 185, 129, 0.1)",
                           color: i % 2 === 0 ? "#F59E0B" : "#10B981",
                         }}>
                      {i % 2 === 0 ? <ArrowDownLeft size={18} md:size={20} strokeWidth={2.5} /> : <ArrowUpRight size={18} md:size={20} strokeWidth={2.5} />}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-[14px] md:text-[16px] mb-1 text-[var(--color-brand)] tracking-tight truncate">{i % 2 === 0 ? "x402 Execution Fee" : "Agent Revenue (AlphaTrader)"}</div>
                      <div className="text-[12px] md:text-[13px] font-medium text-[var(--color-brand-light)] opacity-70">{new Date().toLocaleDateString()}</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <div className={`tabular-data font-semibold text-[16px] md:text-[18px] mb-1 tracking-tight`} style={{ color: i % 2 === 0 ? "var(--color-brand)" : "#10B981" }}>
                      {i % 2 === 0 ? "-" : "+"} {10.5 * i} USDC
                    </div>
                    <div className="text-[12px] md:text-[13px] font-medium text-[var(--color-brand-light)]">Confirmed</div>
                  </div>
                </div>
              ))}
           </div>
           <div className="p-5 md:p-6 border-t border-[var(--color-border)] bg-[var(--color-surface-bg)] flex justify-center">
              <button className="h-[44px] px-8 rounded-full border border-[var(--color-border-strong)] bg-transparent text-[13px] md:text-[14px] font-semibold text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors">
                View Full On-Chain History
              </button>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
