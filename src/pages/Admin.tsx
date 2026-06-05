import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, AlertTriangle, Trash2, Clock, Download, MapPin, Users, Recycle, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const initialKpis = [
  { label: "Lixeiras ativas", value: "180", delta: "+4", icon: Trash2 },
  { label: "Alertas críticos", value: "4", delta: "-2", icon: AlertTriangle, danger: true },
  { label: "Alunos ativos", value: "2.412", delta: "+128", icon: Users },
  { label: "Coleta hoje (kg)", value: "318", delta: "+12%", icon: Recycle },
];

const hourly = [12, 18, 25, 38, 52, 68, 84, 72, 60, 78, 92, 88, 65, 48, 36, 28];

const initialAlerts = [
  { id: "B-201", loc: "Biblioteca · Hall", level: 92, since: "23min", type: "Reciclável" },
  { id: "B-401", loc: "Ginásio", level: 88, since: "41min", type: "Orgânico" },
  { id: "B-102", loc: "Bloco A · Cantina", level: 78, since: "1h12", type: "Orgânico" },
  { id: "B-305", loc: "Pátio Sul", level: 84, since: "1h47", type: "Rejeito" },
];

const breakdown = [
  { label: "Reciclável", value: 48, color: "bg-[#8cc63f]" },
  { label: "Orgânico", value: 28, color: "bg-amber-400" },
  { label: "Rejeito", value: 18, color: "bg-zinc-400" },
  { label: "Vidro", value: 6, color: "bg-cyan-400" },
];

