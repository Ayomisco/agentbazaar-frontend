import { Handle, Position } from "@xyflow/react";
import { Activity, Clock, Database, Globe, Layers, Link as LinkIcon, Settings, Zap, Shield } from "lucide-react";

export function LogicNode({ data }: { data: { label: string } }) {
  return (
    <div className="bg-[var(--color-surface-card)] px-6 py-5 rounded-[24px] border border-[var(--color-border-strong)] shadow-2xl min-w-[240px] group transition-all hover:border-[#8B5CF6]/50">
      <Handle type="target" position={Position.Left} className="!w-4 !h-4 !border-4 !rounded-full !shadow-xl !-left-2 !transition-all group-hover:!scale-125" style={{ backgroundColor: "#8B5CF6", borderColor: "var(--color-surface-bg)" }} />
      <div className="flex items-center gap-4 mb-4">
         <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/20 shadow-inner">
             <Shield size={20} strokeWidth={2.5}/>
         </div>
         <div>
            <div className="font-display font-semibold text-[15px] tracking-tight text-[var(--color-brand)] leading-tight">{data.label}</div>
            <div className="text-[11px] font-bold text-[#8B5CF6] uppercase tracking-widest mt-0.5 opacity-80">Enclosure Flow</div>
         </div>
      </div>
      <div className="text-[12px] font-medium leading-relaxed text-[var(--color-brand-light)] opacity-70">Verifiable branching logic execution block.</div>
      <Handle type="source" position={Position.Right} className="!w-4 !h-4 !border-4 !rounded-full !shadow-xl !-right-2 !transition-all group-hover:!scale-125" style={{ backgroundColor: "var(--color-border-strong)", borderColor: "var(--color-surface-bg)" }} />
    </div>
  );
}

export function TriggerNode({ data }: { data: { label: string } }) {
  return (
    <div className="bg-[var(--color-surface-card)] px-6 py-5 rounded-[24px] border border-[var(--color-border-strong)] shadow-2xl min-w-[240px] group transition-all hover:border-[#F59E0B]/50">
      <div className="flex items-center gap-4 mb-4">
         <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/20 shadow-inner">
             <Zap size={20} strokeWidth={2.5} />
         </div>
         <div>
            <div className="font-display font-semibold text-[16px] tracking-tight text-[var(--color-brand)] leading-tight">{data.label}</div>
            <div className="text-[11px] font-bold text-[#F59E0B] uppercase tracking-widest mt-0.5 opacity-80">Entry Vector</div>
         </div>
      </div>
      <div className="text-[12px] font-medium leading-relaxed text-[var(--color-brand-light)] opacity-70">Initialize mesh execution sequence.</div>
      <Handle type="source" position={Position.Right} className="!w-4 !h-4 !border-4 !rounded-full !shadow-xl !-right-2 !transition-all group-hover:!scale-125" style={{ backgroundColor: "#F59E0B", borderColor: "var(--color-surface-bg)" }} />
    </div>
  );
}

export function IntegrationNode({ data }: { data: { label: string } }) {
  return (
    <div className="bg-[var(--color-surface-card)] px-6 py-5 rounded-[24px] border border-[var(--color-border-strong)] shadow-2xl min-w-[240px] group transition-all hover:border-[#10B981]/50">
      <Handle type="target" position={Position.Left} className="!w-4 !h-4 !border-4 !rounded-full !shadow-xl !-left-2 !transition-all group-hover:!scale-125" style={{ backgroundColor: "#10B981", borderColor: "var(--color-surface-bg)" }} />
      <div className="flex items-center gap-4 mb-4">
         <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20 shadow-inner">
             <Globe size={20} strokeWidth={2.5} />
         </div>
         <div>
            <div className="font-display font-semibold text-[15px] tracking-tight text-[var(--color-brand)] leading-tight">{data.label}</div>
            <div className="text-[11px] font-bold text-[#10B981] uppercase tracking-widest mt-0.5 opacity-80">External Sync</div>
         </div>
      </div>
      <div className="text-[12px] font-medium leading-relaxed text-[var(--color-brand-light)] opacity-70">Synchronize data with off-mesh oracles.</div>
      <Handle type="source" position={Position.Right} className="!w-4 !h-4 !border-4 !rounded-full !shadow-xl !-right-2 !transition-all group-hover:!scale-125" style={{ backgroundColor: "var(--color-border-strong)", borderColor: "var(--color-surface-bg)" }} />
    </div>
  );
}

export const nodeTypes = {
  logic: LogicNode,
  trigger: TriggerNode,
  integration: IntegrationNode,
};
