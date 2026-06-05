import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Medal, Award, Gift, Coffee, GraduationCap, Sparkles, Info, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const top = [
  { rank: 2, name: "Marina S.", course: "Bio · 4º sem", points: 2840, avatar: "MS" },
  { rank: 1, name: "Lucas R.", course: "Eng. Amb · 6º sem", points: 3120, avatar: "LR" },
  { rank: 3, name: "Ana C.", course: "Arquitetura · 3º sem", points: 2510, avatar: "AC" },
];

const rest = [
  { rank: 4, name: "João P.", course: "ADS · 2º sem", points: 2180, avatar: "JP" },
  { rank: 5, name: "Camila T.", course: "Direito · 5º sem", points: 2045, avatar: "CT" },
  { rank: 6, name: "Rafael M.", course: "Eng. Civil · 7º sem", points: 1890, avatar: "RM" },
  { rank: 7, name: "Beatriz L.", course: "Psicologia · 4º sem", points: 1720, avatar: "BL" },
  { rank: 8, name: "Você", course: "ADS · 3º sem", points: 1485, avatar: "EU", me: true },
  { rank: 9, name: "Diego F.", course: "Eng. Mec · 8º sem", points: 1340, avatar: "DF" },
];

const rewardsList = [
  { icon: GraduationCap, name: "Horas Complementares", cost: 1000, desc: "5 horas complementares enviadas diretamente à coordenação do seu curso." },
  { icon: Coffee, name: "Cupom de Desconto Cantina", cost: 500, desc: "R$ 15,00 de desconto em qualquer refeição ou lanche na cantina central." },
  { icon: Gift, name: "Kit Ecológico EcoTrack", cost: 2500, desc: "Uma garrafa térmica exclusiva, ecobag de algodão orgânico e caderno reciclado." },
];

