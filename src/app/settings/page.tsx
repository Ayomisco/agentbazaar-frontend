"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Save, User, Wallet, Lock, Activity } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Identity");

  const TABS = [
    { name: "Identity", icon: User },
    { name: "Global Parameters", icon: Wallet },
    { name: "Permissions", icon: Lock },
    { name: "Network Mesh", icon: Activity },
  ];

  return (
    <DashboardLayout>
      <div className="animate-enter">
          
        <h1 className="text-[28px] md:text-[36px] lg:text-[40px] font-display font-medium text-[var(--color-brand)] mb-8 md:mb-10 tracking-tight text-center md:text-left">
          System Parameters
        </h1>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
           
           <div className="w-full lg:w-72 xl:w-80 flex-shrink-0">
             <div className="flex sm:flex-row lg:flex-col gap-2 overflow-x-auto pb-2 sm:pb-4 lg:pb-0 lg:sticky lg:top-36 scrollbar-hide">
                {TABS.map(tab => (
                   <button
                     key={tab.name}
                     onClick={() => setActiveTab(tab.name)}
                     className={`flex items-center gap-3 md:gap-4 px-5 py-3 md:px-6 md:py-4 rounded-full text-[14px] md:text-[15px] font-semibold transition-all shrink-0 sm:shrink ${
                       activeTab === tab.name 
                         ? 'bg-[var(--color-brand)] text-[var(--color-surface-bg)] shadow-xl scale-[1.03]' 
                         : 'bg-[var(--color-surface-card)] text-[var(--color-brand-light)] border border-[var(--color-border)] hover:bg-[var(--color-surface-hover)]'
                     }`}
                   >
                      <tab.icon size={18} md:size={20} strokeWidth={2.5} className="shrink-0" />
                      <span className="truncate">{tab.name}</span>
                   </button>
                ))}
             </div>
           </div>

           <div className="flex-1 max-w-4xl">
              <div className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[24px] md:rounded-[32px] p-6 md:p-10 lg:p-14 mb-8 md:mb-10 stagger-1 shadow-[0_8px_32px_rgba(0,0,0,0.03)] group relative overflow-hidden">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#8B5CF6] rounded-full blur-[160px] opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity"></div>
                 
                 <h3 className="font-display font-medium text-[24px] md:text-[28px] tracking-tight mb-4 text-[var(--color-brand)] relative z-10">Verification Profile</h3>
                 <p className="text-[14px] md:text-[16px] font-medium mb-8 md:mb-10 text-[var(--color-brand-light)] leading-relaxed max-w-md relative z-10">Update your on-chain identity and public attestations used for the logic market.</p>

                 <div className="space-y-6 md:space-y-8 relative z-10">
                   <div>
                     <label className="block text-[12px] md:text-[14px] font-bold mb-2 md:mb-3 text-[var(--color-brand-light)] uppercase tracking-[0.1em]">On-Chain Alias</label>
                     <input type="text" className="w-full h-[48px] md:h-[56px] px-5 md:px-6 rounded-full border border-[var(--color-border-strong)] bg-transparent text-[14px] md:text-[15px] font-medium text-[var(--color-brand)] focus:border-[#8B5CF6] outline-none" defaultValue="0xquant" />
                   </div>
                   
                   <div>
                     <label className="block text-[12px] md:text-[14px] font-bold mb-2 md:mb-3 text-[var(--color-brand-light)] uppercase tracking-[0.1em]">Execution Address (Immutable)</label>
                     <input type="text" className="w-full h-[48px] md:h-[56px] px-5 md:px-6 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-bg)] text-[14px] md:text-[15px] font-mono font-medium text-[var(--color-brand-light)] opacity-60 outline-none cursor-not-allowed" readOnly value="0x1a9C4dF8...f3b2" />
                   </div>

                   <div>
                     <label className="block text-[12px] md:text-[14px] font-bold mb-2 md:mb-3 text-[var(--color-brand-light)] uppercase tracking-[0.1em]">Logic Pitch/Bio</label>
                     <textarea 
                       className="w-full min-h-[140px] md:min-h-[160px] p-5 md:p-6 rounded-[20px] md:rounded-[24px] border border-[var(--color-border-strong)] bg-transparent text-[14px] md:text-[15px] font-medium text-[var(--color-brand)] focus:border-[#8B5CF6] outline-none resize-none leading-relaxed" 
                       defaultValue="Developing high-alpha DeFi strategies using TEE-verified 0G networks. Focused on minimal latency state execution."
                     ></textarea>
                   </div>
                 </div>

                 <div className="mt-10 md:mt-12 pt-8 md:pt-10 border-t border-[var(--color-border)] flex justify-end relative z-10">
                    <button className="h-[48px] md:h-[56px] px-8 md:px-12 rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] font-semibold text-[14px] md:text-[15px] shadow-xl hover:scale-[1.02] transition-transform flex items-center gap-3 w-full sm:w-auto justify-center">
                      <Save size={18} md:size={20} strokeWidth={2.5} /> Save All Changes
                    </button>
                 </div>
              </div>

              <div className="bg-red-500/5 border border-red-500/20 rounded-[28px] md:rounded-[32px] p-8 md:p-14 stagger-2 shadow-[0_8px_32px_rgba(239,68,68,0.06)] group relative overflow-hidden">
                 <div className="absolute top-1/2 left-0 w-64 h-64 bg-red-500 rounded-full blur-[120px] opacity-[0.05] pointer-events-none group-hover:opacity-10 transition-opacity"></div>
                 <h3 className="font-display font-medium text-[20px] md:text-[22px] tracking-tight mb-3 text-red-500 relative z-10">Danger Enclosure</h3>
                 <p className="text-[14px] md:text-[15px] font-medium mb-8 md:mb-10 max-w-xl text-[var(--color-brand-light)] leading-relaxed relative z-10 text-center md:text-left">Deactivating the account will permanently halt computation. This action is cryptographically final once broadcasted.</p>
                 <button className="h-[48px] md:h-[52px] px-8 md:px-10 rounded-full border border-red-500/30 bg-transparent text-red-500 font-bold text-[13px] md:text-[14px] hover:bg-red-500/10 hover:border-red-500 transition-all relative z-10 w-full sm:w-auto">
                    Deactivate Account
                 </button>
              </div>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
