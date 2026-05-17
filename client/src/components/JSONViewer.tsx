import React from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { materialDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useStore } from "../store/useStore";

export default function JSONViewer({ obj }: { obj: any }) {
  const logs = useStore((s) => s.logs);

  async function copy() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(obj, null, 2));
    } catch {}
  }

  return (
    <div className="flex flex-col h-full bg-transparent p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 to-zinc-400">Structure</div>
          <div className="text-xs text-zinc-500 font-medium">Layout DOM JSON</div>
        </div>
        <button onClick={copy} className="btn-ghost text-xs py-1.5 flex items-center gap-2 group">
          <span>Copy</span>
          <svg className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
        </button>
      </div>

      <div
        className="flex-1 bg-[#18181b]/80 border border-zinc-800/80 rounded-xl overflow-y-auto scroll-panel p-2 shadow-inner"
      >
        <SyntaxHighlighter
          language="json"
          style={materialDark}
          customStyle={{
            margin: 0,
            background: "transparent",
            fontFamily:
              "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            fontSize: 12,
          }}
        >
          {JSON.stringify(obj, null, 2)}
        </SyntaxHighlighter>
      </div>

      <div className="mt-5 shrink-0">
        <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider mb-2 ml-1">Transformation Engine Logs</div>
        <div className="bg-[#18181b]/80 border border-zinc-800/80 p-3 rounded-xl h-40 overflow-y-auto scroll-panel text-[11px] font-mono shadow-inner relative">
          {logs.length === 0 ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-600">
              <svg className="w-6 h-6 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              No active transformations
            </div>
          ) : (
            logs.map((l, i) => (
              <div key={i} className="py-1 border-b border-zinc-800/50 last:border-0 flex gap-2">
                <span className="text-indigo-400 opacity-50">[{new Date().getSeconds()}s]</span>
                <span className="text-zinc-300">{l}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
