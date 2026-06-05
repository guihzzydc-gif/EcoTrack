import React from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Terms = () => {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-[#8cc63f]/30">
            {/* Grid Background */}
            <div
                className="fixed inset-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(rgba(140, 198, 63, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(140, 198, 63, 0.03) 1px, transparent 1px)`,
                    backgroundSize: "50px 50px"
                }}
            ></div>

            <Navbar />

            <main className="relative mx-auto max-w-4xl px-6 py-32">
                <div className="mb-12">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-[#8cc63f]/60 hover:text-[#8cc63f] transition-colors mb-8 group"
                    >
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        <span>Voltar para o Início</span>
                    </Link>

                    <h1
                        className="text-4xl md:text-5xl font-bold text-[#8cc63f] mb-4 font-display"
                        style={{
                            textShadow: "rgba(140, 198, 63, 0.5) 0px 0px 10px, rgba(140, 198, 63, 0.3) 0px 0px 20px"
                        }}
                    >
                        Termos de Uso
                    </h1>
                    <p className="text-white/60">Última atualização: Junho de 2026</p>
                </div>

                <section className="space-y-10 text-white/80 leading-relaxed">
                    <div className="p-6 rounded-xl border border-[#8cc63f]/20 bg-[#8cc63f]/5 backdrop-blur-sm">
                        <p>
                            Estes Termos de Uso regem o acesso e uso do EcoTrack Uni. Ao utilizar nossa plataforma e escanear lixeiras no campus, você declara que concorda com estes termos em sua totalidade.
                        </p>
                    </div>

                    <div className="grid gap-10">
                        <div>
                            <h2 className="text-xl font-semibold text-[#8cc63f] mb-3 flex items-center gap-2 font-display">
                                <span className="w-1.5 h-6 bg-[#8cc63f] rounded-full"></span>
                                Partes contratantes
                            </h2>
                            <p className="pl-4 border-l border-white/10">
                                Estes Termos são celebrados entre a administração do EcoTrack Uni e a comunidade acadêmica (alunos, professores, funcionários e terceirizados) que utiliza nossos serviços.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-[#8cc63f] mb-3 flex items-center gap-2 font-display">
                                <span className="w-1.5 h-6 bg-[#8cc63f] rounded-full"></span>
                                Aceitação
                            </h2>
                            <p className="pl-4 border-l border-white/10">
                                Ao realizar login com seu e-mail institucional ou escanear códigos de descarte, você concorda com estes Termos, a Política de Privacidade e as diretrizes de descarte ecológico vigentes na instituição.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-[#8cc63f] mb-3 flex items-center gap-2 font-display">
                                <span className="w-1.5 h-6 bg-[#8cc63f] rounded-full"></span>
                                O serviço oferecido
                            </h2>
                            <p className="pl-4 border-l border-white/10">
                                O EcoTrack Uni fornece mapeamento de pontos de coleta seletiva, identificador de resíduos por inteligência artificial, logs de descartes efetuados e um sistema de gamificação com recompensas (como horas complementares ou brindes ecológicos).
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-[#8cc63f] mb-3 flex items-center gap-2 font-display">
                                <span className="w-1.5 h-6 bg-[#8cc63f] rounded-full"></span>
                                Conduta e integridade da gamificação
                            </h2>
                            <p className="pl-4 border-l border-white/10">
                                Tentativas de fraudar o sistema de pontuação (como escanear o mesmo QR code repetidamente sem realizar o descarte físico correspondente, ou burlar a IA de triagem) resultarão em anulação dos pontos acumulados e possível suspensão da conta no portal.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-[#8cc63f] mb-3 flex items-center gap-2 font-display">
                                <span className="w-1.5 h-6 bg-[#8cc63f] rounded-full"></span>
                                Recompensas e horas complementares
                            </h2>
                            <p className="pl-4 border-l border-white/10">
                                O resgate de horas complementares está sujeito à validação da coordenação de cada curso. Os brindes físicos dependem da disponibilidade de estoque junto à secretaria de sustentabilidade do campus.
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Terms;
