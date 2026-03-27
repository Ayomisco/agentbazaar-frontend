"use client";

import { useState, useCallback, useRef } from "react";
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import DashboardLayout from "@/components/DashboardLayout";
import { Play, Save, Settings, Package, Zap, Database, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { nodeTypes } from "@/components/CustomNode";

const initialNodes = [
  { id: "1", type: "trigger", position: { x: 50, y: 150 }, data: { label: "Schedule Trigger (Every 1h)" } },
  { id: "2", type: "logic", position: { x: 350, y: 150 }, data: { label: "Condition Check (Liquidity > 5%)" } },
];

const initialEdges: Edge[] = [{ id: "e1-2", source: "1", target: "2", animated: true, style: { stroke: 'var(--color-border-strong)', strokeWidth: 2 } }];

export default function StudioBuilder() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const reactFlowWrapper = useRef(null);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge({ ...params, animated: true, style: { stroke: '#8B5CF6', strokeWidth: 2 } } as Edge, eds)),
    [setEdges]
  );

  return (
    <DashboardLayout className="!p-0 !max-w-none">
      <div className="flex flex-col h-[calc(100vh-72px)] animate-enter">
        
        {/* Horizontal Builder Header (Alverse Style) */}
        <div className="h-[72px] md:h-[88px] w-full border-b border-[var(--color-border-strong)] bg-[var(--color-surface-card)]/50 backdrop-blur-md px-4 md:px-8 flex items-center justify-between z-30 shrink-0">
           <div className="flex items-center gap-3 md:gap-6 min-w-0">
              <Link href="/studio" className="w-[36px] h-[36px] md:w-[44px] md:h-[44px] rounded-full border border-[var(--color-border-strong)] flex items-center justify-center hover:bg-[var(--color-surface-hover)] transition-colors text-[var(--color-brand)] shrink-0">
                <ChevronLeft size={18} md:size={20} />
              </Link>
              <div className="min-w-0">
                <h2 className="text-[16px] md:text-[20px] font-display font-medium text-[var(--color-brand)] leading-tight truncate">DeFi Arbitrage Logic</h2>
                <div className="flex items-center gap-2 mt-0.5 md:mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></div>
                  <span className="text-[9px] md:text-[11px] font-bold text-[var(--color-brand-light)] uppercase tracking-widest opacity-60">Verified Enclosure</span>
                </div>
              </div>
           </div>

           <div className="flex items-center gap-2 md:gap-4 shrink-0">
              <button className="h-[36px] md:h-[44px] w-[36px] md:w-auto px-0 md:px-6 rounded-full border border-[var(--color-border-strong)] text-[14px] font-semibold text-[var(--color-brand)] hover:bg-[var(--color-surface-hover)] transition-colors flex items-center justify-center gap-2" title="Configure TEE">
                <Settings size={18} strokeWidth={2.5} /> <span className="hidden lg:inline">Configure TEE</span>
              </button>
              <button className="h-[36px] md:h-[44px] px-4 md:px-6 rounded-full bg-[var(--color-brand)] text-[var(--color-surface-bg)] text-[13px] md:text-[14px] font-bold shadow-xl hover:scale-105 transition-transform flex items-center gap-2">
                <Save size={16} md:size={18} strokeWidth={2.5} /> <span className="hidden sm:inline">Compile Logic</span><span className="sm:hidden">Compile</span>
              </button>
              <div className="w-[1px] h-6 md:h-8 bg-[var(--color-border-strong)] mx-1 md:mx-2 hidden sm:block"></div>
              <button className="h-[36px] md:h-[44px] w-[36px] md:w-auto px-0 md:px-6 rounded-full border border-[#10B981]/30 text-[#10B981] bg-[#10B981]/10 text-[14px] font-bold hover:bg-[#10B981]/20 transition-all flex items-center justify-center gap-2" title="Dry-Run">
                <Play size={16} md:size={18} strokeWidth={3} /> <span className="hidden lg:inline">Dry-Run</span>
              </button>
           </div>
        </div>

        <div className="flex-1 flex overflow-hidden relative">
           
           {/* Floating Palette Overlay (Horizontal Pill Style for Logic Nodes) */}
           <div className="absolute top-4 md:top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 md:gap-4 bg-[var(--color-surface-card)]/80 backdrop-blur-2xl border border-[var(--color-border-strong)] p-1.5 md:p-2.5 rounded-full shadow-2xl animate-enter stagger-1 max-w-[90vw] md:max-w-none">
              <div className="flex items-center gap-2 px-4 md:px-6 py-1.5 md:py-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-bg)]/50 cursor-grab hover:bg-[var(--color-surface-hover)] transition-all shrink-0">
                <Zap size={16} md:size={18} className="text-[#F59E0B]" strokeWidth={2.5} />
                <span className="text-[12px] md:text-[13px] font-bold text-[var(--color-brand)] tracking-tight">Trigger</span>
              </div>
              <div className="flex items-center gap-2 px-4 md:px-6 py-1.5 md:py-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-bg)]/50 cursor-grab hover:bg-[var(--color-surface-hover)] transition-all shrink-0">
                <Database size={16} md:size={18} className="text-[#8B5CF6]" strokeWidth={2.5} />
                <span className="text-[12px] md:text-[13px] font-bold text-[var(--color-brand)] tracking-tight">Enclosure</span>
              </div>
              <div className="w-[1px] h-5 md:h-6 bg-[var(--color-border-strong)] mx-1 shrink-0"></div>
              <Link href="/marketplace" className="h-[32px] md:h-[36px] px-4 md:px-5 rounded-full bg-[#8B5CF6] text-white flex items-center gap-2 text-[11px] md:text-[12px] font-bold hover:opacity-90 transition-opacity shrink-0">
                <Package size={14} md:size={16} /> <span className="hidden xs:inline">Marketplace</span>
              </Link>
           </div>

           {/* Canvas Environment */}
           <div className="flex-1 relative z-10" ref={reactFlowWrapper}>
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                nodeTypes={nodeTypes}
                fitView
                style={{ backgroundColor: "var(--color-surface-bg)" }}
              >
                <Background gap={32} size={2} color="var(--color-border-strong)" variant={"dots" as any} />
                <Controls className="!bg-[var(--color-surface-card)] !border-[var(--color-border-strong)] !shadow-2xl !rounded-[16px] !overflow-hidden !m-4 md:m-8 !p-1 scale-90 md:scale-110" position="bottom-right"/>
                <MiniMap 
                  className="!hidden md:!block !bottom-8 !left-8 !bg-[var(--color-surface-card)] !border-[var(--color-border-strong)] !shadow-2xl !rounded-[24px] !overflow-hidden !opacity-90 hover:!opacity-100 transition-opacity" 
                  nodeColor={(n) => {
                    if (n.type === 'trigger') return '#F59E0B';
                    if (n.type === 'logic') return '#8B5CF6';
                    return '#9A9AA4';
                  }} 
                  maskColor="rgba(0,0,0,0.4)"
                />
              </ReactFlow>
           </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
