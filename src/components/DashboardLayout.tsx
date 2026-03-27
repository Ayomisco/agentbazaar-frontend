"use client";

import { ReactNode, useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface DashboardLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function DashboardLayout({ children, className = "" }: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-surface-bg)] text-[var(--color-brand)] flex">
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />

      {/* Content area — pushed right on desktop to account for fixed sidebar */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[280px] transition-all duration-300">
        <Topbar onMobileMenuToggle={() => setMobileOpen((o) => !o)} />

        <main className={`flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 py-8 lg:py-14 ${className}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
