"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  LayoutDashboard, Store, Cpu, Wallet, BarChart3,
  Settings, ChevronLeft, ChevronRight, Zap, X,
  Activity, Shield, Plus, GraduationCap
} from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Marketplace", icon: Store, href: "/marketplace" },
  { label: "Studio", icon: Cpu, href: "/studio" },
  { label: "My Agents", icon: Activity, href: "/portfolio" },
  { label: "Earnings", icon: Wallet, href: "/earnings" },
  { label: "Analytics", icon: BarChart3, href: "/analytics" },
  { label: "Governance", icon: Shield, href: "/governance" },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({ mobileOpen = false, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Close mobile sidebar on route change
  useEffect(() => {
    if (onMobileClose) onMobileClose();
  }, [pathname]);

  return (
    <>
      {/* MOBILE BACKDROP */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={onMobileClose}
        />
      )}

      {/* SIDEBAR */}
      <nav
        className={`
          fixed top-0 left-0 h-full z-50 flex flex-col
          bg-[var(--color-surface-card)] border-r border-[var(--color-border)]
          transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          ${collapsed ? "lg:w-[88px]" : "lg:w-[280px]"}
          w-[280px]
        `}
      >
        {/* HEADER */}
        <div className="flex items-center gap-4 px-7 h-[72px] flex-shrink-0 relative">
          <Link href="/dashboard" className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-[#8B5CF6] text-white shadow-[0_0_16px_rgba(139,92,246,0.5)]">
            <Zap size={16} fill="currentColor" />
          </Link>
          {!collapsed && (
            <div className={`flex-1 overflow-hidden transition-opacity ${mounted ? "opacity-100" : "opacity-0"}`}>
              <div className="font-display font-semibold text-[20px] tracking-tight text-[var(--color-brand)]">Bazaar</div>
            </div>
          )}
          {/* Mobile close button */}
          <button
            className="lg:hidden ml-auto w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-brand-light)] hover:bg-[var(--color-surface-hover)] transition-colors"
            onClick={onMobileClose}
          >
            <X size={18} />
          </button>
        </div>

        {/* NAV LINKS */}
        <div className="flex-1 px-4 py-3 overflow-y-auto">
          <div className="space-y-1">
            {!collapsed && (
              <div className="px-5 mb-4 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-brand-light)] opacity-50">
                Navigation
              </div>
            )}
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-4 min-h-[48px] rounded-full text-[14px] font-semibold transition-all duration-200 ${
                    collapsed ? "justify-center px-3" : "px-5"
                  }`}
                  style={{
                    backgroundColor: active ? "var(--color-brand)" : "transparent",
                    color: active ? "var(--color-surface-bg)" : "var(--color-brand-light)",
                  }}
                >
                  <item.icon
                    size={20}
                    strokeWidth={active ? 2.5 : 2}
                    className="transition-transform group-hover:scale-110 shrink-0"
                  />
                  {!collapsed && <span className="tracking-tight truncate">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-4 mt-auto border-t border-[var(--color-border)] flex flex-col gap-2">
          {!collapsed && (
            <div className="p-5 rounded-[24px] bg-gradient-to-br from-[#8B5CF6]/5 to-[#3B82F6]/5 border border-[var(--color-border-strong)] relative overflow-hidden group mb-3">
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#8B5CF6] rounded-full blur-[40px] opacity-10 pointer-events-none"></div>
              <div className="flex items-center gap-2 mb-2 relative z-10">
                <GraduationCap size={14} className="text-[#8B5CF6]" strokeWidth={2.5} />
                <div className="text-[10px] font-bold text-[#8B5CF6] uppercase tracking-widest">Academy</div>
              </div>
              <p className="text-[12px] leading-relaxed font-medium mb-3 text-[var(--color-brand-light)] relative z-10">
                Master the 0G network and build elite agents.
              </p>
              <button className="h-[34px] w-full rounded-full bg-[var(--color-surface-bg)] border border-[var(--color-border-strong)] text-[12px] font-bold text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors relative z-10">
                Start Learning
              </button>
            </div>
          )}

          <div className="flex items-center gap-2">
            <Link
              href="/settings"
              className={`h-[44px] flex-1 rounded-full flex items-center gap-4 transition-colors text-[var(--color-brand-light)] hover:bg-[var(--color-surface-hover)] ${
                collapsed ? "justify-center px-0" : "px-5"
              }`}
            >
              <Settings size={18} strokeWidth={2} className="shrink-0" />
              {!collapsed && <span className="font-semibold text-[14px]">Settings</span>}
            </Link>

            {/* Desktop Collapse Toggle */}
            <button
              className="hidden lg:flex w-[44px] h-[44px] rounded-full border border-[var(--color-border-strong)] items-center justify-center text-[var(--color-brand-light)] hover:text-[var(--color-brand)] shadow-sm transition-all shrink-0"
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <ChevronRight size={18} strokeWidth={2.5} /> : <ChevronLeft size={18} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
