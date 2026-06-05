import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import LogPanel from "./LogPanel";
import GradientText from "./reactbits/GradientText";
import Aurora from "./reactbits/Aurora";
import SplitText from "./reactbits/SplitText";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* Aurora background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <Aurora
          colorStops={["#8cc63f", "#5a8f29", "#8cc63f"]}
          amplitude={1.2}
          blend={0.6}
          speed={0.5}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-center lg:text-left"
          >


            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight mb-6 font-display">
              <SplitText delay={0.1} className="inline-block" textAlign="left">
                Reciclar virou um jogo
              </SplitText>{" "}
              <br className="hidden sm:block" />
              <GradientText
                colors={["#8cc63f", "#5a8f29", "#8cc63f"]}
                animationSpeed={6}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display"
              >
                <SplitText delay={0.5} className="inline-block" textAlign="left">
                  dentro da universidade!
                </SplitText>
              </GradientText>
            </h1>

            <div className="text-base sm:text-lg text-muted-foreground max-w-lg mb-10 leading-relaxed">
              <SplitText delay={0.7} textAlign="left" className="text-muted-foreground">
                EcoTrack Uni conecta alunos, funcionários e equipe de limpeza em um único app: mapeie lixeiras, escaneie QR codes, descarte certo e ganhe recompensas reais.
              </SplitText>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="/scanner"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#8cc63f] text-white font-semibold text-sm transition-all duration-200 hover:bg-[#8cc63f]/90"
              >
                Escanear Lixeira
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="/map"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl glass text-foreground font-semibold text-sm transition-all duration-200 hover:bg-secondary"
              >
                Ver Mapa do Campus
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <div className="animate-float">
              <LogPanel />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
