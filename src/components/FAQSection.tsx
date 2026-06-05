import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import ScrollReveal from "./reactbits/ScrollReveal";

const faqs = [
  {
    q: "O bot é gratuito?",
    a: "Sim! Temos um plano Free com recursos essenciais. Para funcionalidades avançadas como anti-raid com IA, confira nossos planos Pro e Enterprise.",
  },
  {
    q: "Como adicionar ao Discord?",
    a: "Basta clicar no botão 'Adicionar ao Discord' e autorizar o bot no seu servidor. A configuração é automática e leva menos de 1 minuto.",
  },
  {
    q: "Funciona em servidores grandes?",
    a: "Sim! O Wyz Bots foi projetado para escalar. Nosso plano Enterprise suporta servidores com milhares de membros sem perda de performance.",
  },
  {
    q: "O dashboard é seguro?",
    a: "Absolutamente. Utilizamos criptografia de ponta a ponta e autenticação segura via Discord OAuth2. Seus dados estão sempre protegidos.",
  },
  {
    q: "Tem suporte?",
    a: "Sim! Oferecemos suporte via servidor Discord para todos os planos. Planos Pro e Enterprise têm suporte prioritário e dedicado.",
  },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-28">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-display">
              Perguntas Frequentes
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Tire suas dúvidas sobre o Wyz Bots.
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <div className="glass rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left text-sm font-medium text-foreground hover:bg-secondary/30 transition-colors"
                >
                  {faq.q}
                  <motion.div
                    animate={{ rotate: open === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
