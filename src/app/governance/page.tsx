"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Scale, AlertOctagon, FileLock2, ShieldCheck } from "lucide-react";

export default function GovernancePage() {
  return (
    <DashboardLayout>
      <div className="animate-enter">
          
        <h1 className="text-[32px] md:text-[40px] font-display font-medium text-[var(--color-brand)] mb-10 tracking-tight">
          Governance & DAO
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
           <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] p-10 md:p-12 animate-enter relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_48px_rgba(0,0,0,0.06)] transition-all">
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-[#8B5CF6] rounded-full blur-[80px] opacity-10 pointer-events-none"></div>
              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="w-12 h-12 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shadow-lg"><Scale size={24} strokeWidth={2.5}/></div>
                <h3 className="text-[18px] font-display font-medium tracking-tight text-[var(--color-brand)]">Voting Power</h3>
              </div>
              <div className="tabular-data font-display font-medium text-[48px] tracking-tight leading-none mb-3 text-[var(--color-brand)] relative z-10">0.00 <span className="text-[18px] text-[var(--color-brand-light)] font-medium">ve0G</span></div>
              <p className="text-[15px] font-medium text-[var(--color-brand-light)] mb-10 relative z-10">Stake 0G to earn voting escrow rights across the network.</p>
              <button className="h-[52px] px-10 rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] font-semibold text-[15px] shadow-lg hover:scale-[1.02] transition-transform relative z-10">Stake Tokens</button>
           </div>

           <div className="md:col-span-2 bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] p-8 md:p-12 animate-enter stagger-1 shadow-[0_4px_32px_rgba(0,0,0,0.02)] flex flex-col items-center justify-center text-center">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center shadow-sm"><AlertOctagon size={24} strokeWidth={2.5}/></div>
                <h3 className="text-[18px] font-display font-medium tracking-tight text-[var(--color-brand)]">Active Dispute Resolution</h3>
              </div>
              
              <div className="w-full flex flex-col items-center justify-center py-12 rounded-[24px] bg-[var(--color-surface-bg)] border border-[var(--color-border-strong)] transition-all group hover:bg-[var(--color-surface-hover)]">
                 <div className="w-20 h-20 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] flex items-center justify-center shadow-lg mb-6 transition-transform group-hover:scale-110">
                    <ShieldCheck size={32} strokeWidth={2} className="text-[#10B981]" />
                 </div>
                 <div className="text-[18px] font-semibold mb-2 text-[var(--color-brand)] tracking-tight">Everything looks clear</div>
                 <div className="text-[14px] font-medium max-w-sm text-[var(--color-brand-light)] leading-relaxed opacity-80">
                   All active multi-party computation nodes are operating normally. The execution mesh is cryptographically healthy.
                 </div>
              </div>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
