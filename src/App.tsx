/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ActiveTab, CircuitBreakerState } from './types';
import { Navbar } from './components/Navbar';
import { Pillar1View } from './components/Pillar1View';
import { Pillar2View } from './components/Pillar2View';
import { Pillar3View } from './components/Pillar3View';
import { AiChatView } from './components/AiChatView';
import { AuditView } from './components/AuditView';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('chat');
  const [circuitState] = useState<CircuitBreakerState>('CLOSED');
  const [convergenceAchieved] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] font-sans flex flex-col selection:bg-cyan-500 selection:text-black">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        circuitState={circuitState}
        convergenceAchieved={convergenceAchieved}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'pillar1' && <Pillar1View />}
        {activeTab === 'pillar2' && <Pillar2View />}
        {activeTab === 'pillar3' && <Pillar3View />}
        {activeTab === 'chat' && <AiChatView />}
        {activeTab === 'audit' && <AuditView />}
      </main>

      <footer className="bg-[#080808] border-t border-zinc-800/80 py-4 text-center text-xs text-zinc-500">
        Hybrid AGI Verifiable Reasoning Engine (VRE) & Epistemic Swarm Control Center &bull; Bento Grid Edition
      </footer>
    </div>
  );
}

