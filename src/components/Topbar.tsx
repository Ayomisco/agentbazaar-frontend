"use client";

import { useTheme } from "next-themes";
import { Plus, Sun, Moon, ChevronDown, Activity, LogOut, Bell, Search, Menu, Zap } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

interface TopbarProps {
  onMobileMenuToggle?: () => void;
}

export default function Topbar({ onMobileMenuToggle }: TopbarProps) {
  const { theme, setTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="h-[72px] sticky top-0 z-40 w-full bg-[var(--color-surface-bg)]/80 backdrop-blur-xl border-b border-[var(--color-border)] px-4 sm:px-6">
      <div className="h-full flex items-center justify-between gap-4">

        {/* LEFT: Branding (Mobile) + Hamburger + Search (Desktop) */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          {/* Mobile hamburger */}
          <button
            onClick={onMobileMenuToggle}
            className="lg:hidden w-[40px] h-[40px] md:w-[44px] md:h-[44px] rounded-full flex items-center justify-center text-[var(--color-brand-light)] hover:bg-[var(--color-surface-hover)] transition-colors shrink-0 border border-[var(--color-border)]"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          {/* Mobile Logo (Hidden on Desktop because Sidebar has it) */}
          <Link href="/dashboard" className="flex lg:hidden items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shadow-lg">
              <Zap size={14} fill="currentColor" />
            </div>
            <span className="font-display font-bold text-[18px] tracking-tight text-[var(--color-brand)] hidden sm:block">Bazaar</span>
          </Link>

          {/* Desktop search */}
          <div className="relative w-full max-w-xs hidden lg:block">
            <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--color-brand-light)] pointer-events-none" />
            <input
              type="text"
              placeholder="Search agents, logic..."
              className="w-full h-[44px] pl-[46px] rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-card)]/50 focus:border-[var(--color-accent-primary)] focus:outline-none transition-colors text-[var(--color-brand)] text-[14px]"
            />
          </div>
        </div>

        {/* RIGHT: Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">

          {/* Notifications */}
          <button className="w-[40px] h-[40px] md:w-[44px] md:h-[44px] rounded-full flex items-center justify-center text-[var(--color-brand-light)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors relative">
            <Bell size={20} strokeWidth={2.5} />
            <span className="absolute top-2.5 right-2.5 md:top-3 md:right-3 w-2 h-2 rounded-full bg-[#8B5CF6] border-2 border-[var(--color-surface-bg)]" />
          </button>

          {/* Create — hidden on mobile */}
          <Link
            href="/studio/new"
            className="hidden sm:inline-flex btn btn-primary h-[40px] md:h-[44px] px-4 md:px-5 rounded-full font-bold text-[13px] md:text-[14px] shadow-sm items-center gap-1.5"
          >
            <Plus size={16} strokeWidth={3} /> Create
          </Link>

          {/* Wallet Pill */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="h-[40px] md:h-[44px] pl-2 pr-3 md:pr-4 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] hover:bg-[var(--color-surface-hover)] flex items-center gap-2 transition-all active:scale-[0.98] shadow-sm"
            >
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-tr from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center shrink-0">
                <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-white rounded-full"></div>
              </div>
              <span className="hidden xs:block text-[12px] md:text-[13px] font-bold font-mono text-[var(--color-brand)] tracking-tight">0xD8...E503</span>
              <ChevronDown size={14} className={`text-[var(--color-brand-light)] transition-transform duration-300 ${profileOpen ? "rotate-180" : ""}`} />
            </button>

            {profileOpen && (
              <div className="absolute top-[calc(100%+10px)] right-0 w-56 p-2 rounded-[20px] bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] shadow-2xl animate-enter z-50">
                <div className="px-4 py-2 text-[10px] font-bold text-[var(--color-brand-light)] uppercase tracking-widest opacity-60">Session</div>
                <Link href="/portfolio" className="flex items-center gap-3 w-full px-4 py-3 rounded-[14px] hover:bg-[var(--color-surface-hover)] text-[14px] font-bold transition-colors" onClick={() => setProfileOpen(false)}>
                  <Activity size={16} strokeWidth={2.5} /> My Portfolio
                </Link>
                <div className="h-[1px] bg-[var(--color-border)] my-1"></div>
                <button className="flex items-center gap-3 w-full px-4 py-3 rounded-[14px] hover:bg-red-500/10 text-red-500 text-[14px] font-bold transition-colors">
                  <LogOut size={16} strokeWidth={2.5} /> Disconnect
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-[40px] h-[40px] md:w-[44px] md:h-[44px] rounded-full flex items-center justify-center text-[var(--color-brand-light)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors border border-[var(--color-border)]"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

      </div>
    </header>
  );
}
