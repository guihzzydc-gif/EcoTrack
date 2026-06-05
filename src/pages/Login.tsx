import { ArrowLeft, Leaf } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

const Login = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const error = searchParams.get('error');
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error("Preencha todos os campos!");
            return;
        }

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            toast.success("Login efetuado com sucesso!", {
                description: "Seja bem-vindo de volta ao EcoTrack Uni."
            });
            navigate("/ranking");
        }, 1500);
    };

    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0a0a0a] p-4 font-sans antialiased text-white relative">
            {/* Grid Background */}
            <div
                className="fixed inset-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(rgba(140, 198, 63, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(140, 198, 63, 0.05) 1px, transparent 1px)`,
                    backgroundSize: "50px 50px"
                }}
            ></div>

            <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-500 relative z-10">
                {/* Logo & Header */}
                <div className="flex flex-col items-center gap-4">
                    <div className="relative w-20 h-20 bg-[#8cc63f]/10 rounded-2xl flex items-center justify-center border border-[#8cc63f]/25 shadow-[0_0_30px_rgba(140,198,63,0.15)]">
                        <Leaf className="w-10 h-10 text-[#8cc63f]" />
                    </div>
                    <div className="text-center space-y-2">
                        <h1 className="text-3xl font-extrabold tracking-tight text-white font-display">
                            EcoTrack Uni
                        </h1>
                        <p className="text-neutral-400 text-sm">
                            Faça login com sua conta institucional para acessar o portal.
                        </p>
                    </div>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl text-sm text-center">
                        Sessão expirada. Faça login novamente.
                    </div>
                )}

                {/* Login Card */}
                <div className="bg-[#111111] border border-[#222222] rounded-3xl p-8 space-y-6 shadow-2xl relative overflow-hidden">
                    {/* Glowing effect */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-[#8cc63f]/5 blur-[50px] pointer-events-none rounded-full" />

                    <form onSubmit={handleLogin} className="space-y-4 relative">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">E-mail Acadêmico</label>
                            <input
                                type="email"
                                placeholder="aluno@universidade.edu.br"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full h-12 px-4 rounded-xl bg-black border border-[#222] text-sm text-white focus:outline-none focus:border-[#8cc63f] transition-colors"
                            />
                        </div>
                        
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Senha</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full h-12 px-4 rounded-xl bg-black border border-[#222] text-sm text-white focus:outline-none focus:border-[#8cc63f] transition-colors"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-12 bg-[#8cc63f] hover:bg-[#7bb135] text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-[#8cc63f]/10 active:scale-[0.98] mt-6"
                        >
                            {isLoading ? "Entrando..." : "Entrar na Conta"}
                        </Button>
                    </form>

                    <div className="pt-4 border-t border-[#222] text-center">
                        <p className="text-[11px] text-neutral-500 leading-relaxed">
                            Ao prosseguir, você concorda com nossos Termos de Uso e Políticas de Privacidade de dados acadêmicos.
                        </p>
                    </div>
                </div>

                {/* Back Link */}
                <div className="text-center">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Voltar ao início</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;

