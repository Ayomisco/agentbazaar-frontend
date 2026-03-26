"use client";

import { useTheme } from "next-themes";
import { Plus, Sun, Moon, ChevronDown, Activity, LogOut, Bell, Search } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function Topbar() {
  const { theme, setTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="h-[88px] sticky top-0 z-40 w-full bg-[var(--color-surface-bg)]/80 backdrop-blur-xl border-b border-[var(--color-border)] px-8">
      <div className="h-full flex items-center justify-between">
        
        {/* LEFT: Dashboard Context / Search (Replacing nav links) */}
        <div className="flex items-center gap-6 flex-1">
           <div className="relative w-full max-w-md hidden md:block">
             <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--color-brand-light)] pointer-events-none" />
             <input 
               type="text" 
               placeholder="Search logic, nodes, or agents..." 
               className="w-full h-[48px] pl-[54px] rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-card)]/50 focus:border-[var(--color-accent-primary)] focus:outline-none transition-colors text-[var(--color-brand)] text-[14px]" 
             />
           </div>
        </div>

        {/* RIGHT: Actions */}
        <div className="flex items-center gap-4">
           {/* Notifications */}
           <button className="w-[44px] h-[44px] rounded-full flex items-center justify-center text-[var(--color-brand-light)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors relative">
             <Bell size={20} strokeWidth={2.5} />
             <span className="absolute top-3.5 right-3.5 w-2 h-2 rounded-full bg-[#8B5CF6] border-2 border-[var(--color-surface-bg)]" />
           </button>

           <div className="w-[1px] h-8 bg-[var(--color-border-strong)] mx-1 hidden sm:block"></div>

           {/* Create Agent Pill */}
           <Link href="/studio/new" className="btn btn-primary hidden md:inline-flex h-[44px] px-6 rounded-full font-bold text-[14px] shadow-sm">
             <Plus size={18} className="mr-1" strokeWidth={3} /> Create
           </Link>

           {/* Wallet Pill */}
           <div className="relative">
             <button
               onClick={() => setProfileOpen(!profileOpen)}
               className="h-[44px] px-3 pr-5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] hover:bg-[var(--color-surface-hover)] flex items-center gap-3 transition-all active:scale-[0.98] shadow-sm"
             >
               <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center">
                 <div className="w-3 h-3 bg-white rounded-full"></div>
               </div>
               <span className="text-[14px] font-bold font-mono text-[var(--color-brand)] tracking-tight">0xD8...E503</span>
               <ChevronDown size={14} className={`text-[var(--color-brand-light)] transition-transform duration-300 ${profileOpen ? 'rotate-180' : ''}`} />
             </button>

             {profileOpen && (
               <div className="absolute top-[calc(100%+12px)] right-0 w-64 p-3 rounded-[24px] bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] shadow-2xl animate-enter">
                  <div className="px-4 py-3 text-[11px] font-bold text-[var(--color-brand-light)] uppercase tracking-widest opacity-60">Session Controller</div>
                  <Link href="/portfolio" className="flex items-center gap-3 w-full p-4 rounded-[16px] hover:bg-[var(--color-surface-hover)] text-[14px] font-bold transition-colors">
                    <Activity size={18} strokeWidth={2.5} /> My Portfolio
                  </Link>
                  <div className="h-[1px] bg-[var(--color-border)] my-2"></div>
                  <button className="flex items-center gap-3 w-full p-4 rounded-[16px] hover:bg-red-500/10 text-red-500 text-[14px] font-bold transition-colors">
                    <LogOut size={18} strokeWidth={2.5} /> Disconnect
                  </button>
               </div>
             )}
           </div>

           {/* Theme Toggle */}
           <button
             onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
             className="w-[44px] h-[44px] rounded-full flex items-center justify-center text-[var(--color-brand-light)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors border border-[var(--color-border)]"
           >
             {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
           </button>
        </div>

      </div>
    </header>
  );
}
