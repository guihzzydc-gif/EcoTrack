import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Filter, Navigation, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { cn } from "@/lib/utils";

type Bin = {
  id: string;
  name: string;
  type: "Reciclável" | "Orgânico" | "Rejeito" | "Vidro";
  level: number;
  x: number;
  y: number;
};

const bins: Bin[] = [
  { id: "B-101", name: "Bloco A · Entrada", type: "Reciclável", level: 35, x: 22, y: 30 },
  { id: "B-102", name: "Bloco A · Cantina", type: "Orgânico", level: 78, x: 30, y: 55 },
  { id: "B-201", name: "Biblioteca · Hall", type: "Reciclável", level: 92, x: 58, y: 28 },
  { id: "B-202", name: "Biblioteca · Estudo", type: "Rejeito", level: 18, x: 64, y: 48 },
  { id: "B-301", name: "Pátio Central", type: "Vidro", level: 45, x: 45, y: 70 },
  { id: "B-302", name: "Lab. Engenharia", type: "Reciclável", level: 60, x: 78, y: 62 },
  { id: "B-401", name: "Ginásio", type: "Orgânico", level: 88, x: 80, y: 22 },
];

const typeColors: Record<Bin["type"], string> = {
  Reciclável: "bg-[#8cc63f]/20 text-[#8cc63f] border-[#8cc63f]/40",
  Orgânico: "bg-amber-500/15 text-amber-300 border-amber-500/40",
  Rejeito: "bg-zinc-500/15 text-zinc-300 border-zinc-500/40",
  Vidro: "bg-cyan-500/15 text-cyan-300 border-cyan-500/40",
};

function levelTone(level: number) {
  if (level >= 80) return "bg-red-500";
  if (level >= 50) return "bg-amber-400";
  return "bg-[#8cc63f]";
}

