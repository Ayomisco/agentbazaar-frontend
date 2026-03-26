"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Plus, List, Grid2X2, Activity, Cpu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function PortfolioPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  return (
    <DashboardLayout>
      <div className="animate-enter flex flex-col min-h-[70vh]">
        
        {/* Exact Alverse Header Mimicry */}
        <div className="mb-10">
          <h1 className="text-[32px] md:text-[40px] font-display font-medium text-[var(--color-brand)] mb-8 tracking-tight">
            My Agents
          </h1>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
             {/* Left Pill Filters */}
             <div className="flex flex-wrap items-center gap-4">
                <button className="h-[44px] px-5 rounded-full border border-[var(--color-border-strong)] bg-transparent text-[14px] font-semibold text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors flex items-center gap-2">
                  <span>Sort By</span> <span className="text-[var(--color-brand)]">Most Active</span> <span className="text-[10px] ml-1">▼</span>
                </button>
                <button className="h-[44px] px-5 rounded-full border border-[var(--color-border-strong)] bg-transparent text-[14px] font-semibold text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors flex items-center gap-2">
                  <span>Execution Status</span> <span className="text-[var(--color-brand)]">All</span> <span className="text-[10px] ml-1">▼</span>
                </button>
                <button className="h-[44px] px-5 rounded-full border border-[var(--color-border-strong)] bg-transparent text-[14px] font-semibold text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors flex items-center gap-2">
                  <span>Enclosures</span> <span className="text-[var(--color-brand)]">All</span> <span className="text-[10px] ml-1">▼</span>
                </button>
             </div>

             {/* Right View Toggles */}
             <div className="flex items-center gap-2">
                <button 
                  onClick={() => setView('grid')}
                  className={`w-[44px] h-[44px] rounded-[14px] flex items-center justify-center transition-all ${
                    view === 'grid' 
                      ? 'bg-[var(--color-accent-primary)] text-white border-0 shadow-sm' 
                      : 'bg-transparent text-[var(--color-brand-light)] border border-[var(--color-border-strong)] hover:text-[var(--color-brand)]'
                  }`}
                >
                   <Grid2X2 size={20} strokeWidth={2.5} />
                </button>
                <button 
                  onClick={() => setView('list')}
                  className={`w-[44px] h-[44px] rounded-[14px] flex items-center justify-center transition-all ${
                    view === 'list' 
                      ? 'bg-[var(--color-accent-primary)] text-white border-0 shadow-sm' 
                      : 'bg-transparent text-[var(--color-brand-light)] border border-[var(--color-border-strong)] hover:text-[var(--color-brand)]'
                  }`}
                >
                   <List size={22} strokeWidth={2.5} />
                </button>
             </div>
          </div>
        </div>

        {/* Empty State Centered Canvas */}
        <div className="flex-1 flex flex-col items-center justify-center text-center mt-12 md:mt-24 stagger-1">
           
           {/* Graphic Stacked Cards */}
           <div className="relative w-[300px] h-[200px] mb-12 group perspective-[1000px]">
              
              <div className="absolute top-0 left-12 w-[220px] h-[140px] rounded-[24px] bg-gradient-to-tr from-[#3B82F6]/10 to-[#8B5CF6]/30 border border-white/10 shadow-2xl backdrop-blur-xl -rotate-12 transform origin-bottom-left transition-transform group-hover:-rotate-12 group-hover:translate-x-[-10px]"></div>
              
              <div className="absolute top-4 left-6 w-[240px] h-[150px] rounded-[24px] bg-gradient-to-tr from-[#8B5CF6]/20 to-[#A78BFA]/40 border border-white/20 shadow-2xl backdrop-blur-xl -rotate-6 transform origin-bottom-left transition-transform group-hover:-rotate-6 group-hover:translate-y-[-5px]"></div>
              
              <div className="absolute top-8 left-0 w-[260px] h-[160px] rounded-[24px] bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] shadow-[0_24px_64px_rgba(0,0,0,0.5)] flex flex-col justify-between p-5 transform transition-transform group-hover:scale-105 z-10 duration-500">
                 <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-[12px] bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center text-[#8B5CF6]">
                      <Cpu size={24} />
                    </div>
                    <div className="flex gap-1.5 opacity-60">
                      <div className="w-2 h-2 rounded-full bg-[var(--color-brand)]"></div>
                      <div className="w-2 h-2 rounded-full bg-[var(--color-brand)]"></div>
                      <div className="w-2 h-2 rounded-full bg-[var(--color-brand)]"></div>
                    </div>
                 </div>
                 <div>
                   <div className="w-3/4 h-3 rounded-full bg-[var(--color-border-strong)] mb-3"></div>
                   <div className="flex gap-2">
                     <div className="w-12 h-3 rounded-full bg-[#8B5CF6]/30"></div>
                     <div className="w-8 h-3 rounded-full bg-[#10B981]/30"></div>
                   </div>
                 </div>
              </div>
           </div>

           <h2 className="text-[26px] font-display font-medium text-[var(--color-brand)] mb-8 tracking-tight">
             You don&apos;t have any active agents
           </h2>

           <Link href="/marketplace" className="h-[48px] px-8 rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] flex items-center justify-center font-semibold text-[15px] hover:scale-105 transition-transform shadow-[0_4px_24px_rgba(255,255,255,0.1)]">
             Browse marketplace
           </Link>
        </div>

      </div>
    </DashboardLayout>
  );
}
