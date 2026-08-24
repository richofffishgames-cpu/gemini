/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Cpu, Wifi, WifiOff, AlertTriangle, CheckCircle2, RefreshCw, Shield } from 'lucide-react';
import { SwarmNodeInfo } from '../types';

interface NodeStatusDashboardCardProps {
  nodes: SwarmNodeInfo[];
}

type NodeStatus = 'connected' | 'syncing' | 'degraded' | 'disconnected';

interface ExtendedNodeInfo extends SwarmNodeInfo {
  status: NodeStatus;
  latencyMs: number;
  lastProofHash: string;
}

export const NodeStatusDashboardCard: React.FC<NodeStatusDashboardCardProps> = ({ nodes }) => {
  const [swarmNodes, setSwarmNodes] = useState<ExtendedNodeInfo[]>([]);
  const [selectedNode, setSelectedNode] = useState<ExtendedNodeInfo | null>(null);

  useEffect(() => {
    // Initialize nodes with connection status
    const initial: ExtendedNodeInfo[] = nodes.map((n, idx) => ({
      ...n,
      status: idx === 2 ? 'degraded' : idx === 4 ? 'syncing' : 'connected',
      latencyMs: Math.floor(Math.random() * 25) + 12,
      lastProofHash: Math.random().toString(16).substring(2, 10),
    }));
    setSwarmNodes(initial);
    if (initial.length > 0) {
      setSelectedNode(initial[0]);
    }
  }, [nodes]);

  // Periodically simulate small status fluctuations for live dashboard feel
  useEffect(() => {
    const interval = setInterval(() => {
      setSwarmNodes((prev) =>
        prev.map((node) => {
          const rand = Math.random();
          let newStatus = node.status;
          if (rand < 0.05) {
            const statuses: NodeStatus[] = ['connected', 'syncing', 'degraded'];
            newStatus = statuses[Math.floor(Math.random() * statuses.length)];
          }
          return {
            ...node,
            status: newStatus,
            latencyMs: Math.max(10, Math.min(80, node.latencyMs + Math.floor(Math.random() * 7 - 3))),
          };
        })
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getStatusBadgeConfig = (status: NodeStatus) => {
    switch (status) {
      case 'connected':
        return {
          bg: 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400',
          dot: 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]',
          label: 'Connected',
          icon: <CheckCircle2 className="w-3 h-3 text-emerald-400" />
        };
      case 'syncing':
        return {
          bg: 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400',
          dot: 'bg-cyan-400 animate-ping',
          label: 'Syncing',
          icon: <RefreshCw className="w-3 h-3 text-cyan-400 animate-spin" />
        };
      case 'degraded':
        return {
          bg: 'bg-amber-500/10 border-amber-500/40 text-amber-400',
          dot: 'bg-amber-400',
          label: 'Degraded',
          icon: <AlertTriangle className="w-3 h-3 text-amber-400" />
        };
      case 'disconnected':
        return {
          bg: 'bg-rose-500/10 border-rose-500/40 text-rose-400',
          dot: 'bg-rose-500',
          label: 'Offline',
          icon: <WifiOff className="w-3 h-3 text-rose-400" />
        };
    }
  };

  const toggleNodeStatus = (nodeId: string) => {
    setSwarmNodes((prev) =>
      prev.map((n) => {
        if (n.nodeId === nodeId) {
          const cycle: NodeStatus[] = ['connected', 'syncing', 'degraded', 'disconnected'];
          const nextIdx = (cycle.indexOf(n.status) + 1) % cycle.length;
          const updated = { ...n, status: cycle[nextIdx] };
          if (selectedNode?.nodeId === nodeId) {
            setSelectedNode(updated);
          }
          return updated;
        }
        return n;
      })
    );
  };

  return (
    <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" /> Epistemic Node Status Dashboard
        </h3>
        <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-800/60">
          {swarmNodes.filter(n => n.status === 'connected').size || swarmNodes.filter(n => n.status === 'connected').length} / {swarmNodes.length} Online
        </span>
      </div>

      {/* Grid of Small Badges representing each epistemic node */}
      <div className="my-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {swarmNodes.map((node) => {
          const cfg = getStatusBadgeConfig(node.status);
          const isSelected = selectedNode?.nodeId === node.nodeId;
          return (
            <button
              key={node.nodeId}
              onClick={() => {
                setSelectedNode(node);
                toggleNodeStatus(node.nodeId);
              }}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                isSelected 
                  ? 'bg-[#121216] border-cyan-500/60 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500/30' 
                  : 'bg-[#050505] border-zinc-800/80 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <span className="text-xs font-mono font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {node.nodeId}
                </span>
                <span className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`}></span>
              </div>

              <div className="flex items-center justify-between mt-1">
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono border ${cfg.bg}`}>
                  {cfg.icon}
                  {cfg.label}
                </span>
                <span className="text-[10px] font-mono text-zinc-500">
                  {node.latencyMs}ms
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Node Details Box */}
      {selectedNode && (
        <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3.5 space-y-2 mt-2">
          <div className="flex items-center justify-between text-xs font-mono border-b border-zinc-800 pb-2">
            <span className="text-white font-bold flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-purple-400" /> Inspecting: {selectedNode.nodeId}
            </span>
            <span className="text-cyan-400">
              Weight: {selectedNode.consensusWeight || 0.85}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-zinc-400">
            <div>
              <span className="text-zinc-600 block">Verification:</span>
              <strong className="text-emerald-400">{(selectedNode.verificationStrength * 100).toFixed(0)}%</strong>
            </div>
            <div>
              <span className="text-zinc-600 block">Causal Depth:</span>
              <strong className="text-white">{selectedNode.causalHistoryDepth} hops</strong>
            </div>
            <div>
              <span className="text-zinc-600 block">Proof Hash:</span>
              <strong className="text-purple-300">#{selectedNode.lastProofHash}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
