/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CircuitBreakerState, PatchRecord, TestSuiteResult } from '../types';
import { ShieldCheck, AlertTriangle, CheckCircle2, RefreshCw, Terminal, Wrench, Play, RotateCcw } from 'lucide-react';

export const Pillar2View: React.FC = () => {
  const [circuitState, setCircuitState] = useState<CircuitBreakerState>('CLOSED');
  const [failureCount, setFailureCount] = useState<number>(0);
  const [selectedComponent, setSelectedComponent] = useState<string>('bijective_verifier');
  const [lastPatch, setLastPatch] = useState<PatchRecord | null>({
    patchId: 'patch_1724500123',
    component: 'bijective_verifier',
    rootCauseType: 'verification_failure',
    oldString: 'def verify(text): return True',
    newString: 'def verify(text): return check_deterministic(text) and check_preimage(text)',
    validationStatus: 'passed',
    timestamp: Date.now()
  });

  const [testResult, setTestResult] = useState<TestSuiteResult>({
    total: 3,
    passed: 3,
    failed: 0,
    errors: 0,
    passRate: 1.0,
    individualResults: [
      { index: 0, test: 'Determinism: same text twice -> same buckets', passed: true, output: 'determinism=ok', latencyMs: 12 },
      { index: 1, test: 'Inverse preimage feasibility check', passed: true, output: 'valid=true', latencyMs: 18 },
      { index: 2, test: 'Linear attention stability (no NaN)', passed: true, output: 'shape=(3,64), no_nan=true', latencyMs: 24 }
    ]
  });

  const [simulating, setSimulating] = useState<boolean>(false);
  const [logs, setLogs] = useState<string[]>([
    '[INIT] Safety circuit breaker initialized in CLOSED state.',
    '[MONITOR] VRE pipeline operating within nominal latency thresholds (<50ms).'
  ]);

  const handleSimulateError = () => {
    setSimulating(true);
    setLogs(prev => [`[ERROR] Anomaly detected in component: ${selectedComponent}`, ...prev]);
    setTimeout(() => {
      const newFailures = failureCount + 1;
      setFailureCount(newFailures);
      if (newFailures >= 3) {
        setCircuitState('OPEN');
        setLogs(prev => [`[CIRCUIT BREAKER] State transitioned to OPEN after ${newFailures} failures.`, ...prev]);
      } else {
        setLogs(prev => [`[WARNING] Failure count: ${newFailures}/3 before circuit trip.`, ...prev]);
      }
      setSimulating(false);
    }, 400);
  };

  const handleTriggerRecompilation = () => {
    setSimulating(true);
    setLogs(prev => [`[RECOMPILE] Triggering autonomous patch generation for ${selectedComponent}...`, ...prev]);
    setTimeout(() => {
      setCircuitState('HALF_OPEN');
      setLogs(prev => [`[CIRCUIT BREAKER] State transitioned to HALF_OPEN. Executing test suite...`, ...prev]);
      setTimeout(() => {
        setCircuitState('CLOSED');
        setFailureCount(0);
        setLastPatch({
          patchId: `patch_${Math.floor(Date.now() / 1000)}`,
          component: selectedComponent,
          rootCauseType: 'semantic_projection_failure',
          oldString: 'bucket = val % 5',
          newString: 'bucket = (digitSum % 5 + position) % 5',
          validationStatus: 'passed',
          timestamp: Date.now()
        });
        setTestResult({
          total: 3,
          passed: 3,
          failed: 0,
          errors: 0,
          passRate: 1.0,
          individualResults: [
            { index: 0, test: `Targeted patch for ${selectedComponent} applied`, passed: true, output: 'patch_verified=true', latencyMs: 15 },
            { index: 1, test: 'Test suite validation (100% pass)', passed: true, output: 'pass_rate=100%', latencyMs: 22 },
            { index: 2, test: 'Circuit breaker reset to CLOSED', passed: true, output: 'state=CLOSED', latencyMs: 8 }
          ]
        });
        setLogs(prev => [`[SUCCESS] Autonomous self-recompilation successful. Circuit breaker reset to CLOSED.`, ...prev]);
        setSimulating(false);
      }, 500);
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner / Bento Hero Card */}
      <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono mb-2 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" /> Pillar 2 Architecture
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Autonomous Self-Recompilation & Circuit Breaker</h2>
            <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
              Safety circuit-breaker protocol with CLOSED/OPEN/HALF_OPEN states, root cause analysis, targeted patch generation, and zero-downtime component hot-swapping.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-mono font-bold border ${
              circuitState === 'CLOSED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
              circuitState === 'HALF_OPEN' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
              'bg-rose-500/10 text-rose-400 border-rose-500/30'
            }`}>
              {circuitState === 'CLOSED' ? <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" /> : <AlertTriangle className="w-3.5 h-3.5 mr-1.5" />}
              Circuit Breaker: {circuitState}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-3 relative z-10">
          <div className="flex items-center gap-2 bg-[#050505] border border-zinc-800 rounded-xl px-3 py-2">
            <span className="text-xs text-zinc-400 font-mono">Target Component:</span>
            <select
              value={selectedComponent}
              onChange={(e) => setSelectedComponent(e.target.value)}
              className="bg-transparent text-xs text-white focus:outline-none font-mono cursor-pointer"
            >
              <option value="bijective_verifier" className="bg-[#0c0c0f]">bijective_verifier</option>
              <option value="semantic_space" className="bg-[#0c0c0f]">semantic_space</option>
              <option value="gematria_transformer" className="bg-[#0c0c0f]">gematria_transformer</option>
              <option value="causal_memory" className="bg-[#0c0c0f]">causal_memory</option>
              <option value="external_oracle" className="bg-[#0c0c0f]">external_oracle</option>
            </select>
          </div>

          <button
            onClick={handleSimulateError}
            disabled={simulating}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-rose-600/80 hover:bg-rose-500 text-white font-medium text-xs rounded-xl shadow-md transition-all disabled:opacity-50 cursor-pointer font-mono"
          >
            <AlertTriangle className="w-4 h-4" /> Simulate Error Injection
          </button>

          <button
            onClick={handleTriggerRecompilation}
            disabled={simulating}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs rounded-xl shadow-md transition-all disabled:opacity-50 cursor-pointer font-mono"
          >
            {simulating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Wrench className="w-4 h-4" />}
            Trigger Autonomous Fix
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Circuit Breaker State & Metrics */}
        <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Circuit Breaker Status
            </h3>
            <span className="text-xs font-mono text-zinc-400">Threshold: 3 failures</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3">
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Failure Count</div>
              <div className="text-xl font-bold font-mono text-rose-400 mt-1">{failureCount} / 3</div>
            </div>
            <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3">
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Hot-Swap Status</div>
              <div className="text-xs font-bold text-emerald-400 mt-2 font-mono">Enabled (Zero Downtime)</div>
            </div>
          </div>

          <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3.5 space-y-2">
            <div className="text-xs font-semibold text-zinc-300 font-mono">State Protocol</div>
            <div className="space-y-1 text-xs text-zinc-400 font-mono">
              <div className={`flex justify-between p-1.5 rounded-lg ${circuitState === 'CLOSED' ? 'bg-emerald-950/60 text-emerald-300 font-bold border border-emerald-800/60' : ''}`}>
                <span>CLOSED (Normal)</span>
                <span>{circuitState === 'CLOSED' ? 'Active' : '-'}</span>
              </div>
              <div className={`flex justify-between p-1.5 rounded-lg ${circuitState === 'HALF_OPEN' ? 'bg-amber-950/60 text-amber-300 font-bold border border-amber-800/60' : ''}`}>
                <span>HALF_OPEN (Testing)</span>
                <span>{circuitState === 'HALF_OPEN' ? 'Active' : '-'}</span>
              </div>
              <div className={`flex justify-between p-1.5 rounded-lg ${circuitState === 'OPEN' ? 'bg-rose-950/60 text-rose-300 font-bold border border-rose-800/60' : ''}`}>
                <span>OPEN (Failing Fast)</span>
                <span>{circuitState === 'OPEN' ? 'Tripped' : '-'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Latest Patch & Diff */}
        <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Wrench className="w-4 h-4 text-cyan-400" /> Targeted Patch Generator
            </h3>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded-lg border border-cyan-800/60">
              {lastPatch?.patchId || 'No Patch'}
            </span>
          </div>

          {lastPatch && (
            <div className="space-y-3">
              <div className="flex justify-between text-xs text-zinc-400 font-mono">
                <span>Component: <strong className="text-white">{lastPatch.component}</strong></span>
                <span className="text-emerald-400 font-bold">Status: {lastPatch.validationStatus}</span>
              </div>

              <div className="space-y-1.5">
                <div className="text-[10px] text-rose-400 font-mono uppercase">Original Code (Old String):</div>
                <div className="bg-[#050505] border border-rose-900/40 rounded-xl p-3 font-mono text-xs text-rose-300 overflow-x-auto">
                  {lastPatch.oldString}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-[10px] text-emerald-400 font-mono uppercase">Patched Code (New String):</div>
                <div className="bg-[#050505] border border-emerald-900/40 rounded-xl p-3 font-mono text-xs text-emerald-300 overflow-x-auto">
                  {lastPatch.newString}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Test Execution & Logs */}
        <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Play className="w-4 h-4 text-purple-400" /> Test Suite Execution
              </h3>
              <span className="text-xs font-mono text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded-lg border border-purple-800/60">
                {(testResult.passRate * 100).toFixed(0)}% Pass Rate
              </span>
            </div>

            <div className="mt-3 space-y-2 max-h-[180px] overflow-y-auto pr-1">
              {testResult.individualResults.map((t, idx) => (
                <div key={idx} className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-300 truncate max-w-[200px]" title={t.test}>{t.test}</span>
                  <span className={`font-bold ${t.passed ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {t.passed ? 'PASS' : 'FAIL'} ({t.latencyMs}ms)
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80">
            <div className="text-[10px] text-zinc-500 font-mono uppercase mb-1">Autonomous Event Logs:</div>
            <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3 font-mono text-[10px] text-zinc-400 max-h-[90px] overflow-y-auto space-y-1">
              {logs.map((log, idx) => (
                <div key={idx} className={log.includes('SUCCESS') ? 'text-emerald-400' : log.includes('ERROR') ? 'text-rose-400' : ''}>
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

