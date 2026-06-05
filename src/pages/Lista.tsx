import React, { useEffect, useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
    Search,
    Filter,
    Bot,
    Plus,
    Crown,
    LayoutGrid,
    LayoutList,
    RefreshCw,
    Users,
    Star,
    ArrowRight,
    ExternalLink,
    Terminal,
    Shield
} from "lucide-react";
import Navbar from "../components/Navbar";

type FilterType = 'todos' | 'com-bot' | 'sem-bot' | 'dono';
type ViewMode = 'grid' | 'list';

const Lista = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [guilds, setGuilds] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // UI States
    const [searchQuery, setSearchQuery] = useState("");
    const [activeFilter, setActiveFilter] = useState<FilterType>('todos');
    const [viewMode, setViewMode] = useState<ViewMode>('grid');

    const fetchAuth = async () => {
        setIsLoading(true);
        try {
            const [userRes, guildsRes] = await Promise.all([
                axios.get("/api/users/me", { withCredentials: true }),
                axios.get("/api/users/guilds", { withCredentials: true })
            ]);
            setUser(userRes.data);
            setGuilds(guildsRes.data);
        } catch (error: any) {
            if (error.response?.status === 401) {
                navigate("/login?error=unauthorized", { replace: true });
            } else {
                navigate("/login?error=server_error", { replace: true });
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAuth();
    }, [navigate]);

    // Add keyboard shortcut for search (Ctrl+K)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.key === 'k') {
                e.preventDefault();
                document.getElementById('server-search')?.focus();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const filteredGuilds = useMemo(() => {
        return guilds.filter(guild => {
            // Text Search
            const matchesSearch = guild.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                String(guild.id).includes(searchQuery);
            if (!matchesSearch) return false;

            const isBotActive = guild.isBotPresent === true;
            const isOwner = guild.owner === true;

            switch (activeFilter) {
                case 'com-bot': return isBotActive;
                case 'sem-bot': return !isBotActive;
                case 'dono': return isOwner;
                default: return true;
            }
        });
    }, [guilds, searchQuery, activeFilter]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-discord-blurple"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-discord-text-primary">
            <Navbar />

            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-8 w-full">
                <div className="grid grid-cols-1 gap-6">
                    <div>
                        {/* Search and Filters Bar */}
                        <div className="flex flex-col sm:flex-row gap-3 mb-6">
                            {/* Search Input */}
                            <div className="w-full sm:flex-1 group/search">
                                <div className="flex items-center h-11 bg-discord-input border border-[#1e1f22] rounded-xl transition-all duration-200 focus-within:border-discord-blurple/50 focus-within:ring-1 focus-within:ring-discord-blurple/20 focus-within:bg-discord-dark">
                                    <Search className="ml-3.5 w-4 h-4 text-discord-text-muted group-focus-within/search:text-discord-blurple transition-colors" />
                                    <input
                                        id="server-search"
                                        placeholder="Buscar por nome ou ID..."
                                        className="flex-1 h-full px-3 bg-transparent text-discord-text-primary placeholder-discord-text-muted text-sm focus:outline-none"
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    <div className="mr-3 flex items-center gap-1.5">
                                        <div className="hidden sm:flex items-center gap-1 text-discord-text-muted/50">
                                            <kbd className="px-1.5 py-0.5 bg-discord-dark/80 border border-[#1e1f22] rounded text-[10px] font-mono">Ctrl</kbd>
                                            <kbd className="px-1.5 py-0.5 bg-discord-dark/80 border border-[#1e1f22] rounded text-[10px] font-mono">K</kbd>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Filters */}
                            <div className="flex items-center gap-2 w-full sm:w-auto sm:flex-none">
                                <div className="flex items-center gap-1 bg-discord-sidebar/40 border border-[#1e1f22]/80 rounded-2xl overflow-x-auto scrollbar-hide flex-nowrap px-2 py-1 flex-1 sm:flex-none">
                                    <button
                                        onClick={() => setActiveFilter('todos')}
                                        className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium flex-shrink-0 rounded-xl transition-all duration-200 ${activeFilter === 'todos'
                                            ? "bg-discord-blurple/15 text-discord-text-primary border border-discord-blurple/40 shadow-[0_0_0_1px_rgba(88,101,242,0.15)_inset]"
                                            : "text-discord-text-muted hover:text-discord-text-secondary hover:bg-discord-hover border border-transparent"
                                            }`}
                                    >
                                        <Filter className="w-3.5 h-3.5" />
                                        <span className="hidden sm:inline">Todos</span>
                                        {activeFilter === 'todos' && (
                                            <span className="ml-0.5 text-[10px] bg-discord-blurple/20 text-discord-blurple px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                                                {guilds.length}
                                            </span>
                                        )}
                                    </button>
                                    <button
                                        onClick={() => setActiveFilter('com-bot')}
                                        className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium flex-shrink-0 rounded-xl transition-all duration-200 ${activeFilter === 'com-bot'
                                            ? "bg-discord-blurple/15 text-discord-text-primary border border-discord-blurple/40 shadow-[0_0_0_1px_rgba(88,101,242,0.15)_inset]"
                                            : "text-discord-text-muted hover:text-discord-text-secondary hover:bg-discord-hover border border-transparent"
                                            }`}
                                    >
                                        <Bot className="w-3.5 h-3.5" />
                                        <span className="hidden sm:inline">Com Bot</span>
                                    </button>
                                    <button
                                        onClick={() => setActiveFilter('sem-bot')}
                                        className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium flex-shrink-0 rounded-xl transition-all duration-200 ${activeFilter === 'sem-bot'
                                            ? "bg-discord-blurple/15 text-discord-text-primary border border-discord-blurple/40 shadow-[0_0_0_1px_rgba(88,101,242,0.15)_inset]"
                                            : "text-discord-text-muted hover:text-discord-text-secondary hover:bg-discord-hover border border-transparent"
                                            }`}
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        <span className="hidden sm:inline">Sem Bot</span>
                                    </button>
                                    <button
                                        onClick={() => setActiveFilter('dono')}
                                        className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium flex-shrink-0 rounded-xl transition-all duration-200 ${activeFilter === 'dono'
                                            ? "bg-discord-blurple/15 text-discord-text-primary border border-discord-blurple/40 shadow-[0_0_0_1px_rgba(88,101,242,0.15)_inset]"
                                            : "text-discord-text-muted hover:text-discord-text-secondary hover:bg-discord-hover border border-transparent"
                                            }`}
                                    >
                                        <Crown className="w-3.5 h-3.5" />
                                        <span className="hidden sm:inline">Dono</span>
                                    </button>
                                </div>

                                {/* Layout Toggles & Refresh */}
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <div className="flex items-center bg-discord-sidebar/40 border border-[#1e1f22]/80 rounded-2xl overflow-hidden">
                                        <button
                                            onClick={() => setViewMode('grid')}
                                            className={`w-10 h-10 sm:w-auto sm:h-auto sm:p-2.5 flex items-center justify-center rounded-xl transition-all duration-200 ${viewMode === 'grid'
                                                ? "bg-discord-blurple/15 text-discord-text-primary border border-discord-blurple/40 shadow-[0_0_0_1px_rgba(88,101,242,0.15)_inset]"
                                                : "text-discord-text-muted hover:text-discord-text-secondary hover:bg-discord-hover border border-transparent"
                                                }`}
                                        >
                                            <LayoutGrid className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => setViewMode('list')}
                                            className={`w-10 h-10 sm:w-auto sm:h-auto sm:p-2.5 flex items-center justify-center rounded-xl transition-all duration-200 ${viewMode === 'list'
                                                ? "bg-discord-blurple/15 text-discord-text-primary border border-discord-blurple/40 shadow-[0_0_0_1px_rgba(88,101,242,0.15)_inset]"
                                                : "text-discord-text-muted hover:text-discord-text-secondary hover:bg-discord-hover border border-transparent"
                                                }`}
                                        >
                                            <LayoutList className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => fetchAuth()}
                                        className="w-10 h-10 sm:w-auto sm:h-auto sm:p-2.5 flex items-center justify-center bg-discord-sidebar/40 border border-[#1e1f22]/80 rounded-2xl text-discord-text-muted hover:text-discord-text-secondary hover:bg-discord-hover transition-all duration-200 active:scale-95"
                                        title="Recarregar"
                                    >
                                        <RefreshCw className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between mb-4">
                            <p className="text-sm text-discord-text-muted">{filteredGuilds.length} servidores</p>
                        </div>

                        {/* Guilds Grid */}
                        <div className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" : "flex flex-col gap-3"}>
                            {filteredGuilds.map((guild) => {
                                const isBotPresent = guild.isBotPresent;
                                const isOwner = guild.owner;
                                const canManage = guild.hasAccess && guild.isBotPresent;

                                return (
                                    <div key={guild.id} className="group relative cursor-pointer" onClick={() => (guild.hasAccess && guild.isBotPresent) ? navigate(`/dashboard/${guild.id}`) : !guild.isBotPresent ? window.open(`https://discord.com/api/oauth2/authorize?client_id=${import.meta.env.VITE_DISCORD_CLIENT_ID || '1234567890'}&permissions=8&scope=bot%20applications.commands&guild_id=${guild.id}`, '_blank') : navigate(`/dashboard/${guild.id}`)}>
                                        <div className="relative overflow-hidden rounded-2xl border transition-all duration-300 bg-discord-sidebar/40 border-[#2b2d31]/50 hover:border-[#3f4147]/60 group-hover:bg-discord-sidebar/80">
                                            <div className="relative z-10 p-5">
                                                <div className="flex items-start gap-3.5">
                                                    <div className="relative flex-shrink-0">
                                                        <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-sm group-hover:shadow-discord transition-shadow duration-300 bg-discord-dark flex items-center justify-center">
                                                            {guild.icon ? (
                                                                <img
                                                                    alt={guild.name}
                                                                    className="object-cover w-full h-full"
                                                                    src={guild.icon}
                                                                />
                                                            ) : (
                                                                <span className="text-white font-bold">{guild.name.charAt(0)}</span>
                                                            )}
                                                        </div>
                                                        {isBotPresent && (
                                                            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-discord-green flex items-center justify-center border-2 border-discord-sidebar">
                                                                <Bot className="w-2.5 h-2.5 text-white" />
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-1.5">
                                                            <h3 className="text-[15px] font-semibold text-discord-text-primary truncate group-hover:text-white transition-colors">
                                                                {guild.name}
                                                            </h3>
                                                            {isOwner && (
                                                                <Crown className="w-3.5 h-3.5 text-discord-yellow flex-shrink-0" />
                                                            )}
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            {(() => {
                                                                const id = String(guild.id);
                                                                // Using both original and potential truncated IDs due to JS precision limits
                                                                const devIds = [
                                                                    '607700740097441803',
                                                                    '607700740097441800',
                                                                    '408002057522380801',
                                                                    '408002057522380800'
                                                                ];
                                                                const isDev = devIds.includes(id);
                                                                return isDev ? (
                                                                    <div className="flex items-center gap-1.5 px-2 py-0.5 bg-discord-blurple/20 rounded-md border border-discord-blurple/30">
                                                                        <Shield className="w-3 h-3 text-discord-blurple" />
                                                                        <span className="text-[10px] text-discord-blurple font-bold uppercase tracking-wider">
                                                                            Desenvolvedor
                                                                        </span>
                                                                    </div>
                                                                ) : (
                                                                    <>
                                                                        <Users className="w-3 h-3 text-discord-text-muted" />
                                                                        <span className="text-[11px] text-discord-text-muted">
                                                                            {guild.approximate_member_count !== null && guild.approximate_member_count !== undefined
                                                                                ? guild.approximate_member_count.toLocaleString()
                                                                                : 'Desconhecido'}
                                                                        </span>
                                                                    </>
                                                                );
                                                            })()}
                                                        </div>
                                                        <div className="flex items-center gap-1.5">
                                                            <div className={`w-1.5 h-1.5 rounded-full ${isBotPresent ? "bg-discord-green" : "bg-discord-text-muted/50"}`}></div>
                                                            <span className={`text-[11px] ${isBotPresent ? "text-discord-green" : "text-discord-text-muted"}`}>
                                                                {isBotPresent ? "Bot ativo" : "Sem bot"}
                                                            </span>
                                                        </div>
                                                        {isBotPresent && (
                                                            <div className="flex items-center gap-1.5">
                                                                <span className="text-[11px] text-discord-text-muted">Bot:</span>
                                                                <span className="text-[11px] text-discord-text-secondary font-semibold truncate max-w-[120px]">{guild.botName || 'Bot'}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mt-3">
                                                {isBotPresent && (
                                                    <div className="flex items-center gap-1.5 px-2 py-1 bg-discord-text-muted/10 rounded-md w-fit">
                                                        <Star className="w-3 h-3 text-discord-text-muted/60" />
                                                        <span className="text-[10px] font-medium text-discord-text-muted/60">Premium</span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="mt-4 space-y-2">
                                                {canManage ? (
                                                    <button type="button" className="relative w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-discord-blurple rounded-lg group-hover:bg-discord-blurple-hover transition-colors duration-200 shadow-sm overflow-hidden text-[13px] font-semibold text-white">
                                                        Gerenciar Servidor
                                                        <ArrowRight className="relative w-4 h-4 text-white/80 group-hover:translate-x-0.5 transition-transform duration-200" />
                                                    </button>
                                                ) : isBotPresent ? (
                                                    <button type="button" disabled className="relative w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-discord-sidebar border border-[#3f4147] rounded-lg opacity-60 cursor-not-allowed overflow-hidden">
                                                        <Shield className="relative w-4 h-4 text-discord-text-muted" />
                                                        <span className="relative text-[13px] font-semibold text-discord-text-muted">Sem Permissão</span>
                                                    </button>
                                                ) : (
                                                    <button type="button" className="relative w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-discord-sidebar border border-[#3f4147] rounded-lg group-hover:bg-discord-green group-hover:border-discord-green transition-all duration-200 overflow-hidden">
                                                        <Plus className="relative w-4 h-4 text-discord-text-secondary group-hover:text-white transition-colors" />
                                                        <span className="relative text-[13px] font-semibold text-discord-text-secondary group-hover:text-white transition-colors">Adicionar ao Wyz</span>
                                                        <ExternalLink className="relative w-3.5 h-3.5 text-discord-text-muted/40 group-hover:text-white/60 transition-colors" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Lista;
