/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Activity, Zap, Server, Shield, RefreshCw } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface TelemetryPoint {
  time: string;
  nodeLoad: number;
  latencyMs: number;
  syncRate: number;
}

export const SystemTelemetryCard: React.FC = () => {
  const [data, setData] = useState<TelemetryPoint[]>([
    { time: '15:10:00', nodeLoad: 45, latencyMs: 24, syncRate: 98.2 },
    { time: '15:10:05', nodeLoad: 52, latencyMs: 28, syncRate: 97.5 },
    { time: '15:10:10', nodeLoad: 68, latencyMs: 38, syncRate: 95.1 },
    { time: '15:10:15', nodeLoad: 58, latencyMs: 31, syncRate: 98.9 },
    { time: '15:10:20', nodeLoad: 49, latencyMs: 22, syncRate: 99.4 },
    { time: '15:10:25', nodeLoad: 61, latencyMs: 34, syncRate: 98.0 },
    { time: '15:10:30', nodeLoad: 75, latencyMs: 42, syncRate: 96.8 },
    { time: '15:10:35', nodeLoad: 64, latencyMs: 30, syncRate: 99.1 },
    { time: '15:10:40', nodeLoad: 53, latencyMs: 25, syncRate: 99.8 },
    { time: '15:10:45', nodeLoad: 58, latencyMs: 27, syncRate: 100.0 },
  ]);

  const [activeMetric, setActiveMetric] = useState<'all' | 'nodeLoad' | 'latencyMs' | 'syncRate'>('all');
  const [isLive, setIsLive] = useState<boolean>(true);

  // Simulate live data updates
  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      
      setData((prev) => {
        const last = prev[prev.length - 1];
        const nextLoad = Math.max(30, Math.min(95, last.nodeLoad + (Math.random() * 16 - 8)));
        const nextLat = Math.max(12, Math.min(65, last.latencyMs + (Math.random() * 10 - 5)));
        const nextSync = Math.max(92, Math.min(100, last.syncRate + (Math.random() * 2 - 1)));

        const newPoint: TelemetryPoint = {
          time: timeStr,
          nodeLoad: Math.round(nextLoad),
          latencyMs: Math.round(nextLat),
          syncRate: Number(nextSync.toFixed(1)),
        };

        const updated = [...prev.slice(1), newPoint];
        return updated;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col justify-between">
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-zinc-800/80 gap-3 relative z-10">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-1">
            <Activity className="w-4 h-4 animate-pulse" /> System Telemetry & Performance
          </div>
          <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            Real-Time Node Load, Latency & Swarm Sync
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLive(!isLive)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
              isLive 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                : 'bg-zinc-800 text-zinc-400 border-zinc-700'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-emerald-400 animate-ping' : 'bg-zinc-500'}`}></span>
            {isLive ? 'Live Stream Active' : 'Stream Paused'}
          </button>
        </div>
      </div>

      {/* Metric Selector Tabs */}
      <div className="my-4 flex flex-wrap items-center gap-2 relative z-10">
        <button
          onClick={() => setActiveMetric('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            activeMetric === 'all'
              ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/20'
              : 'bg-[#050505] text-zinc-400 border border-zinc-800 hover:text-white'
          }`}
        >
          All Metrics
        </button>
        <button
          onClick={() => setActiveMetric('nodeLoad')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            activeMetric === 'nodeLoad'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
              : 'bg-[#050505] text-zinc-400 border border-zinc-800 hover:text-white'
          }`}
        >
          Node Load (%)
        </button>
        <button
          onClick={() => setActiveMetric('latencyMs')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            activeMetric === 'latencyMs'
              ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
              : 'bg-[#050505] text-zinc-400 border border-zinc-800 hover:text-white'
          }`}
        >
          Latency (ms)
        </button>
        <button
          onClick={() => setActiveMetric('syncRate')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            activeMetric === 'syncRate'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'bg-[#050505] text-zinc-400 border border-zinc-800 hover:text-white'
          }`}
        >
          Swarm Sync (%)
        </button>
      </div>

      {/* Chart Container */}
      <div className="h-[280px] w-full bg-[#050505] border border-zinc-800/80 rounded-xl p-3 relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0}/>
              </linearGradient>
              <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0}/>
              </linearGradient>
              <linearGradient id="colorSync" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="time" stroke="#71717a" fontSize={10} tickLine={false} fontFamily="monospace" />
            <YAxis stroke="#71717a" fontSize={10} tickLine={false} fontFamily="monospace" domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0c0c0f',
                borderColor: '#27272a',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '12px',
                fontFamily: 'monospace',
                boxShadow: '0 20px 25px -5px rgb(0 0_0 / 0.5)',
              }}
              itemStyle={{ color: '#e4e4e7', padding: '2px 0' }}
            />
            {(activeMetric === 'all' || activeMetric === 'nodeLoad') && (
              <Area
                type="monotone"
                dataKey="nodeLoad"
                name="Node Load (%)"
                stroke="#a855f7"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorLoad)"
              />
            )}
            {(activeMetric === 'all' || activeMetric === 'latencyMs') && (
              <Area
                type="monotone"
                dataKey="latencyMs"
                name="Latency (ms)"
                stroke="#f59e0b"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorLatency)"
              />
            )}
            {(activeMetric === 'all' || activeMetric === 'syncRate') && (
              <Area
                type="monotone"
                dataKey="syncRate"
                name="Swarm Sync (%)"
                stroke="#10b981"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorSync)"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Metrics Summary */}
      <div className="grid grid-cols-3 gap-3 mt-4 relative z-10">
        <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3">
          <div className="text-[10px] text-zinc-500 uppercase font-mono">Current Node Load</div>
          <div className="text-lg font-bold font-mono text-purple-400 mt-0.5">
            {data[data.length - 1]?.nodeLoad}%
          </div>
        </div>
        <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3">
          <div className="text-[10px] text-zinc-500 uppercase font-mono">Mean Latency</div>
          <div className="text-lg font-bold font-mono text-amber-400 mt-0.5">
            {data[data.length - 1]?.latencyMs} ms
          </div>
        </div>
        <div className="bg-[#050505] border border-zinc-800/80 rounded-xl p-3">
          <div className="text-[10px] text-zinc-500 uppercase font-mono">Synchronization</div>
          <div className="text-lg font-bold font-mono text-emerald-400 mt-0.5">
            {data[data.length - 1]?.syncRate}%
          </div>
        </div>
      </div>
    </div>
  );
};
