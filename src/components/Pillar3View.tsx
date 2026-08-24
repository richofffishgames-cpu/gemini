/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SwarmNodeInfo, ConsensusRoundRecord, SwarmMetrics } from '../types';
import { Network, Shield, Cpu, RefreshCw, CheckCircle2, Award, Users, ArrowRight, Zap } from 'lucide-react';
import { SystemTelemetryCard } from './SystemTelemetryCard';
import { NodeStatusDashboardCard } from './NodeStatusDashboardCard';

export const Pillar3View: React.FC = () => {
  const [numNodes, setNumNodes] = useState<number>(5);
  const [topic, setTopic] = useState<string>("Hybrid AGI Epistemic Grounding");
  const [quorumThreshold, setQuorumThreshold] = useState<number>(0.67);
  const [running, setRunning] = useState<boolean>(false);

  const [nodes, setNodes] = useState<SwarmNodeInfo[]>([
    { nodeId: 'swarm_node_0', nodeIndex: 142, verificationStrength: 0.92, causalHistoryDepth: 4, uptimeScore: 0.99, beliefState: { 'finding_0': true, 'verified_grounding': true }, roundParticipations: 3, consensusWeight: 0.88 },
    { nodeId: 'swarm_node_1', nodeIndex: 881, verificationStrength: 0.88, causalHistoryDepth: 3, uptimeScore: 0.97, beliefState: { 'finding_0': true, 'verified_grounding': true }, roundParticipations: 3, consensusWeight: 0.82 },
    { nodeId: 'swarm_node_2', nodeIndex: 329, verificationStrength: 0.85, causalHistoryDepth: 3, uptimeScore: 0.98, beliefState: { 'finding_0': false, 'verified_grounding': true }, roundParticipations: 3, consensusWeight: 0.79 },
    { nodeId: 'swarm_node_3', nodeIndex: 512, verificationStrength: 0.90, causalHistoryDepth: 5, uptimeScore: 0.99, beliefState: { 'finding_0': true, 'verified_grounding': true }, roundParticipations: 3, consensusWeight: 0.86 },
    { nodeId: 'swarm_node_4', nodeIndex: 764, verificationStrength: 0.87, causalHistoryDepth: 2, uptimeScore: 0.96, beliefState: { 'finding_0': true, 'verified_grounding': false }, roundParticipations: 3, consensusWeight: 0.78 }
  ]);

  const [rounds, setRounds] = useState<ConsensusRoundRecord[]>([
    { round: 1, timestamp: Date.now() - 2000, nodeCount: 5, broadcasts: 5, votesCast: 5, yesWeight: 0.82, totalWeight: 1.0, quorumMet: true, convergenceAchieved: true, timeMs: 48 }
  ]);

  const [metrics, setMetrics] = useState<SwarmMetrics>({
    nodeCount: 5,
    averageVerificationStrength: 0.884,
    averageCausalHistoryDepth: 3.4,
    averageUptimeScore: 0.978,
    averageParticipations: 3,
    weightGiniIndex: 0.042,
    currentRound: 1,
    convergenceAchieved: true,
    convergenceRound: 1,
    globalBelief: { 'verified_grounding': true, 'consensus': 'achieved' }
  });

  const handleRunConsensus = async () => {
    setRunning(true);
    try {
      const res = await fetch('/api/vre/consensus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, numNodes, quorum: quorumThreshold })
      });
      const data = await res.json();
      if (data.history) {
        setRounds(data.history);
        setMetrics(data.swarmMetrics);
      }
    } catch (err) {
      console.error("Consensus simulation error:", err);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner / Bento Hero Card */}
      <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-purple-400 text-xs font-mono mb-2 uppercase tracking-wider">
              <Network className="w-4 h-4" /> Pillar 3 Architecture
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Distributed Epistemic Swarm Consensus</h2>
            <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
              Multi-agent decentralized proof negotiation with cryptographic Ed25519 signatures, weighted voting proportional to verification strength, and quorum convergence.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-mono bg-purple-500/10 text-purple-400 border border-purple-500/30">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" /> Quorum Met ({quorumThreshold * 100}%)
            </span>
          </div>
        </div>

        {/* Configuration Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-4 relative z-10">
          <div className="flex items-center gap-2 bg-[#050505] border border-zinc-800/80 rounded-xl px-3.5 py-2.5 flex-1 min-w-[240px]">
            <span className="text-xs text-zinc-500 font-mono">Topic:</span>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="bg-transparent text-xs text-white focus:outline-none flex-1 font-mono"
            />
          </div>

          <div className="flex items-center gap-2 bg-[#050505] border border-zinc-800/80 rounded-xl px-3.5 py-2.5">
            <span className="text-xs text-zinc-500 font-mono">Nodes:</span>
            <select
              value={numNodes}
              onChange={(e) => setNumNodes(Number(e.target.value))}
              className="bg-transparent text-xs text-white focus:outline-none font-mono cursor-pointer"
            >
              <option value={3} className="bg-[#0c0c0f]">3 Nodes</option>
              <option value={5} className="bg-[#0c0c0f]">5 Nodes</option>
              <option value={8} className="bg-[#0c0c0f]">8 Nodes</option>
              <option value={12} className="bg-[#0c0c0f]">12 Nodes</option>
            </select>
          </div>

          <button
            onClick={handleRunConsensus}
            disabled={running}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-purple-600 hover:bg-purple-500 active:bg-purple-700 text-white font-medium text-xs rounded-xl shadow-lg shadow-purple-600/20 transition-all disabled:opacity-50 cursor-pointer"
          >
            {running ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Network className="w-4 h-4" />}
            Run Swarm Consensus
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Swarm Metrics & Global Belief */}
        <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl p-5 shadow-xl space-y-4 flex flex-col">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-purple-400" /> Swarm Epistemic State
            </h3>
            <span className="text-xs font-mono text-purple-400 bg-purple-950/60 px-2.5 py-1 rounded-lg border border-purple-800/60">
              Gini: {metrics.weightGiniIndex}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3.5">
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Active Nodes</div>
              <div className="text-xl font-bold font-mono text-white mt-1">{metrics.nodeCount}</div>
            </div>
            <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3.5">
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Avg Verification</div>
              <div className="text-xl font-bold font-mono text-emerald-400 mt-1">{(metrics.averageVerificationStrength * 100).toFixed(1)}%</div>
            </div>
          </div>

          <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3.5 space-y-2">
            <div className="text-xs font-semibold text-zinc-300 font-mono">Global Consensus Belief</div>
            <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-lg p-2.5 font-mono text-xs text-purple-300 overflow-x-auto">
              {JSON.stringify(metrics.globalBelief, null, 2)}
            </div>
          </div>

          <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3.5 space-y-2 text-xs font-mono">
            <div className="flex justify-between text-zinc-400">
              <span>Convergence Round:</span>
              <strong className="text-white">Round {metrics.convergenceRound || 1}</strong>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Avg Causal History Depth:</span>
              <strong className="text-white">{metrics.averageCausalHistoryDepth} hops</strong>
            </div>
          </div>
        </div>

        {/* Node Topology */}
        <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl p-5 shadow-xl space-y-4 flex flex-col">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-400" /> Node Topology & Weights
            </h3>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-800/60">
              Ed25519 Verified
            </span>
          </div>

          <div className="space-y-2.5 overflow-y-auto max-h-[350px] pr-1">
            {nodes.slice(0, numNodes).map((node, idx) => (
              <div key={idx} className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]"></span>
                    {node.nodeId}
                  </div>
                  <div className="text-[10px] text-zinc-500 font-mono mt-0.5">
                    Strength: {(node.verificationStrength * 100).toFixed(0)}% | Depth: {node.causalHistoryDepth}
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-xs text-purple-400 font-bold">Wt: {node.consensusWeight}</div>
                  <div className="text-[10px] text-zinc-500">Uptime: {(node.uptimeScore * 100).toFixed(0)}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Round History & Timeline */}
        <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl p-5 shadow-xl space-y-4 flex flex-col">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-emerald-400" /> Consensus Round Timeline
            </h3>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-800/60">
              Quorum Met
            </span>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[350px] pr-1">
            {rounds.map((r, idx) => (
              <div key={idx} className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white font-bold">Round {r.round}</span>
                  <span className="text-emerald-400 font-bold">{(r.yesWeight * 100).toFixed(0)}% Yes Weight</span>
                </div>
                <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
                  <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full rounded-full" style={{ width: `${r.yesWeight * 100}%` }}></div>
                </div>
                <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                  <span>Broadcasts: {r.broadcasts}/{r.nodeCount}</span>
                  <span>Latency: {r.timeMs}ms</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Telemetry Bento Card */}
      <SystemTelemetryCard />

      {/* Node Status Dashboard Card */}
      <NodeStatusDashboardCard nodes={nodes} />
    </div>
  );
};