const Ranking = () => {
  const [userPoints, setUserPoints] = useState(1485);

  const handleRedeemReward = (rewardName: string, cost: number) => {
    if (userPoints >= cost) {
      setUserPoints((prev) => prev - cost);
      toast.success(`Resgate concluído!`, {
        description: `Você adquiriu o cupom de "${rewardName}" por ${cost} pontos. Verifique seu e-mail institucional para obter o código de ativação.`,
        duration: 5000,
      });
    } else {
      toast.error("Pontos insuficientes!", {
        description: "Você não possui pontos suficientes para resgatar esta recompensa.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-[#8cc63f]/30 selection:text-white">
      <Navbar />

      <main className="container mx-auto px-4 pt-36 pb-24 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[#8cc63f]/10 border border-[#8cc63f]/20 text-[#8cc63f] text-[10px] font-bold uppercase tracking-widest">
              <Info size={12} /> Gamificação Ecológica
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-4 font-display tracking-tight">
              Ranking <span className="text-[#8cc63f] neon-text">Sustentável</span>
            </h1>
            <p className="text-muted-foreground text-base max-w-lg mx-auto">
              Descubra os alunos que mais pontuaram descartando de forma correta e troque seus pontos por prêmios e benefícios universitários.
            </p>
          </div>
        </ScrollReveal>

        {/* Podium section */}
        <div className="grid grid-cols-3 gap-3 md:gap-8 max-w-3xl mx-auto mb-16 items-end pt-10">
          {top.map((p, i) => {
            const isFirst = p.rank === 1;
            const heights = ["h-36 md:h-44", "h-48 md:h-60", "h-28 md:h-36"]; // heights for 2nd, 1st, 3rd
            const colors = [
              "from-zinc-500/25 via-zinc-800/10 to-transparent border-zinc-500/30",
              "from-[#8cc63f]/30 via-[#8cc63f]/5 to-transparent border-[#8cc63f]/50 shadow-[0_0_40px_rgba(140,198,63,0.1)]",
              "from-amber-700/20 via-amber-900/5 to-transparent border-amber-700/30",
            ];
            
            return (
              <ScrollReveal key={p.rank} delay={i * 0.1}>
                <div className="flex flex-col items-center">
                  {/* Avatar Circle */}
                  <div className={cn(
                    "relative grid place-items-center rounded-2xl mb-4 transition-all duration-300",
                    isFirst ? "h-20 w-20 md:h-28 md:w-28 bg-[#8cc63f]/20 border-2 border-[#8cc63f] shadow-[0_0_20px_rgba(140,198,63,0.3)]" : "h-16 w-16 md:h-20 md:w-20 bg-[#111] border border-[#222]",
                  )}>
                    <span className={cn(
                      "font-display font-black text-white",
                      isFirst ? "text-2xl md:text-3xl" : "text-lg md:text-xl",
                    )}>{p.avatar}</span>
                    
                    {isFirst && (
                      <div className="absolute -top-3.5 -right-2">
                        <div className="grid place-items-center h-8 w-8 rounded-xl bg-black border-2 border-[#8cc63f] shadow-lg">
                          <Trophy className="h-4 w-4 text-[#8cc63f]" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Member info */}
                  <div className="text-center mb-3 px-1">
                    <div className="font-bold text-white text-xs md:text-base truncate max-w-[100px] md:max-w-[150px]">{p.name}</div>
                    <div className="text-[9px] md:text-xs text-white/50 truncate max-w-[100px] md:max-w-[150px]">{p.course}</div>
                    <div className={cn("mt-1.5 font-display font-black", isFirst ? "text-lg md:text-2xl text-[#8cc63f]" : "text-sm md:text-lg text-white")}>
                      {p.points.toLocaleString()} <span className="text-[10px] font-normal text-white/40">pts</span>
                    </div>
                  </div>

                  {/* Pedestal Column */}
                  <div className={cn(
                    "w-full rounded-t-3xl border-t border-x bg-gradient-to-t flex items-center justify-center",
                    heights[i], colors[i],
                  )}>
                    <span className="font-display font-black text-4xl md:text-6xl text-white/10 select-none">{p.rank}</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
          {/* General Leaderboard */}
          <ScrollReveal delay={0.1}>
            <div className="bg-[#111111] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden">
              <div className="px-6 py-5 border-b border-[#222222] flex items-center justify-between">
                <h2 className="font-bold text-white font-display text-lg">Classificação Geral</h2>
                <span className="text-xs text-white/40 font-semibold uppercase tracking-wider">Mês Vigente</span>
              </div>
              
              <div className="divide-y divide-[#222222]/50">
                {rest.map((p, i) => (
                  <div
                    key={p.rank}
                    className={cn(
                      "flex items-center gap-4 px-6 py-4 transition-colors duration-200",
                      p.me ? "bg-[#8cc63f]/5 border-l-4 border-l-[#8cc63f]" : "hover:bg-white/5",
                    )}
                  >
                    <div className="w-8 text-center font-mono text-sm font-semibold text-white/40">{p.rank}</div>
                    
                    <div className={cn(
                      "grid h-10 w-10 place-items-center rounded-xl font-bold text-sm",
                      p.me ? "bg-[#8cc63f] text-white shadow-md shadow-[#8cc63f]/10" : "bg-[#222] text-white/80",
                    )}>
                      {p.avatar}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm text-white flex items-center gap-2">
                        {p.name}
                        {p.me && (
                          <span className="text-[9px] font-black px-2 py-0.5 rounded-lg bg-[#8cc63f]/20 text-[#8cc63f] uppercase tracking-wider border border-[#8cc63f]/30">
                            Você
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-white/40">{p.course}</div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-display font-black text-white">{p.points.toLocaleString()}</div>
                      <div className="text-[9px] uppercase tracking-widest text-white/40 font-bold">pontos</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* User points and rewards */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-6">
              {/* Point balance card */}
              <div className="rounded-3xl border border-[#8cc63f]/30 bg-gradient-to-br from-[#8cc63f]/15 to-transparent p-6 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#8cc63f]/5 blur-[40px] pointer-events-none rounded-full" />
                <div className="flex items-center gap-2 text-xs text-[#8cc63f] uppercase tracking-widest font-black">
                  <Sparkles className="h-4 w-4 animate-pulse" /> Seus Pontos Ecológicos
                </div>
                <div className="mt-3 font-display text-5xl font-black text-gradient-primary">
                  {userPoints.toLocaleString()}
                </div>
                <div className="text-xs text-white/50 mt-1 font-semibold">+85 pontos acumulados esta semana</div>
              </div>

              {/* Rewards shop card */}
              <div className="rounded-3xl border border-[#222222] bg-[#111] p-6 shadow-2xl relative overflow-hidden">
                <h3 className="font-bold text-white font-display text-lg mb-5 flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#8cc63f]" />
                  Loja de Recompensas
                </h3>
                
                <div className="space-y-4">
                  {rewardsList.map((r) => {
                    const canAfford = userPoints >= r.cost;
                    const Icon = r.icon;
                    return (
                      <div key={r.name} className="flex flex-col gap-3 p-4 rounded-2xl bg-[#1a1a1a]/60 border border-[#222]/80 hover:border-white/5 transition-colors">
                        <div className="flex items-start gap-3">
                          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#8cc63f]/10 border border-[#8cc63f]/25 text-[#8cc63f] shrink-0">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-bold text-white leading-tight">{r.name}</div>
                            <p className="text-[11px] text-white/50 mt-1 leading-relaxed">{r.desc}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-2 pt-3 border-t border-white/5">
                          <span className="text-xs font-mono font-bold text-white/60">{r.cost} pts</span>
                          <button
                            onClick={() => handleRedeemReward(r.name, r.cost)}
                            disabled={!canAfford}
                            className={cn(
                              "text-xs font-bold px-4 py-2 rounded-xl transition-all duration-300 cursor-pointer shadow-md",
                              canAfford
                                ? "bg-[#8cc63f] text-white hover:bg-[#7bb135] hover:scale-[1.02] shadow-[#8cc63f]/10"
                                : "bg-[#222] text-white/30 border border-white/5 cursor-not-allowed",
                            )}
                          >
                            Resgatar
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Ranking;
