"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { ArrowUpRight, BarChart3, Activity, Clock } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="animate-enter">
          
        <h1 className="text-[32px] md:text-[40px] font-display font-medium text-[var(--color-brand)] mb-10 tracking-tight">
          System Analytics
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
           {[
             { label: "Execution Success Rate", value: "99.9%", data: "12,400 Txs", trend: "up" },
             { label: "Computational Uptime", value: "100%", data: "30 Days", trend: "neutral" },
             { label: "Total Yield (7D)", value: "8,240 USDC", data: "+$420 MoM", trend: "up" },
             { label: "Active Nodes", value: "3", data: "Stable Load", trend: "neutral" }
           ].map((s, i) => (
              <div key={i} className={`bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] p-8 min-h-[170px] flex flex-col justify-between shadow-[0_8px_32px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_48px_rgba(0,0,0,0.06)] hover:border-[var(--color-border-strong)] transition-all`} style={{ animationDelay: `${i*50}ms` }}>
                 <div className="text-[13px] font-semibold text-[var(--color-brand-light)]">{s.label}</div>
                 <div className="flex items-center gap-3 mt-6 mb-3">
                   {s.trend === 'up' && <ArrowUpRight size={24} strokeWidth={3} className="text-[#10B981]" />}
                   {s.trend === 'neutral' && <Activity size={24} strokeWidth={2.5} className="text-[var(--color-brand-light)]" />}
                   <div className="font-display font-medium text-[40px] tracking-tight tabular-data leading-none text-[var(--color-brand)]">{s.value}</div>
                 </div>
                 <div className="text-[14px] font-medium text-[var(--color-brand-light)] tracking-tight">
                    {s.data}
                 </div>
              </div>
           ))}
        </div>

        <div className="bg-[var(--color-surface-bg)] border border-[var(--color-border-strong)] rounded-[32px] min-h-[500px] flex flex-col items-center justify-center p-12 text-center animate-enter stagger-2 shadow-inner group relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#8B5CF6] rounded-full blur-[160px] opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity"></div>
           
           <div className="w-20 h-20 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] flex items-center justify-center shadow-lg mb-8 relative z-10 transition-transform group-hover:scale-110">
              <BarChart3 size={32} strokeWidth={2} className="text-[var(--color-brand-light)]" />
           </div>
           
           <h3 className="font-display font-medium text-[28px] mb-4 tracking-tight relative z-10 text-[var(--color-brand)]">Collecting Telemetry</h3>
           <p className="text-[16px] font-medium max-w-md relative z-10 text-[var(--color-brand-light)] leading-relaxed">
             Aggregating cryptographic execution proofs from the 0G Network nodes to visualize accurate performance metrics.
           </p>
           
           <div className="mt-10 h-[44px] px-6 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] flex items-center justify-center gap-2.5 text-[13px] font-semibold text-[var(--color-brand-light)] tracking-tight relative z-10">
             <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></div> Estimating 5s...
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
