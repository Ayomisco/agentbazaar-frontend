"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Scale, AlertOctagon, ShieldCheck } from "lucide-react";

export default function GovernancePage() {
  return (
    <DashboardLayout>
      <div className="animate-enter">
          
        <h1 className="text-[28px] md:text-[36px] lg:text-[40px] font-display font-medium text-[var(--color-brand)] mb-8 md:mb-10 tracking-tight">
          Governance & DAO
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-12">
           <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] p-8 md:p-12 animate-enter relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_48px_rgba(0,0,0,0.06)] transition-all flex flex-col justify-between">
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-[#8B5CF6] rounded-full blur-[80px] opacity-10 pointer-events-none"></div>
              <div>
                <div className="flex items-center gap-4 mb-8 md:mb-10 relative z-10">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shadow-lg shrink-0"><Scale size={20} md:size={24} strokeWidth={2.5}/></div>
                  <h3 className="text-[16px] md:text-[18px] font-display font-medium tracking-tight text-[var(--color-brand)] truncate">Voting Power</h3>
                </div>
                <div className="tabular-data font-display font-medium text-[36px] md:text-[48px] tracking-tight leading-none mb-3 text-[var(--color-brand)] relative z-10">0.00 <span className="text-[16px] md:text-[18px] text-[var(--color-brand-light)] font-medium">ve0G</span></div>
                <p className="text-[14px] md:text-[15px] font-medium text-[var(--color-brand-light)] mb-10 relative z-10 leading-relaxed max-w-xs">Stake 0G to earn voting escrow rights across the network.</p>
              </div>
              <button className="h-[52px] px-10 rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] font-semibold text-[15px] shadow-lg hover:scale-[1.02] transition-transform relative z-10 w-full sm:w-auto self-start">Stake Tokens</button>
           </div>

           <div className="lg:col-span-2 bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] p-6 lg:p-12 animate-enter stagger-1 shadow-[0_4px_32px_rgba(0,0,0,0.02)] flex flex-col items-center justify-center text-center">
              <div className="flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-10">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center shadow-sm shrink-0"><AlertOctagon size={20} md:size={24} strokeWidth={2.5}/></div>
                <h3 className="text-[16px] md:text-[18px] font-display font-medium tracking-tight text-[var(--color-brand)]">Active Dispute Resolution</h3>
              </div>
              
              <div className="w-full flex flex-col items-center justify-center py-10 md:py-16 rounded-[24px] bg-[var(--color-surface-bg)] border border-[var(--color-border-strong)] transition-all group hover:bg-[var(--color-surface-hover)] p-4">
                 <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] flex items-center justify-center shadow-lg mb-6 transition-transform group-hover:scale-110">
                    <ShieldCheck size={28} md:size={32} strokeWidth={2} className="text-[#10B981]" />
                 </div>
                 <div className="text-[16px] md:text-[18px] font-semibold mb-2 text-[var(--color-brand)] tracking-tight">Everything looks clear</div>
                 <div className="text-[13px] md:text-[14px] font-medium max-w-sm text-[var(--color-brand-light)] leading-relaxed opacity-80">
                   All active multi-party computation nodes are operating normally. The execution mesh is cryptographically healthy.
                 </div>
              </div>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
