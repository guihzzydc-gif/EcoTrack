import { useState } from "react";
import { Info, ChevronDown, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

type BillingCycle = "mensal" | "trimestral" | "anual";

interface Addon {
    id: string;
    name: string;
    description: string;
    prices: {
        mensal: number;
        trimestral: number;
        anual: number;
    };
    fixed?: boolean;
    extra?: boolean;
}

const addons: Addon[] = [
    {
        id: "base",
        name: "Wyz Bot",
        description: "Recursos base do bot",
        prices: {
            mensal: 20.00,
            trimestral: 50.00,
            anual: 180.00,
        },
        fixed: true,
    },
    {
        id: "tools",
        name: "Ferramentas",
        description: "Ferramentas administrativas avançadas",
        prices: {
            mensal: 10.00,
            trimestral: 10.00,
            anual: 10.00,
        },
        extra: true,
    },
    {
        id: "selfbot",
        name: "SelfBot",
        description: "Automação pessoal e utilitários",
        prices: {
            mensal: 30.00,
            trimestral: 30.00,
            anual: 30.00,
        },
        extra: true,
    },
    {
        id: "fivem",
        name: "FiveM",
        description: "Integração completa com servidores FiveM",
        prices: {
            mensal: 25.00,
            trimestral: 25.00,
            anual: 25.00,
        },
        extra: true,
    },
];

const PricingSection = () => {
    const navigate = useNavigate();
    const [billingCycle, setBillingCycle] = useState<BillingCycle>("mensal");
    const [selectedAddons, setSelectedAddons] = useState<string[]>(["base"]);

    const toggleAddon = (id: string) => {
        if (id === "base") return;
        setSelectedAddons((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const getPriceForPeriod = (addon: Addon) => {
        return addon.prices[billingCycle];
    };

    const calculateTotal = () => {
        return addons
            .filter((addon) => selectedAddons.includes(addon.id))
            .reduce((sum, addon) => sum + getPriceForPeriod(addon), 0);
    };

    const getPeriodText = () => {
        if (billingCycle === "trimestral") return "a cada 3 meses";
        if (billingCycle === "anual") return "por ano";
        return "por mês";
    };

    return (
        <section id="planos" className="py-24 bg-[#0a0a0a]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#bc224d] mb-4 drop-shadow-[0_0_15px_rgba(255,26,26,0.3)]">
                        Monte Seu Plano
                    </h2>
                    <p className="text-xl text-white/60">
                        Escolha o plano ideal e adicione os extras que você precisa
                    </p>
                </div>

                <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div id="pricing" className="flex flex-col gap-6 w-full items-center">
                        {/* Billing Toggle */}
                        <div className="flex gap-2 items-center border border-[#bc224d]/20 rounded-full p-1 w-full bg-black/50">
                            {(["mensal", "trimestral", "anual"] as BillingCycle[]).map((cycle) => (
                                <div
                                    key={cycle}
                                    onClick={() => setBillingCycle(cycle)}
                                    className={cn(
                                        "relative w-full py-2.5 rounded-3xl text-center items-center cursor-pointer transition-all duration-300 font-medium",
                                        billingCycle === cycle
                                            ? "bg-[#bc224d] text-black shadow-[0_0_20px_rgba(255,26,26,0.4)]"
                                            : "text-white/70 hover:text-white hover:bg-[#bc224d]/10"
                                    )}
                                >
                                    <span className="capitalize">{cycle}</span>
                                    {cycle === "trimestral" && (
                                        <span className={cn(
                                            "absolute right-1 bottom-7 md:right-4 md:bottom-2.5 text-[10px] font-medium",
                                            billingCycle === cycle ? "text-black/60" : "text-white/40"
                                        )}>
                                            x3
                                        </span>
                                    )}
                                    {cycle === "anual" && (
                                        <span className={cn(
                                            "absolute right-1 bottom-7 md:right-4 md:bottom-2.5 text-[10px] font-medium",
                                            billingCycle === cycle ? "text-black/60" : "text-white/40"
                                        )}>
                                            x12
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Addons List */}
                        <div className="flex flex-col gap-3 w-full">
                            {addons.map((addon) => (
                                <div
                                    key={addon.id}
                                    onClick={() => toggleAddon(addon.id)}
                                    className={cn(
                                        "relative flex flex-col border rounded-xl transition-all duration-300 w-full cursor-pointer",
                                        selectedAddons.includes(addon.id)
                                            ? "bg-[#bc224d]/10 border-[#bc224d]/50 shadow-[0_0_15px_rgba(255,26,26,0.1)]"
                                            : "border-[#bc224d]/10 hover:border-[#bc224d]/30 hover:bg-[#bc224d]/5"
                                    )}
                                >
                                    <div className="flex gap-4 items-center p-4 w-full">
                                        <input
                                            type="checkbox"
                                            className="w-5 h-5 shrink-0 accent-[#bc224d] cursor-pointer"
                                            checked={selectedAddons.includes(addon.id)}
                                            readOnly
                                        />
                                        <div className="flex flex-col flex-1 pointer-events-none">
                                            <span className="flex items-center gap-2 text-white font-medium">
                                                {addon.name}
                                                {addon.fixed && (
                                                    <div className="uppercase text-[10px] text-[#bc224d] bg-[#bc224d]/20 font-bold rounded-md px-2 py-0.5">
                                                        FIXO
                                                    </div>
                                                )}
                                                {addon.extra && (
                                                    <div className="uppercase text-[10px] bg-gradient-to-r from-[#bc224d] to-[#ff6b6b] text-white font-bold rounded-md px-2 py-0.5 flex items-center gap-1">
                                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                                                        </svg>
                                                        Extra
                                                    </div>
                                                )}
                                            </span>
                                            <span className="text-xs text-white/40 mt-0.5">{addon.description}</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="flex flex-col items-end">
                                                <div className="flex gap-1 items-baseline">
                                                    <span className="text-[10px] text-white/40 uppercase">R$</span>
                                                    <span className="text-2xl font-bold text-[#bc224d]">
                                                        {getPriceForPeriod(addon).toFixed(2)}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-1 px-2 py-1 rounded-md text-[#bc224d]/60 hover:text-[#bc224d] transition-colors">
                                                <Info className="w-4 h-4" />
                                                <ChevronDown className="w-4 h-4" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Total Summary */}
                        <div className="w-full rounded-2xl border border-[#bc224d]/30 bg-gradient-to-br from-[#bc224d]/10 to-transparent p-8 shadow-[0_0_30px_rgba(255,26,26,0.15)] transform transition-transform hover:scale-[1.01]">
                            <div className="flex flex-col items-center justify-center gap-3">
                                <span className="text-white/60 text-sm uppercase tracking-[0.2em] font-medium">
                                    Total a Pagar
                                </span>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl text-white/50 font-light">R$</span>
                                    <span className="text-6xl md:text-7xl font-bold text-[#bc224d] drop-shadow-[0_0_20px_rgba(255,26,26,0.4)]">
                                        {calculateTotal().toFixed(2)}
                                    </span>
                                </div>
                                <span className="text-white/40 text-sm italic">
                                    {getPeriodText()}
                                </span>
                            </div>
                        </div>

                        {/* CTA Button */}
                        <button
                            onClick={() => navigate("/login")}
                            className="group flex items-center justify-center gap-3 w-full bg-[#bc224d] hover:bg-[#ff4d4d] text-black font-bold py-6 rounded-2xl text-xl transition-all duration-300 shadow-[0_0_25px_rgba(255,26,26,0.3)] hover:shadow-[0_0_40px_rgba(255,26,26,0.5)] active:scale-[0.98]"
                        >
                            Entrar para Comprar
                            <ShoppingCart className="w-6 h-6 transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .glow-text-red {
                    text-shadow: 0 0 10px rgba(255, 26, 26, 0.5);
                }
                .glow-box-red {
                    box-shadow: 0 0 20px rgba(255, 26, 26, 0.2);
                }
                .glow-box-red-strong {
                    box-shadow: 0 0 30px rgba(255, 26, 26, 0.4);
                }
            `}} />
        </section>
    );
};

export default PricingSection;