const Admin = () => {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [kpis, setKpis] = useState(initialKpis);

  const handleDispatch = (id: string, location: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    
    // Decrement critical alerts count in KPI
    setKpis((prev) =>
      prev.map((k) => {
        if (k.label === "Alertas críticos") {
          const newValue = Math.max(0, parseInt(k.value) - 1).toString();
          return { ...k, value: newValue };
        }
        return k;
      })
    );

    toast.success(`Equipe de limpeza despachada!`, {
      description: `Coleta solicitada para a lixeira ${id} em "${location}".`,
      duration: 4000,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-[#8cc63f]/30 selection:text-white">
      <Navbar />

      <main className="container mx-auto px-4 pt-36 pb-24 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[#8cc63f]/10 border border-[#8cc63f]/20 text-[#8cc63f] text-[10px] font-bold uppercase tracking-widest">
                <Info size={12} /> Dashboard Admin
              </div>
              <h1 className="text-4xl md:text-6xl font-black mb-4 font-display tracking-tight">
                Painel <span className="text-[#8cc63f] neon-text">Administrativo</span>
              </h1>
              <p className="text-muted-foreground text-base max-w-lg">
                Gerenciamento de resíduos universitários em tempo real. Monitore os alertas e planeje rotas de coleta eficientes.
              </p>
            </div>
            
            <button 
              onClick={() => toast.success("Relatório exportado com sucesso!", { description: "O arquivo PDF foi gerado e enviado ao seu e-mail administrativo." })}
              className="inline-flex items-center gap-2 rounded-xl border border-[#222222] bg-[#111111]/80 hover:bg-[#222222] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              <Download className="h-4 w-4 text-[#8cc63f]" />
              Exportar Relatório
            </button>
          </div>
        </ScrollReveal>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map((k, i) => {
            const Icon = k.icon;
            return (
              <ScrollReveal key={k.label} delay={i * 0.05}>
                <div className="rounded-3xl border border-[#222222] bg-[#111111]/40 backdrop-blur-xl p-6 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#8cc63f]/5 blur-[30px] pointer-events-none rounded-full" />
                  
                  <div className="flex items-center justify-between">
                    <div className={cn(
                      "grid h-10 w-10 place-items-center rounded-xl",
                      k.danger ? "bg-red-500/10 border border-red-500/20 text-red-500 animate-pulse" : "bg-[#8cc63f]/10 border border-[#8cc63f]/20 text-[#8cc63f]",
                    )}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={cn(
                      "text-xs font-bold inline-flex items-center gap-1",
                      k.danger ? "text-red-500" : "text-[#8cc63f]",
                    )}>
                      <TrendingUp className="h-3 w-3" /> {k.delta}
                    </span>
                  </div>
                  
                  <div className="mt-5 font-display text-3xl md:text-4xl font-black text-white">{k.value}</div>
                  <div className="text-xs text-white/50 mt-1 font-semibold">{k.label}</div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Hourly chart */}
          <ScrollReveal delay={0.1} className="lg:col-span-2">
            <div className="rounded-3xl border border-[#222222] bg-[#111111]/40 backdrop-blur-xl p-6 md:p-8 shadow-2xl relative overflow-hidden h-full flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8cc63f]/5 blur-[40px] pointer-events-none rounded-full" />
              
              <div className="flex items-center justify-between mb-8 relative">
                <div>
                  <h2 className="text-xl font-bold font-display text-white">Descartes por Hora</h2>
                  <p className="text-xs text-white/40 mt-1 font-semibold">Volume acumulado hoje em todo o campus</p>
                </div>
                <Clock className="h-5 w-5 text-[#8cc63f]" />
              </div>

              <div className="flex items-end gap-2 h-56 relative border-b border-[#222] pb-2">
                {hourly.map((v, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${v}%` }}
                    transition={{ delay: i * 0.02, duration: 0.8, ease: "easeOut" }}
                    className={cn(
                      "flex-1 rounded-t-lg transition-all duration-300 hover:opacity-95 cursor-pointer relative group/bar",
                      v > 80 ? "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]"
                             : v > 50 ? "bg-[#8cc63f]/80" : "bg-[#8cc63f]/30",
                    )}
                  >
                    {/* Tooltip on hover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#1a1a1a] border border-[#333] px-2.5 py-1 rounded-lg text-[10px] font-bold text-white opacity-0 group-hover/bar:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-30">
                      {v} descartes
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between mt-3 text-[10px] text-white/40 font-mono font-semibold uppercase tracking-wider">
                <span>06h</span><span>10h</span><span>14h</span><span>18h</span><span>22h</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Breakdown */}
          <ScrollReveal delay={0.2}>
            <div className="rounded-3xl border border-[#222222] bg-[#111111]/40 backdrop-blur-xl p-6 md:p-8 shadow-2xl relative overflow-hidden h-full flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold font-display text-white mb-1">Tipos de Resíduo</h2>
                <p className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-8">Distribuição percentual mensal</p>

                <div className="flex items-end gap-2.5 h-36 mb-8 relative border-b border-[#222] pb-2">
                  {breakdown.map((b, i) => (
                    <motion.div
                      key={b.label}
                      initial={{ height: 0 }}
                      animate={{ height: `${b.value * 2}%` }}
                      transition={{ delay: i * 0.08, duration: 0.8, ease: "easeOut" }}
                      className={cn("flex-1 rounded-t-lg transition-all", b.color)}
                    />
                  ))}
                </div>

                <div className="space-y-3">
                  {breakdown.map((b) => (
                    <div key={b.label} className="flex items-center gap-3 text-sm p-2 rounded-xl hover:bg-white/5 transition-colors">
                      <span className={cn("h-3 w-3 rounded-full", b.color)} />
                      <span className="flex-1 text-white/70 font-semibold">{b.label}</span>
                      <span className="font-mono font-bold text-white">{b.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Alerts table */}
        <ScrollReveal delay={0.1}>
          <div className="rounded-3xl border border-[#222222] bg-[#111111]/40 backdrop-blur-xl shadow-2xl overflow-hidden relative">
            <div className="px-6 py-5 border-b border-[#222222] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500 animate-pulse" />
                <h2 className="text-lg font-bold font-display text-white">Lixeiras Precisando de Coleta</h2>
              </div>
              <span className="text-xs font-mono font-bold px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl">{alerts.length} pendentes</span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-white/80">
                <thead>
                  <tr className="text-xs uppercase tracking-wider text-white/40 border-b border-[#222] bg-black/40">
                    <th className="px-6 py-4 font-bold">ID</th>
                    <th className="px-6 py-4 font-bold">Localização</th>
                    <th className="px-6 py-4 font-bold">Tipo</th>
                    <th className="px-6 py-4 font-bold">Nível</th>
                    <th className="px-6 py-4 font-bold">Tempo Alerta</th>
                    <th className="px-6 py-4 font-bold text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222]/50">
                  <AnimatePresence mode="popLayout">
                    {alerts.length > 0 ? (
                      alerts.map((a) => (
                        <motion.tr
                          key={a.id}
                          layout
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 15 }}
                          className="hover:bg-white/5 transition-colors"
                        >
                          <td className="px-6 py-4 font-mono text-xs text-white/50">{a.id}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2 text-white font-bold">
                              <MapPin className="h-4 w-4 text-[#8cc63f] shrink-0" />
                              {a.loc}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-xs px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 font-semibold">
                              {a.type}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-24 h-2 rounded-full bg-black border border-white/5 overflow-hidden shrink-0">
                                <div
                                  className={cn("h-full rounded-full", a.level >= 85 ? "bg-red-500" : "bg-amber-400")}
                                  style={{ width: `${a.level}%` }}
                                />
                              </div>
                              <span className="text-xs font-mono font-bold">{a.level}%</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-white/50 text-xs font-semibold">{a.since}</td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => handleDispatch(a.id, a.loc)}
                              className="text-xs font-bold px-4 py-2 rounded-xl bg-[#8cc63f] hover:bg-[#7bb135] text-white shadow-md shadow-[#8cc63f]/10 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                            >
                              Despachar
                            </button>
                          </td>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="text-center py-10 text-white/40 font-bold">
                          Todas as lixeiras do campus estão sob controle! Excelente trabalho.
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
};

export default Admin;
