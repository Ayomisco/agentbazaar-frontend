"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { ArrowUpRight, BarChart3, Activity } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="animate-enter">
          
        <h1 className="text-[28px] md:text-[36px] lg:text-[40px] font-display font-medium text-[var(--color-brand)] mb-8 md:mb-10 tracking-tight">
          System Analytics
        </h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10 md:mb-12">
           {[
             { label: "Execution Success", value: "99.9%", data: "12,400 Txs", trend: "up" },
             { label: "Uptime", value: "100%", data: "30 Days", trend: "neutral" },
             { label: "Total Yield (7D)", value: "8,240", data: "+$420 MoM", trend: "up" },
             { label: "Active Nodes", value: "3", data: "Stable Load", trend: "neutral" }
           ].map((s, i) => (
              <div key={i} className={`bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[20px] md:rounded-[24px] p-5 md:p-8 min-h-[140px] md:min-h-[170px] flex flex-col justify-between shadow-[0_8px_32px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_48px_rgba(0,0,0,0.06)] hover:border-[var(--color-border-strong)] transition-all`} style={{ animationDelay: `${i*50}ms` }}>
                 <div className="text-[11px] md:text-[13px] font-semibold text-[var(--color-brand-light)] uppercase tracking-widest opacity-60">{s.label}</div>
                 <div className="flex items-center gap-2 md:gap-3 mt-4 mb-2">
                   {s.trend === 'up' && <ArrowUpRight size={20} md:size={24} strokeWidth={3} className="text-[#10B981] shrink-0" />}
                   {s.trend === 'neutral' && <Activity size={20} md:size={24} strokeWidth={2.5} className="text-[var(--color-brand-light)] shrink-0" />}
                   <div className="font-display font-medium text-[28px] md:text-[40px] tracking-tight tabular-data leading-none text-[var(--color-brand)] truncate">{s.value}</div>
                 </div>
                 <div className="text-[12px] md:text-[14px] font-medium text-[var(--color-brand-light)] tracking-tight">
                    {s.data}
                 </div>
              </div>
           ))}
        </div>

        <div className="bg-[var(--color-surface-bg)] border border-[var(--color-border-strong)] rounded-[24px] md:rounded-[32px] min-h-[400px] md:min-h-[500px] flex flex-col items-center justify-center p-8 md:p-12 text-center shadow-inner group relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#8B5CF6] rounded-full blur-[160px] opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity"></div>
           
           <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] flex items-center justify-center shadow-lg mb-6 md:mb-8 relative z-10 transition-transform group-hover:scale-110">
              <BarChart3 size={28} md:size={32} strokeWidth={2} className="text-[var(--color-brand-light)]" />
           </div>
           
           <h3 className="font-display font-medium text-[24px] md:text-[28px] mb-4 tracking-tight relative z-10 text-[var(--color-brand)]">Collecting Telemetry</h3>
           <p className="text-[14px] md:text-[16px] font-medium max-w-md relative z-10 text-[var(--color-brand-light)] leading-relaxed">
             Aggregating cryptographic execution proofs from the 0G Network nodes to visualize accurate performance metrics.
           </p>
           
           <div className="mt-8 md:mt-10 h-[40px] md:h-[44px] px-6 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] flex items-center justify-center gap-2.5 text-[12px] md:text-[13px] font-semibold text-[var(--color-brand-light)] tracking-tight relative z-10">
             <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></div> Estimating 5s...
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
