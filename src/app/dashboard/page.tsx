"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { ArrowUpRight, Activity, TrendingUp, Zap, Clock, ShieldCheck, AlertCircle, Cpu, FileLock2 } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="animate-enter">
          
        <h1 className="text-[32px] md:text-[40px] font-display font-medium text-[var(--color-brand)] mb-10 tracking-tight">
          System Overview
        </h1>

        {/* Telemetry / Core Stats */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Liquidity Locked", value: "3,240.50", unit: "USDC", change: "+12.5%", trend: "up", icon: TrendingUp, color: "var(--color-accent-primary)" },
            { label: "Active Enclosures", value: "12", unit: "Running", change: "+2 this week", trend: "up", icon: Activity, color: "var(--color-accent-purple)" },
            { label: "Attestations", value: "842", unit: "Txs", change: "100% Verified", trend: "neutral", icon: ShieldCheck, color: "#10B981" },
            { label: "Total Yield", value: "84.20", unit: "USDC", change: "+4.1%", trend: "up", icon: Zap, color: "#F59E0B" },
          ].map((stat, i) => (
            <div key={i} className={`bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] p-8 flex flex-col justify-between min-h-[180px] shadow-[0_8px_32px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_48px_rgba(0,0,0,0.06)] hover:border-[var(--color-border-strong)] transition-all`} style={{ animationDelay: `${(i + 1) * 50}ms` }}>
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-[13px] font-semibold text-[var(--color-brand-light)]">
                  {stat.label}
                </h2>
                <div className={`w-10 h-10 rounded-full flex flex-col items-center justify-center bg-[var(--color-surface-bg)] border border-[var(--color-border)]`} style={{ color: stat.color }}>
                  <stat.icon size={20} strokeWidth={2.5} />
                </div>
              </div>
              
              <div className="flex items-end justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-medium text-[42px] tracking-tight leading-none tabular-data text-[var(--color-brand)]">
                    {stat.value}
                  </span>
                  <span className="font-medium text-[16px] text-[var(--color-brand-light)]">{stat.unit}</span>
                </div>
              </div>
              
              <div className="text-[13px] font-semibold mt-4 flex items-center gap-1.5" style={{ color: stat.trend === 'up' ? "#10B981" : "var(--color-brand-light)" }}>
                {stat.trend === 'up' && <ArrowUpRight size={16} strokeWidth={3} />}
                {stat.change}
              </div>
            </div>
          ))}
        </section>

        {/* Main Execution Flow Canvas */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
          
          <div className="space-y-6">
             <div className="flex items-center justify-between mb-4">
                <h3 className="text-[20px] font-display font-medium tracking-tight text-[var(--color-brand)]">Recent Computations</h3>
             </div>
             
             <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] p-2 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
               {[
                 { hash: "0x8F2...9C", target: "AlphaTrader.v2", val: "+0.14 USDC", time: "2 min ago", ok: true },
                 { hash: "0xA1B...2E", target: "DeFi.Liquidator", val: "TIMEOUT", time: "1 hour ago", ok: false },
                 { hash: "0x9C4...FF", target: "DataScraper.Pro", val: "Verified", time: "3 hours ago", ok: true },
               ].map((log, i) => (
                 <div key={i} className="flex items-center justify-between p-6 hover:bg-[var(--color-surface-hover)] rounded-[20px] transition-colors cursor-pointer">
                    <div className="flex items-center gap-5">
                       <div className="w-12 h-12 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-bg)] flex items-center justify-center flex-shrink-0">
                          {log.ok ? <ArrowUpRight size={20} className="text-[#10B981]" /> : <AlertCircle size={20} className="text-red-500" />}
                       </div>
                       <div>
                         <div className="text-[15px] font-semibold text-[var(--color-brand)] mb-1 tracking-tight">{log.target}</div>
                         <div className="text-[13px] font-mono text-[var(--color-brand-light)]">{log.hash}</div>
                       </div>
                    </div>
                    <div className="text-right">
                       <div className={`text-[15px] font-medium tracking-tight mb-1 ${log.ok ? 'text-[var(--color-brand)]' : 'text-red-500'}`}>{log.val}</div>
                       <div className="text-[12px] font-medium text-[var(--color-brand-light)]">{log.time}</div>
                    </div>
                 </div>
               ))}
               <div className="p-4 flex justify-center border-t border-[var(--color-border)] mt-2">
                 <Link href="/analytics" className="text-[14px] font-semibold text-[var(--color-brand)] hover:opacity-70 transition-opacity flex flex-col items-center">
                   View Full Mesh Telemetry
                 </Link>
               </div>
             </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-[20px] font-display font-medium tracking-tight text-[var(--color-brand)]">Mesh Operations</h3>
            </div>
            
            <div className="bg-[var(--color-surface-bg)] border border-[var(--color-border-strong)] rounded-[24px] p-8 md:p-12 shadow-sm relative overflow-hidden h-[340px] flex flex-col items-center justify-center text-center">
               <FileLock2 size={48} strokeWidth={1} className="mb-6 animate-pulse text-[var(--color-brand-light)]" />
               <h4 className="font-display font-medium text-[22px] mb-2 tracking-tight text-[var(--color-brand)]">Network Protected</h4>
               <p className="text-[15px] font-medium leading-relaxed max-w-sm text-[var(--color-brand-light)]">
                 0G Validators are persistently confirming execution graphs inside trusted enclaves.
               </p>
            </div>
          </div>
          
        </div>
      </div>
    </DashboardLayout>
  );
}
