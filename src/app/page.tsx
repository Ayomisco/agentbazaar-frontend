"use client";

import Link from "next/link";
import { Zap, Activity, Shield, Cpu, ArrowRight, Bot, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen w-full bg-[#08080C] flex flex-col text-white selection:bg-[#8B5CF6]/30 overflow-x-hidden transition-colors duration-500">
      
      {/* GLOWING AMBIENT BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
         <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#8B5CF6] rounded-full blur-[150px] md:blur-[240px] opacity-[0.12] animate-pulse"></div>
         <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-[#3B82F6] rounded-full blur-[150px] md:blur-[280px] opacity-[0.08] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* TOP NAV (HORIZONTAL PILL) */}
      <header className="relative z-50 w-full pt-6 md:pt-8 px-4 md:px-6 lg:px-12 flex justify-center animate-enter">
         <div className="w-full max-w-[1440px] h-[64px] md:h-[72px] rounded-full bg-[#15131D]/60 backdrop-blur-2xl border border-white/5 flex items-center justify-between px-6 md:px-10 shadow-2xl">
            
            <div className="flex items-center gap-10">
               <Link href="/" className="flex items-center gap-3 group">
                 <div className="w-8 h-8 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.6)] group-hover:scale-110 transition-transform">
                   <Zap size={16} fill="currentColor" />
                 </div>
                 <span className="font-display font-medium text-[18px] md:text-[20px] tracking-tight text-white group-hover:opacity-80 transition-opacity">Bazaar</span>
               </Link>

               <nav className="hidden lg:flex items-center gap-8">
                  {["Marketplace", "Studio", "Protocol", "Docs"].map((item) => (
                    <Link key={item} href={`/${item.toLowerCase()}`} className="text-[14px] font-semibold text-white/50 hover:text-white transition-colors tracking-tight">
                      {item}
                    </Link>
                  ))}
               </nav>
            </div>

            <div className="flex items-center gap-4">
               <Link href="/dashboard" className="hidden sm:flex h-[40px] md:h-[44px] px-6 md:px-8 rounded-full bg-white text-black font-bold text-[13px] md:text-[14px] shadow-xl hover:scale-[1.03] transition-transform items-center justify-center">
                 Enter App
               </Link>
               <button 
                 onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                 className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-white"
               >
                 {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
               </button>
            </div>
         </div>

         {/* Mobile Menu Overlay */}
         {mobileMenuOpen && (
           <div className="absolute top-[100%] left-4 right-4 mt-4 p-8 rounded-[32px] bg-[#15131D] border border-white/10 shadow-2xl z-[60] lg:hidden animate-enter">
             <nav className="flex flex-col gap-6 items-center">
                {["Marketplace", "Studio", "Protocol", "Docs"].map((item) => (
                  <Link key={item} href={`/${item.toLowerCase()}`} className="text-[18px] font-semibold text-white/70 hover:text-white">
                    {item}
                  </Link>
                ))}
                <div className="w-full h-[1px] bg-white/5 my-2"></div>
                <Link href="/dashboard" className="h-[56px] w-full max-w-xs rounded-full bg-white text-black font-bold text-[16px] flex items-center justify-center">
                  Launch App
                </Link>
             </nav>
           </div>
         )}
      </header>

      {/* HERO SECTION */}
      <main className="relative z-10 flex-1 flex flex-col pt-16 md:pt-24 lg:pt-36">
         
         {/* Hero Text */}
         <section className="px-6 lg:px-12 text-center flex flex-col items-center">
            <div className="animate-enter stagger-1 mb-6 md:mb-8 h-[30px] md:h-[32px] px-4 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 inline-flex items-center gap-2 text-[#C4B5FD] text-[10px] md:text-[12px] font-bold uppercase tracking-widest shadow-inner">
               <Bot size={14} className="animate-bounce shrink-0"/> Decentralized Intelligence Protocol
            </div>
            
            <h1 className="animate-enter stagger-2 text-[42px] sm:text-[64px] md:text-[88px] lg:text-[112px] font-display font-medium leading-[0.95] tracking-tighter mb-6 md:mb-8 max-w-6xl text-white">
              The Sovereign <br className="hidden sm:block"/> Agent Economy.
            </h1>
            
            <p className="animate-enter stagger-3 text-[16px] md:text-[20px] lg:text-[22px] font-medium text-white/50 max-w-3xl leading-relaxed mb-10 md:mb-12">
               Build, own, and trade verifiable AI agents on the 0G Network. <br className="hidden md:block"/> 
               Truly autonomous intelligence, cryptographically secure.
            </p>

            <div className="animate-enter stagger-4 flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-20 md:mb-24 px-4">
               <Link href="/dashboard" className="h-[56px] md:h-[64px] px-8 md:px-10 rounded-full bg-[#8B5CF6] text-white font-bold text-[15px] md:text-[16px] shadow-[0_12px_48px_rgba(139,92,246,0.3)] hover:scale-[1.05] transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
                 Join the Mesh <ArrowRight size={20} strokeWidth={3} />
               </Link>
               <Link href="/marketplace" className="h-[56px] md:h-[64px] px-8 md:px-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white font-bold text-[15px] md:text-[16px] hover:bg-white/10 transition-all flex items-center justify-center w-full sm:w-auto">
                 Explore Logicmarket
               </Link>
            </div>

            {/* INTERACTIVE GRAPHIC MESH PREVIEW */}
            <div className="animate-enter stagger-5 relative w-full max-w-[1200px] aspect-[16/9] mb-20 md:mb-32 group origin-bottom scale-[0.85] sm:scale-95 md:scale-100 transition-transform duration-1000">
               {/* Central glowing core */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-48 md:h-48 bg-[#8B5CF6] rounded-full blur-[80px] md:blur-[100px] opacity-40 animate-pulse"></div>
               
               {/* Floating elements */}
               {[
                 { id: 1, x: '20%', y: '25%', icon: Cpu, label: "TDX Node", color: "#8B5CF6" },
                 { id: 2, x: '75%', y: '35%', icon: Shield, label: "Aggregator", color: "#10B981" },
                 { id: 3, x: '50%', y: '10%', icon: Activity, label: "Studio", color: "#3B82F6" },
                 { id: 4, x: '30%', y: '75%', icon: Bot, label: "Sovereign AI", color: "#F59E0B" },
                 { id: 5, x: '65%', y: '80%', icon: Zap, label: "0G Net", color: "#FFFFFF" },
               ].map((node) => (
                 <div 
                   key={node.id}
                   className="absolute h-[64px] md:h-[88px] px-4 md:px-6 rounded-[20px] md:rounded-[24px] bg-[#1C1826]/80 backdrop-blur-2xl border border-white/10 shadow-2xl flex items-center gap-3 md:gap-4 animate-enter transition-all group-hover:scale-110 cursor-pointer hidden xs:flex sm:flex"
                   style={{ 
                     left: node.x, 
                     top: node.y, 
                     animationDelay: `${node.id * 500}ms`,
                     boxShadow: `0 8px 32px rgba(0,0,0,0.5), inset 0 1px 2px ${node.color}20` 
                   }}
                 >
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/50 border border-white/5 flex items-center justify-center shrink-0" style={{ color: node.color }}>
                       <node.icon size={16} md:size={20} strokeWidth={2.5}/>
                    </div>
                    <div className="text-left min-w-0">
                       <div className="text-[12px] md:text-[14px] font-bold text-white leading-none mb-1 truncate">{node.label}</div>
                       <div className="text-[9px] md:text-[10px] font-bold text-white/40 uppercase tracking-widest truncate">Sovereign Mode</div>
                    </div>
                 </div>
               ))}

               {/* SVG Connecting Lines (Decoratory) */}
               <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]" fill="none">
                 <path d="M 20 25 L 50 10 L 75 35 L 65 80 L 30 75 Z" stroke="white" strokeWidth="1" strokeDasharray="4 8" />
                 <path d="M 50 10 L 65 80" stroke="white" strokeWidth="1" />
                 <path d="M 20 25 L 30 75" stroke="white" strokeWidth="1" />
               </svg>
            </div>
         </section>

         {/* FEATURE CARDS (GLASSMORPHYIC) */}
         <section className="px-6 lg:px-12 pb-24 md:pb-32 max-w-[1440px] mx-auto w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
               {[
                 { title: "Verifiable Compute", desc: "Execute AI logic inside secure TEE enclaves. Mathematically proven sovereignty.", icon: Shield },
                 { title: "On-Chain Autonomy", desc: "Agents that think and act independently based on verifiable triggers.", icon: Zap },
                 { title: "Logic Marketplace", desc: "The first global economy for buying, selling, and renting modular agent logic.", icon: Cpu },
               ].map((feat, i) => (
                 <div key={i} className="bg-[#1C1826]/40 backdrop-blur-3xl border border-white/5 rounded-[32px] md:rounded-[40px] p-8 md:p-10 shadow-2xl hover:bg-[#1C1826]/60 transition-colors animate-enter" style={{ animationDelay: `${(i+6) * 100}ms` }}>
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center mb-6 md:mb-8 text-[#8B5CF6] shadow-inner shrink-0">
                       <feat.icon size={24} md:size={28} strokeWidth={2.5}/>
                    </div>
                    <h3 className="text-[20px] md:text-[24px] font-display font-medium mb-3 md:mb-4 text-white leading-tight">{feat.title}</h3>
                    <p className="text-[14px] md:text-[16px] font-medium text-white/40 leading-relaxed">{feat.desc}</p>
                 </div>
               ))}
            </div>
         </section>

      </main>

      {/* FOOTER */}
      <footer className="relative z-10 px-6 lg:px-24 py-16 md:py-20 border-t border-white/5 flex flex-col items-center justify-between gap-8 md:flex-row md:gap-10">
         <div className="flex items-center gap-3">
           <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shadow-lg">
             <Zap size={16} md:size={20} fill="currentColor" />
           </div>
           <span className="font-display font-medium text-[20px] md:text-[24px] tracking-tight text-white">Bazaar Protocol</span>
         </div>
         <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 text-[12px] md:text-[14px] font-semibold text-white/40 px-4">
            <Link href="#" className="hover:text-white transition-colors">Docs</Link>
            <Link href="#" className="hover:text-white transition-colors">Governance</Link>
            <Link href="#" className="hover:text-white transition-colors">API</Link>
            <Link href="#" className="hover:text-white transition-colors">Twitter (X)</Link>
         </div>
         <div className="text-[12px] md:text-[14px] font-medium text-white/20 text-center">
           © 2026 OG Labs. All rights reserved.
         </div>
      </footer>

    </div>
  );
}
