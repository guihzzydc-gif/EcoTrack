import React, { useState, useMemo, useEffect } from "react";
import {
    Terminal,
    Search,
    X,
    Users,
    Shield,
    Server,
    Star,
    Wrench,
    Slash,
    Hash,
    MessageSquare,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const commandCategories = [
    {
        id: "comunidade", label: "Comunidade", icon: Users, color: "text-discord-green", bg: "bg-discord-green/10", tagIcon: Hash,
        items: [
            { name: "familia", desc: "Gerencia sua família ou adiciona membros", aliases: ["fam"] },
            { name: "removerfamilia", desc: "Remove a família de um usuário", aliases: ["remfam"] },
            { name: "setfamilia", desc: "Define um usuário como líder de família", aliases: ["setfam"] },
            { name: "influencer", desc: "Sistema de influencer", aliases: ["influ"] },
            { name: "redes", desc: "Gerencia redes sociais (Instagram, TikTok, Twitter, Roblox)", aliases: ["redesocial", "social"] },
            { name: "movchat", desc: "Sistema Mov Chat", aliases: ["mov"] },
            { name: "panela", desc: "Sistema de panelinha", aliases: [] },
            { name: "pd", desc: "Sistema Primeira Dama", aliases: ["primeiradama", "dama"] },
            { name: "tempocall", desc: "Mostra tempo em call de um usuário", aliases: ["tempo", "horas"] },
            { name: "ranking", desc: "Visualiza todos os rankings do servidor", aliases: ["rank", "top"] },
        ]
    },
    {
        id: "moderacao", label: "Moderação", icon: Shield, color: "text-discord-red", bg: "bg-discord-red/10", tagIcon: Hash,
        items: [
            { name: "ban", desc: "Sistema de banimento", aliases: ["banir"] },
            { name: "unban", desc: "Sistema de desbanimento", aliases: ["desbanir"] },
            { name: "ficha", desc: "Lista os motivos e histórico de banimentos de um usuário", aliases: ["fichaban", "histban"] },
            { name: "resetlimit", desc: "Reseta o limite de banimentos de um usuário", aliases: ["resetban"] },
            { name: "blacklist", desc: "Sistema de blacklist", aliases: ["listanegra"] },
            { name: "advertencia", desc: "Sistema de advertências com expiração automática", aliases: ["adv", "warn"] },
            { name: "mute", desc: "Aplica mute em um usuário", aliases: ["silenciar", "mutar"] },
            { name: "unmute", desc: "Remove o mute de um usuário", aliases: ["desmutar"] },
            { name: "prender", desc: "Aplica timeout ao usuário", aliases: ["timeout"] },
            { name: "soltar", desc: "Remove o timeout de um usuário", aliases: ["untimeout"] },
            { name: "restringir", desc: "Sistema de restrição de comandos", aliases: ["restricao", "restrict"] },
            { name: "historico", desc: "Mostra histórico de ações/cargos", aliases: ["hist", "history"] },
            { name: "gerenciarcargos", desc: "Gerenciador de Cargos com whitelist", aliases: ["gcargos", "wlcargos"] },
        ]
    },
    {
        id: "servidor", label: "Servidor", icon: Server, color: "text-discord-blurple", bg: "bg-discord-blurple/10", tagIcon: Hash,
        items: [
            { name: "canal", desc: "Controla configurações do canal de voz", aliases: ["channel"] },
            { name: "embed", desc: "Cria embeds personalizadas", aliases: ["webhook"], admin: true },
            { name: "container", desc: "Cria containers personalizados", aliases: ["cont"], admin: true },
            { name: "limpar", desc: "Limpa mensagens do canal", aliases: ["clear", "purge"] },
            { name: "trancar", desc: "Bloqueia o canal para envio de mensagens", aliases: ["lock"] },
            { name: "destrancar", desc: "Desbloqueia o canal para envio de mensagens", aliases: ["unlock"] },
            { name: "nuke", desc: "Recria o canal (nuke)", aliases: ["deletar"], admin: true },
            { name: "desbanirtodos", desc: "Desbane todos os usuários banidos", aliases: ["unbanall"], admin: true },
            { name: "codigo", desc: "Sistema de códigos de verificação", aliases: ["cod", "verify"] },
        ]
    },
    {
        id: "vip", label: "VIP", icon: Star, color: "text-discord-fuchsia", bg: "bg-discord-fuchsia/10", tagIcon: Hash,
        items: [
            { name: "vip", desc: "Painel VIP do usuário", aliases: ["v"] },
            { name: "addvip", desc: "Adiciona VIP a um usuário", aliases: ["vipadd"], admin: true },
            { name: "remvip", desc: "Remove VIP de um usuário", aliases: ["viprem"], admin: true },
            { name: "vipadm", desc: "Administração de VIPs", aliases: ["vadm"], admin: true },
        ]
    },
    {
        id: "utilitarios", label: "Utilitários", icon: Wrench, color: "text-discord-yellow", bg: "bg-discord-yellow/10", tagIcon: Hash,
        items: [
            { name: "avatar", desc: "Mostra o avatar de um usuário", aliases: ["av", "foto"] },
            { name: "banner", desc: "Mostra o banner de um usuário", aliases: ["bn"] },
        ]
    },
    {
        id: "slash_commands", label: "Slash Commands", icon: Slash, color: "text-discord-text-secondary", bg: "bg-discord-text-secondary/10", tagIcon: Slash,
        items: [
            { name: "/automod", desc: "Configurar regras de automoderação", aliases: [], admin: true },
            { name: "/ajuda", desc: "Mostra informações sobre como configurar o bot", aliases: [] },
        ]
    }
];

const tabs = [
    { id: "todos", label: "Todos", icon: null },
    ...commandCategories.map(c => ({ id: c.id, label: c.label, icon: c.icon }))
];

interface CommandsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CommandsModal: React.FC<CommandsModalProps> = ({ isOpen, onClose }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("todos");

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (isOpen) {
            window.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "auto";
        };
    }, [isOpen, onClose]);

    const totalCommands = useMemo(() => {
        return commandCategories.reduce((acc, cat) => acc + cat.items.length, 0);
    }, []);

    const filteredCategories = useMemo(() => {
        const query = searchQuery.toLowerCase().trim();

        return commandCategories.map(category => {
            const filteredItems = category.items.filter(item => {
                const matchName = item.name.toLowerCase().includes(query);
                const matchDesc = item.desc.toLowerCase().includes(query);
                const matchAlias = item.aliases.some(alias => alias.toLowerCase().includes(query));
                return matchName || matchDesc || matchAlias;
            });
            return { ...category, items: filteredItems };
        }).filter(category => {
            if (activeTab !== "todos" && category.id !== activeTab) return false;
            return category.items.length > 0;
        });
    }, [searchQuery, activeTab]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="fixed left-1/2 top-1/2 z-[101] w-full max-w-[600px] -translate-x-1/2 -translate-y-1/2 px-4 shadow-2xl"
                    >
                        <div className="bg-discord-dark rounded-2xl overflow-hidden shadow-discord-xl flex flex-col max-h-[85vh] border border-[#1e1f22]">
                            {/* Header */}
                            <div className="p-4 border-b border-[#1e1f22] bg-[#1e1f22]/30">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <Terminal className="w-5 h-5 text-discord-blurple" />
                                        <h3 className="text-base font-bold text-discord-text-primary">Comandos do Bot</h3>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-discord-text-muted">{totalCommands} de {totalCommands}</span>
                                        <button
                                            onClick={onClose}
                                            className="p-1 rounded-lg hover:bg-discord-hover text-discord-text-muted hover:text-discord-text-primary transition-colors"
                                            title="Fechar"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Search Input */}
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                                        <Search className="w-4 h-4 text-discord-text-muted" />
                                    </div>
                                    <input
                                        placeholder="Buscar comandos, aliases..."
                                        className="w-full h-9 pl-9 pr-4 py-0 leading-9 bg-discord-input border border-[#1e1f22] rounded-xl text-discord-text-primary placeholder-discord-text-muted text-sm focus:outline-none focus:border-discord-blurple/50 focus:ring-1 focus:ring-discord-blurple/20 transition-all duration-200"
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        autoFocus
                                    />
                                </div>

                                {/* Tabs */}
                                <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide select-none flex-nowrap">
                                    {tabs.map((tab) => {
                                        const Icon = tab.icon;
                                        const isActive = activeTab === tab.id;
                                        return (
                                            <button
                                                key={tab.id}
                                                onClick={() => setActiveTab(tab.id)}
                                                className={`flex-shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${isActive
                                                    ? "bg-discord-blurple text-white"
                                                    : "bg-[#111214]/50 text-discord-text-muted hover:text-discord-text-secondary hover:bg-discord-hover"
                                                    }`}
                                            >
                                                {Icon && <Icon className="w-3 h-3" />}
                                                {tab.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Scrollable Content */}
                            <div className="overflow-y-auto flex-1 min-h-[300px] p-2 custon-scrollbar">
                                {filteredCategories.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center h-[200px] text-discord-text-muted/60">
                                        <Search className="w-10 h-10 mb-3 opacity-20" />
                                        <p className="text-sm">Nenhum comando encontrado.</p>
                                    </div>
                                ) : (
                                    filteredCategories.map((category) => (
                                        <div key={category.id} className="mt-3 first:mt-0">
                                            {/* Category Header */}
                                            <div className="flex items-center gap-2 px-3 py-1.5 mb-1 sticky top-0 bg-discord-dark z-10">
                                                <div className={`w-5 h-5 rounded flex items-center justify-center ${category.bg}`}>
                                                    <category.icon className={`w-3 h-3 ${category.color}`} />
                                                </div>
                                                <span className="text-[11px] font-semibold text-discord-text-muted uppercase tracking-wider">{category.label}</span>
                                                <span className="text-[10px] text-discord-text-muted/50 ml-auto">{category.items.length}</span>
                                            </div>

                                            {/* Commands List */}
                                            {category.items.map((item) => (
                                                <div key={item.name} className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-discord-hover/40 transition-all duration-150 cursor-default">
                                                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${category.bg} group-hover:scale-110 transition-transform`}>
                                                        <category.tagIcon className={`w-3.5 h-3.5 ${category.color}`} />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-sm font-semibold text-discord-text-primary group-hover:text-white transition-colors">{item.name}</span>
                                                            {item.admin && (
                                                                <span className="text-[9px] font-bold px-1.5 py-0.5 bg-discord-red/15 text-discord-red rounded uppercase">Admin</span>
                                                            )}
                                                        </div>
                                                        <p className="text-[11px] text-discord-text-muted truncate mt-0.5">{item.desc}</p>
                                                    </div>
                                                    {item.aliases.length > 0 && (
                                                        <div className="hidden sm:flex items-center gap-1 flex-shrink-0">
                                                            {item.aliases.map((alias) => (
                                                                <span key={alias} className="text-[10px] px-1.5 py-0.5 bg-discord-input/80 text-discord-text-muted rounded font-mono">
                                                                    {alias}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Footer Hint */}
                            <div className="p-3 border-t border-[#1e1f22] flex items-center justify-between bg-[#111214]/50">
                                <div className="flex items-center gap-1.5 text-[11px] text-discord-text-muted/50">
                                    <MessageSquare className="w-3 h-3" />
                                    <span>Prefixo padrão: <code className="px-1 py-0.5 bg-[#1e1f22] border border-white/5 rounded text-discord-text-muted font-mono">;</code></span>
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-discord-text-muted/40 cursor-pointer hover:text-discord-text-muted transition-colors" onClick={onClose}>
                                    <kbd className="px-1 py-0.5 bg-[#1e1f22] border border-white/5 rounded font-mono transition-colors">Esc</kbd>
                                    <span>fechar</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CommandsModal;
