import React from "react";
import { ArrowLeft, ShieldCheck, Mail, Database, Share2, CreditCard, Cookie, Gavel, Lock, UserCheck, Clock, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Privacy = () => {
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
                        Política de Privacidade
                    </h1>
                    <p className="text-white/60">Última atualização: Junho de 2026</p>
                </div>

                <section className="space-y-10 text-white/80 leading-relaxed">
                    <div className="p-6 rounded-xl border border-[#8cc63f]/20 bg-[#8cc63f]/5 backdrop-blur-sm">
                        <p>
                            Esta Política de Privacidade descreve como coletamos, usamos, compartilhamos e protegemos dados pessoais no EcoTrack Uni. Ao usar nossos serviços, você concorda com estas práticas de privacidade.
                        </p>
                    </div>

                    <div className="grid gap-10">
                        <div>
                            <h2 className="text-xl font-semibold text-[#8cc63f] mb-3 flex items-center gap-2 font-display">
                                <ShieldCheck className="w-5 h-5 text-[#8cc63f]" />
                                Encarregado e contato
                            </h2>
                            <p className="pl-4 border-l border-white/10">
                                Controlador: Coordenação de TI e Sustentabilidade da Universidade. Encarregado de Proteção de Dados (DPO): contato disponível através do e-mail de suporte institucional.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-[#8cc63f] mb-3 flex items-center gap-2 font-display">
                                <Database className="w-5 h-5 text-[#8cc63f]" />
                                Dados que coletamos
                            </h2>
                            <ul className="list-none space-y-3 pl-4 border-l border-white/10">
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#8cc63f] mt-2 shrink-0"></span>
                                    <span>Dados de conta institucional (nome, curso, semestre e e-mail acadêmico).</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#8cc63f] mt-2 shrink-0"></span>
                                    <span>Histórico de descartes e resgates efetuados.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#8cc63f] mt-2 shrink-0"></span>
                                    <span>Fotos submetidas na ferramenta de IA (não retemos as imagens, apenas analisamos o tipo de resíduo).</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#8cc63f] mt-2 shrink-0"></span>
                                    <span>Logs de conexões para auditoria de segurança e integridade do ranking.</span>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-[#8cc63f] mb-3 flex items-center gap-2 font-display">
                                <Mail className="w-5 h-5 text-[#8cc63f]" />
                                Como usamos os dados
                            </h2>
                            <ul className="list-none space-y-3 pl-4 border-l border-white/10">
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#8cc63f] mt-2 shrink-0"></span>
                                    <span>Calcular pontuações e validar a posição no ranking universitário.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#8cc63f] mt-2 shrink-0"></span>
                                    <span>Processar solicitações de horas complementares e emissão de cupons de cantina.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#8cc63f] mt-2 shrink-0"></span>
                                    <span>Prevenir fraudes e tentativas de burlar o descarte correto.</span>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-[#8cc63f] mb-3 flex items-center gap-2 font-display">
                                <Share2 className="w-5 h-5 text-[#8cc63f]" />
                                Compartilhamento de dados
                            </h2>
                            <p className="pl-4 border-l border-white/10">
                                Seus dados nunca são vendidos a terceiros. Eles são compartilhados exclusivamente com o setor administrativo da instituição de ensino para a liberação de benefícios e horas complementares acadêmicas.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-[#8cc63f] mb-3 flex items-center gap-2 font-display">
                                <Cookie className="w-5 h-5 text-[#8cc63f]" />
                                Cookies e sessões
                            </h2>
                            <p className="pl-4 border-l border-white/10">
                                Coletamos cookies estritamente necessários para manter o seu login ativo e suas preferências de navegação salvas localmente no navegador.
                            </p>
                        </div>

                        <div className="p-6 rounded-xl border border-[#8cc63f]/20 bg-[#8cc63f]/5 backdrop-blur-sm">
                            <h2 className="text-xl font-semibold text-[#8cc63f] mb-4 flex items-center gap-2 font-display">
                                <Gavel className="w-5 h-5 text-[#8cc63f]" />
                                Base legal (LGPD)
                            </h2>
                            <p className="text-white/70 mb-4">
                                Todo o tratamento de dados pessoais no EcoTrack Uni está fundamentado na LGPD (Lei Geral de Proteção de Dados):
                            </p>
                            <ul className="list-none space-y-3 pl-4">
                                <li className="flex items-center gap-3 text-white/60">
                                    <span className="w-2 h-2 rounded-full bg-[#8cc63f]"></span>
                                    <span>Execução de contrato/regulamento de atividades acadêmicas.</span>
                                </li>
                                <li className="flex items-center gap-3 text-white/60">
                                    <span className="w-2 h-2 rounded-full bg-[#8cc63f]"></span>
                                    <span>Consentimento explícito ao cadastrar e-mail institucional.</span>
                                </li>
                                <li className="flex items-center gap-3 text-white/60">
                                    <span className="w-2 h-2 rounded-full bg-[#8cc63f]"></span>
                                    <span>Interesse legítimo institucional de controle ambiental.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Privacy;
