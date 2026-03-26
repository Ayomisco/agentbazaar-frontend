"use client";

import { ReactNode, useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface DashboardLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function DashboardLayout({ children, className = "" }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-surface-bg)] text-[var(--color-brand)] flex">
      {/* Re-introducing the Sidebar with the Alverse visual fidelity */}
      <Sidebar />
      
      <div className="flex-1 flex flex-col lg:pl-[280px] transition-all duration-300">
        <Topbar />
        
        <main className={`flex-1 w-full max-w-[1600px] px-6 lg:px-12 py-12 lg:py-16 mx-auto ${className}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
