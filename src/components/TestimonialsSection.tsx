import { motion } from "framer-motion";
import ScrollReveal from "./reactbits/ScrollReveal";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from "@/components/ui/accordion";

const testimonials = [
  {
    text: "O app mudou completamente como descarto resíduos no campus. Agora sei exatamente onde jogar cada coisa.",
    author: "Ana Silva",
    role: "Estudante de Engenharia",
  },
  {
    text: "Sistema prático e gamificado. Os pontos motivam muito e já troquei por horas complementares.",
    author: "Pedro Costa",
    role: "Estudante de Design",
  },
  {
    text: "A IA de identificação é impressionante. Simplificou muito meu dia a dia no descarte de resíduos.",
    author: "Julia Santos",
    role: "Estudante de Medicina",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="depoimentos" className="relative py-28 bg-[#0a0a0a]">
      <div className="container mx-auto px-4 max-w-4xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#8cc63f] font-bold mb-4">
              Depoimentos
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#8cc63f] mb-4 drop-shadow-[0_0_15px_rgba(140,198,63,0.3)]">
              O que os alunos dizem
            </h2>
            <p className="text-xl text-white/60">
              O impacto da sustentabilidade gamificada na comunidade acadêmica
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="bg-[#111111] border border-[#222222] rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#8cc63f]/5 to-transparent opacity-50 pointer-events-none" />
            
            <Accordion type="single" collapsible defaultValue="item-0" className="space-y-4">
              {testimonials.map((t, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`} 
                  className="border-b border-[#222222]/60 last:border-0"
                >
                  <AccordionTrigger className="hover:no-underline py-5 text-left group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#8cc63f]/10 flex items-center justify-center text-[#8cc63f] font-bold border border-[#8cc63f]/20 group-hover:scale-105 transition-transform duration-300">
                        {t.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-white group-hover:text-[#8cc63f] transition-colors">
                          {t.author}
                        </div>
                        <div className="text-xs text-white/50">
                          {t.role}
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-white/70 text-sm pl-16 pb-6 leading-relaxed">
                    "{t.text}"
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default TestimonialsSection;
