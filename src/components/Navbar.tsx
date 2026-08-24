/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ActiveTab, CircuitBreakerState } from '../types';
import { Cpu, ShieldCheck, Network, MessageSquare, Activity, CheckCircle2, AlertTriangle } from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  circuitState: CircuitBreakerState;
  convergenceAchieved: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  circuitState,
  convergenceAchieved,
}) => {
  return (
    <header className="bg-[#0a0a0a]/90 backdrop-blur-md border-b border-zinc-800/80 sticky top-0 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/10 border border-cyan-500/30">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                Hybrid AGI <span className="text-cyan-400 font-mono text-[11px] px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-800/80">VRE v3.2</span>
              </h1>
              <p className="text-[11px] text-zinc-400 hidden sm:block">Symbol-Neural Feedback Loop & Epistemic Swarm Control</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex space-x-1 sm:space-x-2">
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'chat'
                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30 shadow-inner'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/80'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              AI Copilot
            </button>

            <button
              onClick={() => setActiveTab('pillar1')}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'pillar1'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-inner'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/80'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span className="hidden md:inline">Pillar 1:</span> Symbol-Neural
            </button>

            <button
              onClick={() => setActiveTab('pillar2')}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'pillar2'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-inner'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/80'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden md:inline">Pillar 2:</span> Recompilation
            </button>

            <button
              onClick={() => setActiveTab('pillar3')}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'pillar3'
                  ? 'bg-purple-500/10 text-purple-400 border border-purple-500/30 shadow-inner'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/80'
              }`}
            >
              <Network className="w-4 h-4" />
              <span className="hidden md:inline">Pillar 3:</span> Swarm
            </button>

            <button
              onClick={() => setActiveTab('audit')}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'audit'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30 shadow-inner'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/80'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Full Audit
            </button>
          </nav>

          {/* System Status Badges */}
          <div className="hidden lg:flex items-center space-x-2.5 text-xs font-mono">
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${
              circuitState === 'CLOSED' ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/60' :
              circuitState === 'HALF_OPEN' ? 'bg-amber-950/40 text-amber-400 border-amber-800/60' :
              'bg-rose-950/40 text-rose-400 border-rose-800/60'
            }`}>
              {circuitState === 'CLOSED' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
              <span>CB: {circuitState}</span>
            </div>

            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${
              convergenceAchieved ? 'bg-purple-950/40 text-purple-400 border-purple-800/60' : 'bg-zinc-900 text-zinc-400 border-zinc-800'
            }`}>
              <Network className="w-3.5 h-3.5" />
              <span>Swarm: {convergenceAchieved ? 'Converged' : 'Standby'}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

