import {
  QrCode,
  Trophy,
  Camera,
  MapPin,
  BarChart3,
  Recycle,
  Sparkles,
  Zap,
  Users
} from "lucide-react";
import ScrollReveal from "./reactbits/ScrollReveal";
import { Link } from "react-router-dom";

const features = [
  {
    icon: QrCode,
    title: "QR Code nas lixeiras",
    description: "Escaneie e descubra o que pode ser descartado, o nível da lixeira e dicas ambientais em tempo real.",
  },
  {
    icon: Trophy,
    title: "Sistema de pontos",
    description: "Ganhe pontos ecológicos, suba no ranking e troque por horas complementares, cupons e brindes.",
  },
  {
    icon: Camera,
    title: "IA de identificação",
    description: "Tire uma foto do item e a IA sugere o descarte correto instantaneamente.",
  },
  {
    icon: MapPin,
    title: "Mapa do campus",
    description: "Localize a lixeira certa mais próxima em segundos, com status em tempo real.",
  },
  {
    icon: BarChart3,
    title: "Painel administrativo",
    description: "Mapa de lotação, horários de pico e relatórios para decisões mais eficientes.",
  },
  {
    icon: Recycle,
    title: "Reporte coleta",
    description: "Avise quando uma lixeira está cheia e acompanhe a coleta em tempo real.",
  },
  {
    icon: Sparkles,
    title: "Gamificação",
    description: "Sistema de recompensas e rankings para motivar descarte consciente.",
  },
  {
    icon: Zap,
    title: "Tempo real",
    description: "Todas as informações atualizadas instantaneamente para toda a comunidade.",
  },
  {
    icon: Users,
    title: "Comunidade",
    description: "Conecte alunos, funcionários e equipe de limpeza em uma única plataforma.",
  },
];

const AboutSection = () => {
  return (
    <section id="recursos" className="relative py-28 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#8cc63f] mb-4 drop-shadow-[0_0_15px_rgba(140,198,63,0.3)]">
              Funcionalidades Poderosas
            </h2>
            <p className="text-xl text-white/60">
              Tudo que seu campus precisa para reciclar melhor em um só lugar
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.title} delay={i * 0.05}>
                <div className="group relative bg-[#111111] border border-[#222222] rounded-2xl p-6 transition-all duration-300 hover:border-[#8cc63f]/50 hover:shadow-[0_0_30px_rgba(140,198,63,0.15)] hover:-translate-y-1 cursor-pointer overflow-hidden h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#8cc63f]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-[#8cc63f]/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-[#8cc63f]" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#8cc63f] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="text-center mt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Link to="/lista">
            <button className="relative px-8 py-3 rounded-lg border border-[#8cc63f]/50 text-[#8cc63f] font-semibold hover:bg-[#8cc63f] hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(140,198,63,0.1)] hover:shadow-[0_0_30px_rgba(140,198,63,0.3)] bg-transparent overflow-hidden group">
              <span className="relative z-10 italic">Ver Todos os Recursos</span>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
