/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChatMessage } from '../types';
import { MessageSquare, Send, Cpu, Sparkles, Bot, User, RefreshCw } from 'lucide-react';

export const AiChatView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Greetings. I am your Hybrid AGI VRE Chief Architect. I can explain Gematria tokenization, base-6 mod-5 reduction, linear attention kernels, autonomous circuit-breaker patches, and distributed epistemic swarm consensus. How may I assist your verification pipeline today?',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const suggestions = [
    "Explain the Base-6 Mod-5 Reducer",
    "How does Bijective Verification eliminate hallucinations?",
    "Describe the Safety Circuit-Breaker protocol",
    "How do Swarm Nodes negotiate epistemic belief states?"
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: String(Date.now()),
      role: 'user',
      content: textToSend,
      timestamp: Date.now()
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      const assistantMsg: ChatMessage = {
        id: String(Date.now() + 1),
        role: 'assistant',
        content: data.reply,
        timestamp: Date.now()
      };
      setMessages([...newMessages, assistantMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: String(Date.now() + 1),
        role: 'assistant',
        content: `Error communicating with Gemini AI: ${err.message || 'Please check your GEMINI_API_KEY configuration.'}`,
        timestamp: Date.now()
      };
      setMessages([...newMessages, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner / Bento Hero Card */}
      <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex items-center justify-between relative z-10">
          <div>
            <div className="flex items-center gap-2 text-blue-400 text-xs font-mono mb-2 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Gemini AI Copilot
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Hybrid AGI Architecture Assistant</h2>
            <p className="text-zinc-400 text-sm mt-1">
              Powered by Gemini 2.5 Flash with specialized system instructions for Verifiable Reasoning Engines.
            </p>
          </div>
        </div>
      </div>

      {/* Chat Thread */}
      <div className="bg-[#0c0c0f] border border-zinc-800/80 rounded-2xl shadow-xl flex flex-col h-[520px]">
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
                msg.role === 'user' ? 'bg-cyan-600 text-white' : 'bg-zinc-900 text-blue-400 border border-zinc-800'
              }`}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-cyan-600 text-white rounded-tr-none'
                  : 'bg-[#050505] border border-zinc-800/80 text-zinc-200 rounded-tl-none'
              }`}>
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-zinc-900 text-blue-400 border border-zinc-800 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-[#050505] border border-zinc-800/80 rounded-2xl px-4 py-3 text-sm text-zinc-400 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin text-blue-400" /> Generating architectural proof...
              </div>
            </div>
          )}
        </div>

        {/* Suggestions */}
        <div className="px-5 py-2.5 border-t border-zinc-800/80 bg-[#050505]/40 flex gap-2 overflow-x-auto">
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(s)}
              className="text-xs bg-[#121216] hover:bg-zinc-800 text-zinc-300 px-3.5 py-1.5 rounded-lg border border-zinc-800 shrink-0 transition-all cursor-pointer font-mono"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-zinc-800/80 bg-[#050505]/60 rounded-b-2xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(input);
            }}
            className="flex gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask the Hybrid AGI VRE Chief Architect..."
              className="flex-1 bg-[#0c0c0f] border border-zinc-800/80 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-mono"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center justify-center px-5 py-3 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white rounded-xl shadow-md transition-all disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

