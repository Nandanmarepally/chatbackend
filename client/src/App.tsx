import React from "react";
import ChatPanel from "./components/ChatPanel";
import Wireframe from "./components/Wireframe";
import JSONViewer from "./components/JSONViewer";
import { useStore } from "./store/useStore";

export default function App() {
  const layout = useStore((s) => s.layout);
  const loading = useStore((s) => s.loading);

  return (
    <div className="h-screen flex flex-col bg-[#09090b] text-zinc-100 overflow-hidden relative">
      {/* Background ambient light */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />

      <nav className="relative z-10 flex items-center justify-between px-8 py-4 border-b border-zinc-800/50 bg-[#09090b]/80 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-[1px]">
            <div className="w-full h-full rounded-[11px] bg-zinc-950 flex items-center justify-center">
              <span className="font-bold text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-purple-400 text-lg">AI</span>
            </div>
          </div>
          <div>
            <div className="font-bold text-xl tracking-tight">Layout Studio AI</div>
            <div className="text-xs text-zinc-400 font-medium">
              Semantic transformations · Next-gen Engine
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-zinc-900/50 border border-zinc-800/80">
            <div className="relative flex h-3 w-3">
              {loading && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>}
              <span className={`relative inline-flex rounded-full h-3 w-3 ${loading ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" : "bg-zinc-500"}`}></span>
            </div>
            <div className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              {loading ? "Processing" : "System Ready"}
            </div>
          </div>
          <div className="text-xs font-semibold bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-indigo-300 px-3 py-1.5 rounded-full">
            Claude 3 Opus Engine
          </div>
        </div>
      </nav>

      <div className="flex flex-1 max-w-[100rem] mx-auto w-full px-8 py-8 gap-8 overflow-hidden z-10">
        <aside className="w-[420px] flex flex-col h-full">
          <div className="flex-1 card flex flex-col overflow-hidden">
            <ChatPanel />
          </div>
        </aside>

        <main className="flex-1 flex flex-col items-center justify-center h-full">
          <div className="w-full h-full flex items-center justify-center">
            <Wireframe layout={layout} />
          </div>
        </main>

        <aside className="w-[400px] flex flex-col h-full">
          <div className="flex-1 card flex flex-col overflow-hidden">
            <JSONViewer obj={layout} />
          </div>
        </aside>
      </div>
    </div>
  );
}
