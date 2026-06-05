import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QrCode, Camera, Sparkles, CheckCircle2, Upload, Recycle, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { cn } from "@/lib/utils";

const aiResults = [
  { item: "Garrafa PET", bin: "Reciclável", tip: "Esvazie e amasse antes de descartar para economizar espaço." },
  { item: "Casca de fruta", bin: "Orgânico", tip: "Perfeito para o sistema de compostagem da universidade." },
  { item: "Papel toalha usado", bin: "Rejeito", tip: "Mesmo sendo papel, a contaminação orgânica impede a reciclagem." },
];

const Scanner = () => {
  const [mode, setMode] = useState<"qr" | "ai">("qr");
  const [scanned, setScanned] = useState(false);
  const [aiIndex, setAiIndex] = useState<number | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleSimulateScan = () => {
    setIsScanning(true);
    setScanned(false);
    setTimeout(() => {
      setIsScanning(false);
      setScanned(true);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-[#8cc63f]/30 selection:text-white">
      <Navbar />

      <main className="container mx-auto px-4 pt-36 pb-24 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[#8cc63f]/10 border border-[#8cc63f]/20 text-[#8cc63f] text-[10px] font-bold uppercase tracking-widest">
              <Info size={12} /> Descarte Inteligente
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-4 font-display tracking-tight">
              Descarte Certo, <span className="text-[#8cc63f] neon-text">Sempre</span>
            </h1>
            <p className="text-muted-foreground text-base max-w-lg mx-auto">
              Escaneie o código QR de qualquer lixeira no campus ou tire uma foto do resíduo para identificar o descarte ideal.
            </p>
          </div>
        </ScrollReveal>

        {/* Tab switch */}
        <ScrollReveal delay={0.1}>
          <div className="flex justify-center mb-12">
            <div className="inline-flex p-1.5 rounded-2xl border border-[#222222] bg-[#111111]/80 backdrop-blur-md">
              {[
                { id: "qr" as const, label: "QR Code Lixeira", icon: QrCode },
                { id: "ai" as const, label: "Triagem por IA", icon: Sparkles },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setMode(t.id);
                    setScanned(false);
                    setAiIndex(null);
                    setIsScanning(false);
                  }}
                  className={cn(
                    "relative inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-300 cursor-pointer",
                    mode === t.id ? "text-white" : "text-muted-foreground hover:text-white",
                  )}
                >
                  {mode === t.id && (
                    <motion.span
                      layoutId="scanner-tab-pill"
                      className="absolute inset-0 rounded-xl bg-[#8cc63f] shadow-[0_0_15px_rgba(140,198,63,0.2)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    <t.icon className="h-4 w-4" />
                    {t.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {mode === "qr" ? (
              <motion.div
                key="qr"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid md:grid-cols-2 gap-8"
              >
                {/* Scanner Frame */}
                <ScrollReveal delay={0.1}>
                  <div className="relative aspect-square rounded-3xl border border-[#222222] bg-[#111111]/40 backdrop-blur-xl shadow-2xl overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 grid-pattern opacity-30" />
                    <div className="absolute inset-10 rounded-2xl border-2 border-dashed border-[#8cc63f]/30" />
                    
                    {/* Corner accents */}
                    {[
                      "top-8 left-8", "top-8 right-8 rotate-90",
                      "bottom-8 left-8 -rotate-90", "bottom-8 right-8 rotate-180",
                    ].map((p) => (
                      <div key={p} className={cn("absolute h-8 w-8 border-l-[3px] border-t-[3px] border-[#8cc63f] rounded-tl-xl", p)} />
                    ))}

                    {/* Animated laser line */}
                    {(isScanning || scanned) && (
                      <motion.div
                        initial={{ top: "15%" }}
                        animate={isScanning ? { top: "80%" } : { top: "50%" }}
                        transition={isScanning ? { duration: 1.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" } : { duration: 0.5 }}
                        className="absolute left-10 right-10 h-0.5 bg-gradient-to-r from-transparent via-[#8cc63f] to-transparent shadow-[0_0_15px_rgba(140,198,63,0.8)] z-10"
                      />
                    )}

                    <div className="absolute inset-0 grid place-items-center">
                      <QrCode className={cn("h-24 w-24 transition-colors duration-500", isScanning ? "text-[#8cc63f]/80 animate-pulse" : scanned ? "text-[#8cc63f]" : "text-white/10")} strokeWidth={1} />
                    </div>
                  </div>
                </ScrollReveal>

                {/* Scanner Controls & Info */}
                <ScrollReveal delay={0.2}>
                  <div className="bg-[#111111] border border-[#222222] rounded-3xl p-8 shadow-2xl relative overflow-hidden h-full flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#8cc63f]/5 blur-[40px] pointer-events-none rounded-full" />
                    
                    <div className="relative">
                      <h2 className="text-2xl font-bold font-display text-white mb-3">Aponte para o QR Code</h2>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        Cada lixeira do campus universitário possui um código QR exclusivo. Ao escanear, o sistema valida a categoria dos resíduos aceitos, o nível de lotação em tempo real e concede pontos ecológicos para seu ranking.
                      </p>
                      
                      <button
                        onClick={handleSimulateScan}
                        disabled={isScanning}
                        className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#8cc63f] hover:bg-[#7bb135] py-4 text-sm font-bold text-white shadow-[0_0_20px_rgba(140,198,63,0.2)] transition-all duration-300 hover:scale-[1.02] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Camera className="h-4 w-4" />
                        {isScanning ? "Lendo QR Code..." : "Simular Scanner"}
                      </button>
                    </div>

                    <div className="relative min-h-[170px] mt-6 flex flex-col justify-end">
                      <AnimatePresence mode="wait">
                        {scanned && (
                          <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="rounded-2xl border border-[#8cc63f]/30 bg-[#8cc63f]/5 p-5 shadow-lg"
                          >
                            <div className="flex items-center gap-2 text-[#8cc63f] text-xs font-black uppercase tracking-wider mb-3">
                              <CheckCircle2 className="h-4 w-4 shrink-0" /> Identificado com sucesso!
                            </div>
                            <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider mb-0.5">ID: B-201</div>
                            <div className="text-xl font-bold text-white mb-3 font-display">Biblioteca · Hall Principal</div>
                            <div className="space-y-2 text-xs text-white/80 border-t border-[#8cc63f]/10 pt-3">
                              <div className="flex justify-between">
                                <span className="text-white/50">Tipo Permitido:</span>
                                <span className="font-bold text-[#8cc63f]">Reciclável</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-white/50">Lotação Atual:</span>
                                <span className="font-bold text-red-500">92% (Crítico)</span>
                              </div>
                            </div>
                            <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-black/40 border border-white/5 p-3 text-xs leading-relaxed text-white/70">
                              <Recycle className="h-4 w-4 text-[#8cc63f] shrink-0 mt-0.5 animate-spin" style={{ animationDuration: '6s' }} />
                              <span>Você pode descartar: <strong>plásticos, papéis limpos, latinhas e metais</strong>. Evite contaminação.</span>
                            </div>
                            <button className="mt-3.5 w-full text-center text-[11px] font-bold text-[#8cc63f] hover:underline cursor-pointer">
                              Reportar lixeira cheia · Ganhe +5 pontos
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </ScrollReveal>
              </motion.div>
            ) : (
              <motion.div
                key="ai"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
              >
                <ScrollReveal delay={0.1}>
                  <div className="bg-[#111111] border border-[#222222] rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden text-center max-w-2xl mx-auto">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-[#8cc63f]/5 blur-[60px] pointer-events-none rounded-full" />
                    
                    <div className="flex flex-col items-center">
                      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#8cc63f]/10 text-[#8cc63f] border border-[#8cc63f]/20 mb-6">
                        <Upload className="h-7 w-7" />
                      </div>
                      <h2 className="text-3xl font-bold font-display text-white mb-3">Triagem de Resíduos com IA</h2>
                      <p className="text-muted-foreground text-sm max-w-md mb-8 leading-relaxed">
                        Não sabe onde descartar o lixo? Tire uma foto ou selecione o item abaixo e nossa inteligência artificial analisará o material instantaneamente.
                      </p>

                      <div className="flex flex-wrap gap-2.5 justify-center mb-8">
                        {aiResults.map((r, i) => (
                          <button
                            key={r.item}
                            onClick={() => setAiIndex(i)}
                            className={cn(
                              "px-5 py-2.5 rounded-xl text-xs font-bold border transition-all duration-300 cursor-pointer hover:scale-[1.02]",
                              aiIndex === i
                                ? "border-[#8cc63f] bg-[#8cc63f]/10 text-[#8cc63f] shadow-[0_0_15px_rgba(140,198,63,0.15)]"
                                : "border-[#222222] bg-[#1a1a1a]/40 text-muted-foreground hover:text-white hover:border-white/15",
                            )}
                          >
                            {r.item}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="min-h-[140px] flex items-center justify-center">
                      <AnimatePresence mode="wait">
                        {aiIndex !== null && (
                          <motion.div
                            key={aiIndex}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="w-full max-w-md rounded-2xl border border-[#8cc63f]/30 bg-gradient-to-br from-[#8cc63f]/10 to-transparent p-6 text-left shadow-xl relative"
                          >
                            <div className="absolute top-4 right-4 animate-pulse">
                              <Sparkles className="h-5 w-5 text-[#8cc63f]" />
                            </div>
                            <div className="text-xs font-black text-[#8cc63f] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                              <Sparkles className="h-3.5 w-3.5" /> Análise Concluída
                            </div>
                            <div className="text-base text-white/60 mb-1">
                              Item Detectado: <strong className="text-white">{aiResults[aiIndex].item}</strong>
                            </div>
                            <div className="text-2xl font-black mb-3 font-display">
                              Lixeira Correta: <span className="text-[#8cc63f] neon-text uppercase">{aiResults[aiIndex].bin}</span>
                            </div>
                            <p className="text-xs text-white/60 leading-relaxed border-t border-white/5 pt-3">
                              {aiResults[aiIndex].tip}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </ScrollReveal>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Scanner;
