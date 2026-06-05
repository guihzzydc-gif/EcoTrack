import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";

const Footer = () => {
    return (
        <footer className="relative w-full border-t border-[#8cc63f]/20 bg-black mt-20">
            <div className="mx-auto max-w-6xl p-8 lg:p-12 lg:px-16">
                <div className="flex flex-col gap-10 md:flex-row items-start justify-between">
                    <div className="flex flex-col max-w-md">
                        <div className="flex items-center gap-2 mb-2">
                            <Leaf className="w-8 h-8 text-[#8cc63f]" />
                            <h2 className="text-3xl font-bold text-[#8cc63f] drop-shadow-[0_0_15px_rgba(140,198,63,0.3)]">
                                EcoTrack Uni
                            </h2>
                        </div>
                        <p className="text-[#8cc63f]/60 text-sm min-h-[20px]">
                            Desde 2025 - Transformando sustentabilidade em ação!
                            <span className="animate-pulse text-[#8cc63f]"></span>
                        </p>
                        <p className="text-white/40 text-xs mt-4 leading-relaxed">
                            EcoTrack Uni é uma plataforma independente de gestão de resíduos universitários. Conectando toda a comunidade acadêmica para um futuro mais sustentável.
                        </p>
                    </div>

                    <div className="flex flex-col gap-8 md:flex-row md:gap-16">
                        <div className="flex flex-col">
                            <span className="text-lg font-semibold mb-3 text-[#8cc63f]">Navegação</span>
                            <Link className="text-white/60 hover:text-[#8cc63f] transition-colors py-1" to="/">
                                Início
                            </Link>
                            <Link className="text-white/60 hover:text-[#8cc63f] transition-colors py-1" to="/map">
                                Mapa
                            </Link>
                            <Link className="text-white/60 hover:text-[#8cc63f] transition-colors py-1" to="/scanner">
                                Scanner
                            </Link>
                            <Link className="text-white/60 hover:text-[#8cc63f] transition-colors py-1" to="/ranking">
                                Ranking
                            </Link>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-lg font-semibold mb-3 text-[#8cc63f]">Recursos</span>
                            <a className="text-white/60 hover:text-[#8cc63f] transition-colors py-1" href="/#recursos">
                                Funcionalidades
                            </a>
                            <a className="text-white/60 hover:text-[#8cc63f] transition-colors py-1" href="/#estatisticas">
                                Estatísticas
                            </a>
                            <Link className="text-white/60 hover:text-[#8cc63f] transition-colors py-1" to="/admin">
                                Painel Admin
                            </Link>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-lg font-semibold mb-3 text-[#8cc63f]">Suporte</span>
                            <Link className="text-white/60 hover:text-[#8cc63f] transition-colors py-1" to="/terms">
                                Termos de Uso
                            </Link>
                            <Link className="text-white/60 hover:text-[#8cc63f] transition-colors py-1" to="/privacy">
                                Privacidade
                            </Link>
                            <a className="text-white/60 hover:text-[#8cc63f] transition-colors py-1" href="mailto:contato@ecotrack.edu">
                                Contato
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[#8cc63f]/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/40 text-sm">
                        © 2025 - {new Date().getFullYear()} EcoTrack Uni. Todos os direitos reservados.
                    </p>
                    <div className="flex items-center gap-3 text-white/30 text-xs">
                        <span className="flex items-center gap-1">
                            <Leaf className="w-3 h-3 text-[#8cc63f]" />
                            Sustentabilidade
                        </span>
                        <span>·</span>
                        <span>Tecnologia</span>
                        <span>·</span>
                        <span>Educação</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
