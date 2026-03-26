"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { LayoutDashboard, Store, Cpu, Wallet, BarChart3, Settings, ChevronRight, Zap, Menu, X, Activity, Shield, Plus, GraduationCap } from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Marketplace", icon: Store, href: "/marketplace" },
  { label: "Studio", icon: Cpu, href: "/studio" },
  { label: "My Agents", icon: Activity, href: "/portfolio" },
  { label: "Earnings", icon: Wallet, href: "/earnings" },
  { label: "Analytics", icon: BarChart3, href: "/analytics" },
  { label: "Governance", icon: Shield, href: "/governance" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 h-full z-50 flex flex-col transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[var(--color-surface-card)] border-r border-[var(--color-border)] hidden lg:flex ${
          collapsed ? "w-[88px]" : "w-[280px]"
        }`}
      >
        <div className="flex items-center gap-4 px-7 h-[88px] flex-shrink-0">
          <Link href="/dashboard" className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-[#8B5CF6] text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]">
            <Zap size={18} fill="currentColor" />
          </Link>
          {!collapsed && (
            <div className={`flex-1 overflow-hidden transition-opacity delay-100 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
              <div className="font-display font-semibold text-[20px] tracking-tight text-[var(--color-brand)]">
                Bazaar
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 px-4 py-4 overflow-y-auto scrollbar-hide">
          <div className="space-y-1.5">
            {!collapsed && (
              <div className="px-5 mb-4 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-brand-light)] opacity-60">
                Navigation
              </div>
            )}
            {navItems.map((item) => {
              const active = pathname.startsWith(item.href) || (pathname === '/dashboard' && item.href === '/dashboard');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-4 px-5 min-h-[48px] rounded-full text-[14px] font-semibold transition-all duration-200 ${collapsed ? "justify-center px-0 mx-2" : ""}`}
                  style={{
                    backgroundColor: active ? "var(--color-brand)" : "transparent",
                    color: active ? "var(--color-surface-bg)" : "var(--color-brand-light)",
                    boxShadow: active ? "0 4px 12px rgba(0,0,0,0.1)" : "none"
                  }}
                >
                  <item.icon size={20} strokeWidth={active ? 2.5 : 2} className={`transition-transform group-hover:scale-110 ${active ? 'text-[var(--color-surface-bg)]' : ''}`} />
                  {!collapsed && <span className="tracking-tight">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="p-5 mt-auto border-t border-[var(--color-border)] flex flex-col gap-2">
          {!collapsed && (
            <div className="p-6 rounded-[28px] bg-gradient-to-br from-[#8B5CF6]/5 to-[#3B82F6]/5 border border-[var(--color-border-strong)] relative overflow-hidden group mb-4">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#8B5CF6] rounded-full blur-[40px] opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity"></div>
              <div className="flex items-center gap-2 mb-3 relative z-10">
                 <GraduationCap size={16} className="text-[#8B5CF6]" strokeWidth={2.5} />
                 <div className="text-[10px] font-bold text-[#8B5CF6] uppercase tracking-widest">Bazaar Academy</div>
              </div>
              <p className="text-[12px] leading-relaxed font-medium mb-4 text-[var(--color-brand-light)] relative z-10">
                Master the 0G network and build elite agents.
              </p>
              <button className="h-[36px] w-full rounded-full bg-[var(--color-surface-bg)] border border-[var(--color-border-strong)] text-[12px] font-bold text-[var(--color-brand)] shadow-sm hover:bg-[var(--color-surface-hover)] transition-colors relative z-10">Start Learning</button>
            </div>
          )}

          <div className="flex items-center gap-2">
            <Link href="/settings" className={`h-[48px] flex-1 rounded-full flex items-center gap-4 px-5 transition-colors ${collapsed ? "justify-center px-0" : "hover:bg-[var(--color-surface-hover)]"} text-[var(--color-brand-light)]`}>
              <Settings size={20} strokeWidth={2} />
              {!collapsed && <span className="font-semibold text-[14px]">Settings</span>}
            </Link>
            {!collapsed && (
              <button 
                className="w-[48px] h-[48px] rounded-full bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] flex items-center justify-center text-[var(--color-brand-light)] hover:text-[var(--color-brand)] shadow-sm ml-auto transition-all" 
                onClick={() => setCollapsed(true)}
              >
                <ChevronRight size={18} strokeWidth={2.5}/>
              </button>
            )}
            {collapsed && (
              <button 
                className="w-full h-[48px] rounded-full bg-[var(--color-surface-card)] border border-[var(--color-border-strong)] flex items-center justify-center text-[var(--color-brand-light)] hover:text-[var(--color-brand)] shadow-sm mt-2 transition-all" 
                onClick={() => setCollapsed(false)}
              >
                <ChevronRight size={18} strokeWidth={2.5}  />
              </button>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
