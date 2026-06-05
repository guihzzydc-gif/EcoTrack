import { motion } from "framer-motion";
import { Users, Trash2, TrendingUp, Leaf } from "lucide-react";
import ScrollReveal from "./reactbits/ScrollReveal";

const stats = [
  {
    icon: Users,
    value: "2.4k",
    label: "Alunos ativos",
    change: "+12% este mês",
    color: "#8cc63f",
  },
  {
    icon: Trash2,
    value: "180",
    label: "Lixeiras mapeadas",
    change: "+8 novas",
    color: "#5a8f29",
  },
  {
    icon: TrendingUp,
    value: "94%",
    label: "Descarte correto",
    change: "+3% de melhoria",
    color: "#8cc63f",
  },
  {
    icon: Leaf,
    value: "12t",
    label: "Reciclado em 2025",
    change: "+2.1t desde 2024",
    color: "#5a8f29",
  },
];

const StatsSection = () => {
  return (
    <section id="estatisticas" className="relative py-28 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#8cc63f] mb-4 drop-shadow-[0_0_15px_rgba(140,198,63,0.3)]">
              Impacto Real
            </h2>
            <p className="text-xl text-white/60">
              Resultados que transformam o campus
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <ScrollReveal key={stat.label} delay={i * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="relative group bg-[#111111] border border-[#222222] rounded-2xl p-8 transition-all duration-300 hover:border-[#8cc63f]/50 hover:shadow-[0_0_30px_rgba(140,198,63,0.15)] overflow-hidden"
                >
                  {/* Background gradient */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at top right, ${stat.color}15, transparent 70%)`,
                    }}
                  />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `${stat.color}15`,
                      }}
                    >
                      <Icon
                        className="w-7 h-7 transition-colors"
                        style={{ color: stat.color }}
                      />
                    </div>

                    {/* Value */}
                    <div className="mb-2">
                      <span
                        className="text-5xl font-bold font-display transition-all duration-300"
                        style={{
                          color: stat.color,
                          textShadow: `0 0 20px ${stat.color}40`,
                        }}
                      >
                        {stat.value}
                      </span>
                    </div>

                    {/* Label */}
                    <div className="text-white/80 font-medium mb-3 uppercase text-xs tracking-wider">
                      {stat.label}
                    </div>

                    {/* Change indicator */}
                    <div className="flex items-center gap-2 text-xs text-white/50">
                      <div
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{ backgroundColor: stat.color }}
                      />
                      {stat.change}
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <a href="/ranking">
            <button className="relative px-8 py-4 rounded-xl bg-[#8cc63f] text-white font-bold text-lg hover:bg-[#5a8f29] transition-all duration-300 shadow-[0_0_25px_rgba(140,198,63,0.3)] hover:shadow-[0_0_40px_rgba(140,198,63,0.5)] group overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                Ver Ranking Completo
                <TrendingUp className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
