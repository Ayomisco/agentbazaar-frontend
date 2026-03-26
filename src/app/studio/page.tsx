"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Plus, Cpu, Clock, Activity, Zap, Play, Shield, Globe, Terminal } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function StudioPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <DashboardLayout>
      <div className="animate-enter flex flex-col min-h-[70vh]">
        
        <div className="mb-12">
          <h1 className="text-[32px] md:text-[40px] font-display font-medium text-[var(--color-brand)] mb-8 tracking-tight">
            Logic Studio
          </h1>
          <p className="max-w-xl text-[18px] leading-relaxed font-medium text-[var(--color-brand-light)]">
            Design and deploy autonomous agents on the 0G Network. Utilize Intel TDX or Nvidia TEE environments for verifiable execution.
          </p>
        </div>

        {/* Create Agent CTA Block (Large Alverse Plate) */}
        <div className="bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] rounded-[40px] p-8 md:p-14 mb-16 relative overflow-hidden group shadow-[0_16px_48px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_64px_rgba(0,0,0,0.1)] transition-all">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-[#8B5CF6]/5 to-transparent pointer-events-none"></div>
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#8B5CF6] rounded-full blur-[160px] opacity-10 pointer-events-none group-hover:opacity-15 transition-opacity"></div>
           
           <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
             <div className="flex-1 text-center lg:text-left">
               <div className="inline-flex items-center gap-2 h-[32px] px-4 rounded-full bg-[#8B5CF6]/10 text-[#8B5CF6] text-[12px] font-bold uppercase tracking-widest mb-6">
                 New Blueprint
               </div>
               <h2 className="text-[36px] lg:text-[48px] font-display font-medium mb-6 tracking-tight leading-none text-[var(--color-brand)]">Initialize Empty Enclosure</h2>
               <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-[var(--color-brand-light)] font-medium">
                  <div className="flex items-center gap-2"><Shield size={18} /> Hardware Proofs</div>
                  <div className="flex items-center gap-2"><Activity size={18} /> Deterministic Pathing</div>
                  <div className="flex items-center gap-2"><Terminal size={18} /> Python/WASM Runtimes</div>
               </div>
             </div>
             <Link href="/studio/new" className="h-[72px] px-12 rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] flex items-center justify-center font-bold text-[18px] hover:scale-105 transition-transform shadow-2xl">
               <Plus size={28} className="mr-3" strokeWidth={2.5} /> Open IDE
             </Link>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pb-24">
          
          <div className="lg:col-span-2 space-y-10">
            <h3 className="text-[24px] font-display font-medium text-[var(--color-brand)] ml-2">Recent Logic Blueprints</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {[
                 { name: "DeFi Arbitrage Base", lastEdited: "2h ago", nodes: 12, status: "Draft" },
                 { name: "Sentiment Analysis v2", lastEdited: "1d ago", nodes: 5, status: "Active" },
               ].map((draft, i) => (
                 <div key={i} className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[32px] p-8 group hover:border-[var(--color-border-strong)] transition-all shadow-sm">
                    <div className="flex justify-between items-start mb-8">
                       <div className="w-12 h-12 rounded-full bg-[var(--color-surface-bg)] border border-[var(--color-border-strong)] flex items-center justify-center transition-transform group-hover:scale-110 text-[var(--color-brand-light)] group-hover:text-[var(--color-brand)] shadow-sm">
                         <Cpu size={24} strokeWidth={2} />
                       </div>
                       <div className={`h-[24px] px-3 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-colors ${
                         draft.status === 'Active' ? 'border-[#10B981]/30 text-[#10B981] bg-[#10B981]/10' : 'border-[var(--color-border-strong)] text-[var(--color-brand-light)]'
                       }`}>
                         {draft.status}
                       </div>
                    </div>
                    <h4 className="font-display font-medium text-[22px] mb-2 text-[var(--color-brand)]">{draft.name}</h4>
                    <div className="flex items-center gap-4 text-[13px] font-semibold text-[var(--color-brand-light)] font-mono opacity-80 mb-10">
                       <span className="flex items-center gap-1.5 opacity-60"><Clock size={16} /> {draft.lastEdited}</span>
                       <span className="flex items-center gap-1.5 opacity-60"><Activity size={16} /> {draft.nodes} steps</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <button className="h-[48px] rounded-full border border-[var(--color-border-strong)] bg-transparent text-[14px] font-semibold text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors">Test Run</button>
                       <button className="h-[48px] rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] text-[14px] font-semibold hover:opacity-90 transition-opacity">Edit</button>
                    </div>
                 </div>
               ))}
               
               {/* Add New Plate */}
               <Link href="/studio/new" className="bg-[var(--color-surface-bg)] border-2 border-dashed border-[var(--color-border-strong)] rounded-[32px] min-h-[300px] flex flex-col items-center justify-center text-center gap-4 group hover:bg-[var(--color-surface-card)] hover:border-[#8B5CF6]/40 transition-all hover:scale-[1.01]">
                  <div className="w-16 h-16 rounded-full border border-[var(--color-border-strong)] flex items-center justify-center text-[var(--color-brand-light)] group-hover:text-[#8B5CF6] transition-colors shadow-sm">
                    <Plus size={32} strokeWidth={2} />
                  </div>
                  <div>
                     <div className="font-display font-medium text-[20px] text-[var(--color-brand)]">New Template</div>
                     <div className="text-[14px] font-medium text-[var(--color-brand-light)] mt-1">Start from zero</div>
                  </div>
               </Link>
            </div>
          </div>

          <div className="space-y-10">
            <h3 className="text-[24px] font-display font-medium text-[var(--color-brand)] ml-2">Hardware Nodes</h3>
            <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[32px] p-4 shadow-sm">
               {[
                 { name: "Intel TDX Enclave", icon: Zap, color: "#8B5CF6", desc: "Best for private keys" },
                 { name: "Nvidia H100 TEE", icon: Activity, color: "#10B981", desc: "For secure LLM inference" },
                 { name: "Zero-Knowledge Proof", icon: Shield, color: "#F59E0B", desc: "Public verifiable compute" },
               ].map((tmpl, i) => (
                 <div key={i} className="flex gap-4 items-center p-5 cursor-pointer rounded-[24px] group hover:bg-[var(--color-surface-hover)] transition-colors">
                    <div className="w-12 h-12 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-bg)] flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm" style={{ color: tmpl.color }}>
                      <tmpl.icon size={22} strokeWidth={2.5} />
                    </div>
                    <div>
                      <div className="text-[16px] font-semibold text-[var(--color-brand)]">{tmpl.name}</div>
                      <div className="text-[13px] font-medium text-[var(--color-brand-light)] opacity-70">{tmpl.desc}</div>
                    </div>
                 </div>
               ))}
            </div>
          </div>
          
        </div>
      </div>
    </DashboardLayout>
  );
}