const Map = () => {
  const [filter, setFilter] = useState<Bin["type"] | "Todas">("Todas");
  const [selected, setSelected] = useState<Bin>(bins[2]);

  const filtered = filter === "Todas" ? bins : bins.filter((b) => b.type === filter);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-[#8cc63f]/30 selection:text-white">
      <Navbar />

      <main className="container mx-auto px-4 pt-36 pb-24 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[#8cc63f]/10 border border-[#8cc63f]/20 text-[#8cc63f] text-[10px] font-bold uppercase tracking-widest">
                <Info size={12} /> Campus Universitário
              </div>
              <h1 className="text-4xl md:text-6xl font-black mb-4 font-display tracking-tight">
                Mapa de <span className="text-[#8cc63f] neon-text">Lixeiras</span>
              </h1>
              <p className="text-muted-foreground text-base max-w-lg">
                Selecione os pontos de descarte para ver os detalhes em tempo real de lotação e tipo de resíduo.
              </p>
            </div>
            
            {/* Filter controls */}
            <div className="flex flex-wrap gap-2 bg-[#111111] p-1.5 rounded-2xl border border-[#222222] self-start md:self-auto">
              {(["Todas", "Reciclável", "Orgânico", "Rejeito", "Vidro"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={cn(
                    "px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-200",
                    filter === t
                      ? "bg-[#8cc63f] text-white shadow-[0_0_15px_rgba(140,198,63,0.2)]"
                      : "text-muted-foreground hover:text-white hover:bg-white/5",
                  )}
                >
                  {t === "Todas" && <Filter className="inline h-3.5 w-3.5 mr-1.5" />}
                  {t}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8">
          {/* Simulated SVG Map */}
          <ScrollReveal delay={0.1}>
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[550px] rounded-3xl border border-[#222222] bg-[#111111]/40 backdrop-blur-xl shadow-2xl overflow-hidden group">
              {/* Grid pattern background */}
              <div className="absolute inset-0 grid-pattern opacity-40" />

              {/* Fake building outlines */}
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-[#333333]" preserveAspectRatio="none">
                <rect x="12" y="20" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="0.4" rx="2" />
                <rect x="50" y="18" width="22" height="24" fill="none" stroke="currentColor" strokeWidth="0.4" rx="2" />
                <rect x="70" y="55" width="22" height="20" fill="none" stroke="currentColor" strokeWidth="0.4" rx="2" />
                <rect x="35" y="60" width="20" height="18" fill="none" stroke="currentColor" strokeWidth="0.4" rx="2" />
                <path d="M0 50 L100 50" stroke="currentColor" strokeWidth="0.2" strokeDasharray="2 2" />
                <path d="M45 0 L45 100" stroke="currentColor" strokeWidth="0.2" strokeDasharray="2 2" />
              </svg>

              {/* Text labels for buildings */}
              <div className="absolute top-[28%] left-[23%] text-[10px] md:text-xs font-bold font-display text-white/20 select-none uppercase tracking-widest">Bloco A</div>
              <div className="absolute top-[26%] left-[61%] text-[10px] md:text-xs font-bold font-display text-white/20 select-none uppercase tracking-widest">Biblioteca</div>
              <div className="absolute top-[65%] left-[81%] text-[10px] md:text-xs font-bold font-display text-white/20 select-none uppercase tracking-widest">Ginásio</div>
              <div className="absolute top-[69%] left-[45%] text-[10px] md:text-xs font-bold font-display text-white/20 select-none uppercase tracking-widest">Laboratório</div>

              {/* Markers */}
              {filtered.map((b) => {
                const isSel = selected.id === b.id;
                return (
                  <button
                    key={b.id}
                    onClick={() => setSelected(b)}
                    style={{ left: `${b.x}%`, top: `${b.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group/pin z-20 cursor-pointer"
                  >
                    <span
                      className={cn(
                        "absolute inset-0 rounded-full animate-ping scale-150",
                        levelTone(b.level),
                        "opacity-25",
                      )}
                    />
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={cn(
                        "relative grid place-items-center h-10 w-10 rounded-full border-2 border-black/80 shadow-2xl transition-all duration-300",
                        levelTone(b.level),
                        isSel ? "scale-125 ring-4 ring-white/10" : "scale-100",
                      )}
                    >
                      <MapPin className="h-5 w-5 text-black" strokeWidth={2.5} />
                    </motion.div>
                  </button>
                );
              })}

              {/* Map Legend */}
              <div className="absolute bottom-6 left-6 glass rounded-2xl px-4 py-3 flex items-center gap-5 text-xs font-semibold border border-white/5 shadow-2xl">
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#8cc63f] animate-pulse" /> Livre</div>
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Média</div>
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-red-500" /> Cheia</div>
              </div>
            </div>
          </ScrollReveal>

          {/* Details side panel */}
          <ScrollReveal delay={0.2}>
            <div className="bg-[#111111] border border-[#222222] rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden h-full flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8cc63f]/5 blur-[40px] pointer-events-none rounded-full" />
              
              <div>
                <div className="flex items-start justify-between gap-3 mb-6 relative">
                  <div>
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">ID: {selected.id}</span>
                    <h2 className="text-2xl font-bold mt-1 text-white font-display">{selected.name}</h2>
                  </div>
                  <span className={cn("text-xs font-semibold px-3 py-1.5 rounded-xl border whitespace-nowrap", typeColors[selected.type])}>
                    {selected.type}
                  </span>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-2 text-white/70">
                      <span>Nível de Lotação</span>
                      <span className="font-mono">{selected.level}%</span>
                    </div>
                    <div className="h-3 rounded-full bg-black border border-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${selected.level}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={cn("h-full rounded-full", levelTone(selected.level))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="rounded-2xl bg-[#1a1a1a]/60 border border-white/5 p-4">
                      <div className="text-3xl font-extrabold text-[#8cc63f] font-display">42</div>
                      <div className="text-[10px] uppercase tracking-wider text-white/40 mt-1 font-semibold">Descartes hoje</div>
                    </div>
                    <div className="rounded-2xl bg-[#1a1a1a]/60 border border-white/5 p-4">
                      <div className="text-3xl font-extrabold text-white font-display">2h</div>
                      <div className="text-[10px] uppercase tracking-wider text-white/40 mt-1 font-semibold">Próxima coleta</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#8cc63f] hover:bg-[#7bb135] py-4 text-sm font-bold text-white shadow-[0_0_20px_rgba(140,198,63,0.2)] transition-all duration-300 hover:scale-[1.02] cursor-pointer">
                  <Navigation className="h-4 w-4" />
                  Como Chegar
                </button>
                <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#222222] bg-[#111111] hover:bg-[#222222] py-4 text-sm font-bold text-white transition-all duration-300 hover:scale-[1.02] hover:border-white/10 cursor-pointer">
                  Reportar Lixeira Cheia
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Map;
