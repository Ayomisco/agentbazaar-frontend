"use client";

import Link from "next/link";
import { Zap, Activity, Shield, Cpu, ArrowRight, User, MousePointer2, Bot } from "lucide-react";
import { useState, useEffect } from "react";

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen w-full bg-[#08080C] flex flex-col text-white selection:bg-[#8B5CF6]/30 overflow-x-hidden transition-colors duration-500">
      
      {/* GLOWING AMBIENT BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
         <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#8B5CF6] rounded-full blur-[240px] opacity-[0.12] animate-pulse"></div>
         <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-[#3B82F6] rounded-full blur-[280px] opacity-[0.08] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* TOP NAV (HORIZONTAL PILL) */}
      <header className="relative z-50 w-full pt-8 px-6 lg:px-12 flex justify-center animate-enter">
         <div className="w-full max-w-[1440px] h-[72px] rounded-full bg-[#15131D]/40 backdrop-blur-2xl border border-white/5 flex items-center justify-between px-10 shadow-2xl">
            
            <div className="flex items-center gap-10">
               <Link href="/" className="flex items-center gap-3 group">
                 <div className="w-8 h-8 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.6)] group-hover:scale-110 transition-transform">
                   <Zap size={16} fill="currentColor" />
                 </div>
                 <span className="font-display font-medium text-[20px] tracking-tight text-white group-hover:opacity-80 transition-opacity">Bazaar</span>
               </Link>

               <nav className="hidden md:flex items-center gap-8">
                  {["Marketplace", "Studio", "Protocol", "Docs"].map((item) => (
                    <Link key={item} href={`/${item.toLowerCase()}`} className="text-[14px] font-semibold text-white/50 hover:text-white transition-colors tracking-tight">
                      {item}
                    </Link>
                  ))}
               </nav>
            </div>

            <div className="flex items-center gap-4">
               <Link href="/dashboard" className="h-[44px] px-8 rounded-full bg-white text-black font-bold text-[14px] shadow-xl hover:scale-[1.03] transition-transform flex items-center justify-center">
                 Enter App
               </Link>
            </div>
         </div>
      </header>

      {/* HERO SECTION */}
      <main className="relative z-10 flex-1 flex flex-col pt-24 lg:pt-36">
         
         {/* Hero Text */}
         <section className="px-6 lg:px-12 text-center flex flex-col items-center">
            <div className="animate-enter stagger-1 mb-8 h-[32px] px-4 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 inline-flex items-center gap-2 text-[#C4B5FD] text-[12px] font-bold uppercase tracking-widest shadow-inner">
               <Bot size={14} className="animate-bounce"/> Decentralized Intelligence Protocol
            </div>
            
            <h1 className="animate-enter stagger-2 text-[56px] md:text-[88px] lg:text-[112px] font-display font-medium leading-[0.95] tracking-tighter mb-8 max-w-6xl text-white">
              The Sovereign <br/> Agent Economy.
            </h1>
            
            <p className="animate-enter stagger-3 text-[18px] md:text-[22px] font-medium text-white/50 max-w-3xl leading-relaxed mb-12">
               Build, own, and trade verifiable AI agents on the 0G Network. <br className="hidden md:block"/> 
               Truly autonomous intelligence, cryptographically secure.
            </p>

            <div className="animate-enter stagger-4 flex flex-wrap items-center justify-center gap-6 mb-24">
               <Link href="/dashboard" className="h-[64px] px-10 rounded-full bg-[#8B5CF6] text-white font-bold text-[16px] shadow-[0_12px_48px_rgba(139,92,246,0.3)] hover:scale-[1.05] transition-all flex items-center justify-center gap-2">
                 Join the Mesh <ArrowRight size={20} strokeWidth={3} />
               </Link>
               <Link href="/marketplace" className="h-[64px] px-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white font-bold text-[16px] hover:bg-white/10 transition-all flex items-center justify-center">
                 Explore Logicmarket
               </Link>
            </div>

            {/* INTERACTIVE GRAPHIC MESH PREVIEW */}
            <div className="animate-enter stagger-5 relative w-full max-w-[1200px] aspect-[16/9] mb-32 group origin-bottom scale-90 md:scale-100 transition-transform duration-1000">
               {/* Central glowing core */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#8B5CF6] rounded-full blur-[100px] opacity-40 animate-pulse"></div>
               
               {/* Floating elements */}
               {[
                 { id: 1, x: '20%', y: '30%', icon: Cpu, label: "TDX Node", color: "#8B5CF6" },
                 { id: 2, x: '80%', y: '40%', icon: Shield, label: "Proof Aggregator", color: "#10B981" },
                 { id: 3, x: '50%', y: '15%', icon: Activity, label: "Logic Studio", color: "#3B82F6" },
                 { id: 4, x: '35%', y: '75%', icon: Bot, label: "AI Sovereign", color: "#F59E0B" },
                 { id: 5, x: '65%', y: '80%', icon: Zap, label: "0G Network", color: "#FFFFFF" },
               ].map((node) => (
                 <div 
                   key={node.id}
                   className="absolute h-[88px] px-6 rounded-[24px] bg-[#1C1826]/80 backdrop-blur-2xl border border-white/10 shadow-2xl flex items-center gap-4 animate-enter transition-all group-hover:scale-110 cursor-pointer"
                   style={{ 
                     left: node.x, 
                     top: node.y, 
                     animationDelay: `${node.id * 500}ms`,
                     boxShadow: `0 8px 32px rgba(0,0,0,0.5), inset 0 1px 2px ${node.color}20` 
                   }}
                 >
                    <div className="w-10 h-10 rounded-full bg-black/50 border border-white/5 flex items-center justify-center" style={{ color: node.color }}>
                       <node.icon size={20} strokeWidth={2.5}/>
                    </div>
                    <div className="text-left">
                       <div className="text-[14px] font-bold text-white leading-none mb-1">{node.label}</div>
                       <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Sovereign Node</div>
                    </div>
                 </div>
               ))}

               {/* SVG Connecting Lines (Decoratory) */}
               <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]" fill="none">
                 <path d="M 20 30 L 50 15 L 80 40 L 65 80 L 35 75 Z" stroke="white" strokeWidth="1" strokeDasharray="4 8" />
                 <path d="M 50 15 L 65 80" stroke="white" strokeWidth="1" />
                 <path d="M 20 30 L 35 75" stroke="white" strokeWidth="1" />
                  <path d="M 35 75 L 80 40" stroke="white" strokeWidth="1" />
               </svg>
            </div>
         </section>

         {/* FEATURE CARDS (GLASSMORPHYIC) */}
         <section className="px-6 lg:px-12 pb-32 max-w-[1440px] mx-auto w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
               {[
                 { title: "Verifiable Computation", desc: "Execute AI logic inside secure TEE enclaves. Mathematically proven sovereignty.", icon: Shield },
                 { title: "Deterministic Autonomy", desc: "Agents that think and act independently based on verifiable on-chain triggers.", icon: Zap },
                 { title: "Logic Marketplace", desc: "The first global economy for buying, selling, and renting modular agent logic.", icon: Cpu },
               ].map((feat, i) => (
                 <div key={i} className="bg-[#1C1826]/40 backdrop-blur-3xl border border-white/5 rounded-[40px] p-10 shadow-2xl hover:bg-[#1C1826]/60 transition-colors animate-enter" style={{ animationDelay: `${(i+6) * 100}ms` }}>
                    <div className="w-14 h-14 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center mb-8 text-[#8B5CF6] shadow-inner">
                       <feat.icon size={28} strokeWidth={2.5}/>
                    </div>
                    <h3 className="text-[24px] font-display font-medium mb-4 text-white">{feat.title}</h3>
                    <p className="text-[16px] font-medium text-white/40 leading-relaxed">{feat.desc}</p>
                 </div>
               ))}
            </div>
         </section>

      </main>

      {/* FOOTER */}
      <footer className="relative z-10 px-6 lg:px-24 py-20 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-10">
         <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shadow-lg">
             <Zap size={20} fill="currentColor" />
           </div>
           <span className="font-display font-medium text-[24px] tracking-tight text-white">Bazaar Protocol</span>
         </div>
         <div className="flex items-center gap-10 text-[14px] font-semibold text-white/40">
            <Link href="#" className="hover:text-white transition-colors">Documentation</Link>
            <Link href="#" className="hover:text-white transition-colors">Governance</Link>
            <Link href="#" className="hover:text-white transition-colors">API Keys</Link>
            <Link href="#" className="hover:text-white transition-colors">X (Twitter)</Link>
         </div>
         <div className="text-[14px] font-medium text-white/20">
           © 2026 OG Labs. All rights reserved.
         </div>
      </footer>

    </div>
  );
}
