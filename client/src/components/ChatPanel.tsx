import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useStore } from "../store/useStore";
import sampleSquare from "../fixtures/squareAdLayout.json";
import sampleEcom from "../fixtures/ecommerceLayout.json";
import samplePromo from "../fixtures/promoLayout.json";

function MessageItem({ m }: { m: any }) {
  const mine = m.role === "user";
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`mb-4 flex ${mine ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] p-3.5 rounded-2xl shadow-sm ${
          mine
            ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-br-sm"
            : "bg-[#18181b]/80 backdrop-blur-md text-zinc-100 border border-zinc-800/80 rounded-bl-sm"
        }`}
      >
        <div className={`text-[10px] font-medium mb-1.5 ${mine ? "text-indigo-100" : "text-zinc-500"}`}>
          {mine ? "You" : "Layout AI"} · {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
        </div>
        <div className="whitespace-pre-wrap text-sm leading-relaxed">{m.text}</div>
      </div>
    </motion.div>
  );
}

export default function ChatPanel() {
  const messages = useStore((s) => s.messages);
  const sendMessage = useStore((s) => s.sendMessage);
  const loading = useStore((s) => s.loading);
  const loadSample = useStore((s) => s.loadSample);
  const logs = useStore((s) => s.logs);
  const assistantExplanation = useStore((s) => s.assistantExplanation);
  const error = useStore((s) => s.error);
  const [text, setText] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, logs, assistantExplanation]);

  async function onSend() {
    if (!text.trim()) return;
    await sendMessage(text.trim());
    setText("");
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  }

  function loadFixture(which: string) {
    if (which === "square") loadSample(sampleSquare as any);
    if (which === "ecom") loadSample(sampleEcom as any);
    if (which === "promo") loadSample(samplePromo as any);
  }

  const presets = [
    { label: "Convert to 9:16", prompt: "Convert to 9:16" },
    { label: "Move Headline to Top", prompt: "Move the headline to the top" },
    { label: "Move Offer Badge Higher", prompt: "Move the offer badge higher" },
    { label: "Make Headline Smaller", prompt: "Make the headline smaller" },
    { label: "Change CTA Color", prompt: "Change the CTA color to blue" },
  ];

  return (
    <div className="flex flex-col h-full bg-transparent p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 to-zinc-400">AI Assistant</div>
          <div className="text-xs text-zinc-500 font-medium">Semantic layout reasoning</div>
        </div>
        <div className="flex items-center gap-2 bg-zinc-900/50 p-1 rounded-xl border border-zinc-800/50">
          <button onClick={() => loadFixture("square")} className="btn-ghost text-xs py-1 px-2.5">
            Square
          </button>
          <button onClick={() => loadFixture("ecom")} className="btn-ghost text-xs py-1 px-2.5">
            E-com
          </button>
          <button onClick={() => loadFixture("promo")} className="btn-ghost text-xs py-1 px-2.5">
            Promo
          </button>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap mb-2">
        {presets.map((p) => (
          <button
            key={p.label}
            onClick={() => sendMessage(p.prompt)}
            className="text-xs bg-zinc-900/40 hover:bg-zinc-800 border border-zinc-800/80 text-zinc-300 px-3 py-1.5 rounded-full transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto mt-4 scroll-panel pr-3 pb-4"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
            <div className="w-16 h-16 mb-4 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border border-indigo-500/20 flex items-center justify-center">
              <span className="text-2xl">✨</span>
            </div>
            <div className="text-sm font-medium">No messages yet</div>
            <div className="text-xs mt-1 max-w-[200px]">Start by sending a prompt or load a sample layout above.</div>
          </div>
        )}
        {messages.map((m) => (
          <MessageItem key={m.id} m={m} />
        ))}
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-2 flex justify-start">
             <div className="bg-[#18181b]/80 border border-zinc-800/80 rounded-2xl rounded-bl-sm p-4 flex gap-2 items-center">
                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }} />
             </div>
          </motion.div>
        )}
      </div>

      <div className="mt-4 relative bg-transparent shrink-0">
        <div className="relative group">
          <input
            value={text}
            onKeyDown={onKey}
            onChange={(e) => setText(e.target.value)}
            className="w-full pl-5 pr-24 py-4 rounded-2xl bg-[#18181b] border border-zinc-800 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all outline-none text-sm shadow-[0_4px_20px_rgba(0,0,0,0.3)] placeholder-zinc-600"
            placeholder="Type a layout instruction... (Enter to send)"
          />
          <button 
            onClick={onSend} 
            disabled={loading || !text.trim()} 
            className="absolute right-2 top-2 bottom-2 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-white shadow-md shadow-indigo-500/20"
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
        {error && <div className="text-red-400 mt-3 text-xs bg-red-400/10 border border-red-400/20 p-2 rounded-lg">{error}</div>}
        {assistantExplanation && (
          <div className="mt-3 text-xs text-indigo-200 bg-indigo-500/10 border border-indigo-500/20 p-3 rounded-xl leading-relaxed">
            <span className="font-semibold text-indigo-400">Analysis:</span> {assistantExplanation}
          </div>
        )}
        {logs.length > 0 && (
          <div className="mt-3">
            <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">Process Logs</div>
            <div className="max-h-24 overflow-y-auto scroll-panel bg-[#18181b] border border-zinc-800/80 p-2.5 rounded-xl text-[11px] font-mono text-zinc-400">
              {logs.map((l, i) => (
                <div key={i} className="py-0.5 border-b border-zinc-800/50 last:border-0">{l}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
