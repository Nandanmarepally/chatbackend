import React, { useRef, useEffect, useState } from "react";

function NodeContent({ n }: any) {
  if (n.type === "text")
    return (
      <div className="w-full h-full flex flex-col p-3 overflow-hidden" style={{ background: n.fill || 'transparent' }}>
        <div className="text-[13px] font-semibold text-zinc-100 mb-1 tracking-tight truncate">{n.name || "Text Node"}</div>
        <div className="text-[10px] text-zinc-400 leading-relaxed overflow-hidden opacity-80">{n.text || "Lorem ipsum dolor sit amet."}</div>
      </div>
    );
  if (n.type === "image") 
    return (
      <div className="w-full h-full relative overflow-hidden bg-zinc-900 border-zinc-800/50">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10"></div>
        <div className="absolute inset-0 flex items-center justify-center">
           <svg className="w-8 h-8 text-indigo-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        </div>
      </div>
    );
  return (
    <div
      className="w-full h-full shadow-sm"
      style={{ background: n.fill || "#18181b" }}
    />
  );
}

export default function Wireframe({ layout }: any) {
  const art = layout?.artboard || { width: 600, height: 600 };
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerW, setContainerW] = useState(900);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setContainerW(el.clientWidth));
    ro.observe(el);
    setContainerW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const maxWidth = Math.min(containerW - 40, 1100);
  const scale = Math.min(1, maxWidth / art.width);

  return (
    <div className="w-full flex justify-center">
      <div ref={containerRef} className="w-full max-w-4xl px-4">
        <div className="mx-auto" style={{ width: art.width * scale }}>
          <div
            className="relative bg-[#0c0c0e] rounded-2xl overflow-hidden"
            style={{
              width: art.width * scale,
              height: art.height * scale,
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)",
            }}
          >
            {/* grid background */}
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            {(layout?.nodes || []).map((n: any) => (
              <div
                key={n.id}
                className="absolute"
                style={{
                  left: `${n.nx * 100}%`,
                  top: `${n.ny * 100}%`,
                  width: `${n.nw * 100}%`,
                  height: `${n.nh * 100}%`,
                  transformOrigin: "top left",
                  transform: `scale(${scale})`,
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0 transition-all duration-300"
                  style={{
                    width: `${100 / scale}%`,
                    height: `${100 / scale}%`,
                  }}
                >
                  <div className="w-full h-full border border-indigo-500/30 rounded-lg overflow-hidden bg-[#18181b]/60 backdrop-blur-[2px] shadow-sm relative group">
                    <div className="absolute top-0 left-0 bg-indigo-500/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-br-md opacity-50 z-10">{n.id}</div>
                    <NodeContent n={n} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
