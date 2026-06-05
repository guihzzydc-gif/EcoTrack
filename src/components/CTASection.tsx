import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Trophy, QrCode, ArrowRight, Leaf } from "lucide-react";
import ScrollReveal from "./reactbits/ScrollReveal";

const CTASection = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-black border-t border-[#8cc63f]/10">
      {/* Light effect behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#8cc63f]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[#8cc63f]/20 bg-[#8cc63f]/5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8cc63f] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8cc63f]" />
            </span>
            <span className="text-xs font-semibold text-[#8cc63f] uppercase tracking-wider">
              Junte-se a 2.4k alunos
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight font-display">
            Transforme seu <br />
            <span className="text-gradient-primary">impacto ambiental</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Cadastre-se com seu e-mail institucional e comece a acumular pontos por cada descarte consciente. Sustentabilidade começa com pequenas ações.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/ranking"
              className="group w-full sm:w-auto px-8 py-4 bg-[#8cc63f] hover:bg-[#7bb135] text-white font-bold rounded-xl shadow-[0_0_20px_rgba(140,198,63,0.3)] transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2.5 text-base"
            >
              <Trophy className="h-5 w-5" />
              Ver Ranking Completo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            
            <Link
              to="/scanner"
              className="w-full sm:w-auto px-8 py-4 bg-[#111] hover:bg-[#222] border border-[#333] hover:border-[#8cc63f]/40 text-white font-bold rounded-xl transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2.5 text-base"
            >
              <QrCode className="h-5 w-5 text-[#8cc63f]" />
              Escanear QR Code
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CTASection;
