import React, { useEffect, useState, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import {
  ShieldAlert,
  LayoutGrid,
  Sparkles,
  Tags,
  UserPlus,
  ScrollText,
  RefreshCcw,
  ChevronDown,
  AlertTriangle,
  Crown,
  User,
  Type,
  Hash,
  CloudUpload,
  X,
  Palette,
  Shield,
  Settings,
  Ticket,
  Users,
  MessageSquare,
  Terminal,
  Image as ImageIcon,
  Gamepad2,
  Wrench,
  Star,
  KeyRound,
  Link as LinkIcon,
  Instagram,
  MessageCircle,
  Users2,
  Clock,
  Twitter,
  Gavel,
  Ban,
  MicOff,
  ShieldX,
  ShieldCheck,
  Link2Off,
  ImageOff,
  BadgeCheck,
  Headphones,
  Timer,
  LogIn,
  MessageSquareText,
  ClipboardList,
  HelpCircle,
  CircleCheckBig,
  ArrowLeft,
  Save,
  DollarSign,
  Check,
  Loader2,
  UserRound,
  UsersRound,
  LayoutDashboard,
  List,
  ChevronRight,
  Circle,
  Plus,
  Network,
  Globe,
  ArrowRight,
  Smile,
  Send,
  Upload,
  Trash2,
  Link2,
  ZapOff,
  Bot,
  UserX,
  Radiation,
  PhoneOff,
  CheckCircle,
  ArrowUpDown,
  Rocket,
  Eraser,
  Medal,
  Video,
  FileText,
  Fingerprint,
  Trophy,
  Lightbulb,
  Archive,
  FileQuestion,
  Pickaxe,
  Unlock,
  Copy,
  Mic,
  UserMinus,
  Megaphone,
  UserCog,
  Zap,
  Mail,
  Database,
  Target,
} from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { ScrollArea } from "../components/ui/scroll-area";
import { Switch } from "../components/ui/switch";

const categories = [
  {
    group: "Geral",
    items: [
      {
        id: "geral",
        label: "Visão Geral",
        icon: LayoutGrid,
        description: "Visão geral das estatísticas e informações do servidor.",
      },
      {
        id: "aparencia",
        label: "Aparência",
        icon: Palette,
        description:
          "Altere a cor das embeds, imagens e identidade visual do bot.",
      },
      {
        id: "permissoes",
        label: "Permissões",
        icon: KeyRound,
        description:
          "Gerencie quem pode acessar o painel do site e usar comandos do bot por cargo.",
      },
      {
        id: "webhook",
        label: "Webhook",
        icon: LinkIcon,
        description: "Configure webhooks para integrações externas.",
      },
    ],
  },
  {
    group: "Comunidade",
    items: [
      {
        id: "instagram",
        label: "Instagram",
        icon: Instagram,
        description: "Notificações automáticas de postagens no Instagram.",
      },
      {
        id: "influencer",
        label: "Influencer",
        icon: Star,
        description: "Sistema de cargos e benefícios para influencers.",
      },
      {
        id: "familia",
        label: "Família",
        icon: Users,
        description: "Gerenciamento de famílias e sistemas sociais.",
      },
      {
        id: "movchat",
        label: "Mov Chat",
        icon: MessageCircle,
        description: "Estatísticas de movimentação de chat.",
      },
      {
        id: "migracao",
        label: "Migração e Recrutamento",
        icon: ArrowLeft,
        description: "Ferramentas para migração de membros e recrutamento.",
      },
      {
        id: "panelinha",
        label: "Panelinha",
        icon: Users2,
        description: "Sistema de grupos internos e interações.",
      },
      {
        id: "primeiradama",
        label: "Primeira Dama",
        icon: Crown,
        description: "Cargos e honrarias especiais.",
      },
      {
        id: "tellonym",
        label: "Tellonym",
        icon: MessageSquare,
        description: "Integração com Tellonym.",
      },
      {
        id: "tempocall",
        label: "Tempo Call",
        icon: Clock,
        description: "Ranking e estatísticas de tempo em call.",
      },
      {
        id: "twitter",
        label: "Twitter",
        icon: Twitter,
        description: "Notificações de tweets em tempo real.",
      },
      {
        id: "reacoes",
        label: "Reações",
        icon: Smile,
        description: "Sistema de reações automáticas em canais.",
      },
    ],
  },
  {
    group: "Moderação",
    items: [
      {
        id: "advertencia",
        label: "Advertência",
        icon: ShieldAlert,
        description: "Sistema de avisos e punições leves.",
      },
      {
        id: "banimento",
        label: "Banimento e Desbanimento",
        icon: Gavel,
        description: "Controle de banimentos, motivos e revogações.",
      },
      {
        id: "blacklist",
        label: "Blacklist",
        icon: Ban,
        description: "Lista de usuários proibidos permanentemente.",
      },
      {
        id: "cargos",
        label: "Gerenciador de Cargos",
        icon: Tags,
        description: "Atribuição automática e manual de cargos.",
      },
      {
        id: "mute",
        label: "Mute e Desmute",
        icon: MicOff,
        description: "Silenciamento de usuários em canais de voz e texto.",
      },
      {
        id: "prisao",
        label: "Prisão",
        icon: ShieldX,
        description: "Canal de isolamento para usuários punidos.",
      },
      {
        id: "restricao",
        label: "Restrição",
        icon: Shield,
        description: "Limitações temporárias em canais específicos.",
      },
    ],
  },
  {
    group: "Proteção",
    items: [
      {
        id: "protecaogeral",
        label: "Proteção Geral",
        icon: ShieldCheck,
        description: "Configurações globais de segurança anti-raid.",
      },
      {
        id: "limpezaconvites",
        label: "Limpeza de Convites",
        icon: Link2Off,
        description: "Remoção automática de convites não autorizados.",
      },
      {
        id: "limpezaimagens",
        label: "Limpeza de Imagens",
        icon: ImageOff,
        description: "Filtro de imagens proibidas em canais de chat.",
      },
      {
        id: "protecaocargos",
        label: "Proteção de Cargos",
        icon: BadgeCheck,
        description: "Evita edições maliciosas em cargos administrativos.",
      },
      {
        id: "antispam",
        label: "Proteção Ant-Spam",
        icon: ZapOff,
        description: "Prevenção contra spam de mensagens e links.",
      },
      {
        id: "antibot",
        label: "Proteção Ant-Bot",
        icon: Bot,
        description: "Bloqueio de bots não autorizados.",
      },
      {
        id: "antifake",
        label: "Proteção Ant-Fake",
        icon: UserX,
        description: "Expulsão de contas suspeitas ou recém-criadas.",
      },
      {
        id: "antinuke",
        label: "Proteção Ant-Nuke",
        icon: Radiation,
        description: "Proteção contra destruição em massa do servidor.",
      },
      {
        id: "antiban",
        label: "Proteção Ant-Ban",
        icon: ShieldAlert,
        description: "Previne banimentos em massa por administradores.",
      },
      {
        id: "antidesconecte",
        label: "Proteção Ant-Desconecte",
        icon: PhoneOff,
        description: "Protege membros de serem desconectados de chamadas.",
      },
      {
        id: "antilink",
        label: "Proteção Ant-Link",
        icon: Link2Off,
        description: "Filtro de links externos não autorizados.",
      },
      {
        id: "protecaocanais",
        label: "Proteção de Canais",
        icon: Hash,
        description: "Evita exclusão ou modificação de canais vitais.",
      },
      {
        id: "protecaourl",
        label: "Proteção de URL",
        icon: Globe,
        description: "Proteção do vanity URL do servidor.",
      },
      {
        id: "verificacaourl",
        label: "Verificação de URL",
        icon: CheckCircle,
        description: "Verifica se a URL do servidor é segura.",
      },
      {
        id: "reorganizacaocanais",
        label: "Reorganização de Canais",
        icon: ArrowUpDown,
        description: "Restaura a ordem original dos canais.",
      },
    ],
  },
  {
    group: "Servidor",
    items: [
      {
        id: "booster",
        label: "Booster",
        icon: Rocket,
        description: "Benefícios e mensagens para impulsionadores.",
      },
      {
        id: "gerenciarcl",
        label: "Gerenciar CL",
        icon: Settings,
        description: "Configuração de canais de voz dinâmicos.",
      },
      {
        id: "autolimpeza",
        label: "Auto Limpeza",
        icon: Eraser,
        description: "Limpeza automática de mensagens antigas.",
      },
      {
        id: "contadorcall",
        label: "Contador de Call",
        icon: Headphones,
        description: "Exibição dinâmica de usuários em voz.",
      },
      {
        id: "emblemas",
        label: "Emblemas",
        icon: Medal,
        description: "Sistema de conquistas e badges para membros.",
      },
      {
        id: "entrada",
        label: "Entrada",
        icon: LogIn,
        description: "Mensagens de boas-vindas e autoroles.",
      },
      {
        id: "verificacao",
        label: "Verificação",
        icon: CircleCheckBig,
        description: "Sistema de captcha ou botão para liberar acesso.",
      },
      {
        id: "autocargo",
        label: "Auto Cargo",
        icon: UserPlus,
        description: "Atribuição automática de cargos.",
      },
    ],
  },
  {
    group: "Área de Gifs",
    items: [
      {
        id: "gif_editor",
        label: "Conversor/Extrator/Editor",
        icon: Video,
        description: "Ferramentas para edição e conversão de gifs.",
      },
      {
        id: "gif_posts",
        label: "Gerenciar Postagens",
        icon: FileText,
        description: "Controle de postagens automáticas de gifs.",
      },
      {
        id: "gif_nickcolor",
        label: "Nick Color",
        icon: Palette,
        description: "Alteração de cor de nick baseada em gifs.",
      },
      {
        id: "gif_maker",
        label: "Seja Maker",
        icon: Wrench,
        description: "Sistema para criadores de gifs do servidor.",
      },
      {
        id: "gif_random",
        label: "Random GIFS",
        icon: ImageIcon,
        description: "Postagens aleatórias de gifs por tema.",
      },
    ],
  },
  {
    group: "Área de FiveM",
    items: [
      {
        id: "fivem_solicitar_id",
        label: "Solicitar ID",
        icon: Fingerprint,
        description: "Sistema de whitelist e solicitação de ID.",
      },
      {
        id: "fivem_campeonatos",
        label: "Campeonatos",
        icon: Trophy,
        description: "Gestão de eventos e torneios in-game.",
      },
      {
        id: "fivem_sugestoes",
        label: "Sugestões",
        icon: Lightbulb,
        description: "Canal de sugestões para a cidade.",
      },
      {
        id: "fivem_bau",
        label: "Bau",
        icon: Archive,
        description: "Consulta e gestão de baús/inventários.",
      },
      {
        id: "fivem_justificativa",
        label: "Justificativa",
        icon: FileQuestion,
        description: "Sistema de faltas e justificativas para orgs.",
      },
      {
        id: "fivem_farm",
        label: "Farm",
        icon: Pickaxe,
        description: "Ranking e controle de farm para facções.",
      },
      {
        id: "fivem_liberar_id",
        label: "Liberar ID",
        icon: Unlock,
        description: "Aprovação rápida de IDs na whitelist.",
      },
      {
        id: "fivem_escalacao",
        label: "Escalação",
        icon: List,
        description: "Gestão de membros e cargos em orgs FiveM.",
      },
    ],
  },
  {
    group: "Apostas FF",
    items: [
      {
        id: "apostas_ff",
        label: "Apostas FF",
        icon: DollarSign,
        description: "Sistema de apostas e competições de Free Fire.",
      },
    ],
  },
  {
    group: "Ferramentas",
    items: [
      {
        id: "clonar_servidor",
        label: "Clonar Servidores",
        icon: Copy,
        description: "Ferramenta para backup e clonagem de servers.",
      },
      {
        id: "gravador_call",
        label: "Gravador de Call",
        icon: Mic,
        description: "Sistema de gravação de áudio em chamadas.",
      },
      {
        id: "restricao_call",
        label: "Restrições de Users em Call",
        icon: UserMinus,
        description: "Limita o acesso de usuários a certas chamadas.",
      },
      {
        id: "divulgacao",
        label: "Divulgação (contas alt)",
        icon: Megaphone,
        description: "Sistema de convites e divulgação segura.",
      },
      {
        id: "limpador_dm",
        label: "Limpador DM/FarmCall",
        icon: Trash2,
        description: "Ferramentas de limpeza em massa.",
      },
      {
        id: "missoes_orbs",
        label: "Sistema de Missões (ORBS)",
        icon: Target,
        description: "Quests diárias e sistema de recompensas.",
      },
      {
        id: "sistema_users",
        label: "Sistema de Users",
        icon: UserCog,
        description: "Gestão avançada de perfis de usuários.",
      },
      {
        id: "hypesquad",
        label: "Pegar/Remover HypeSquad",
        icon: Zap,
        description: "Atribuição de badges HypeSquad.",
      },
      {
        id: "mensagens_dm",
        label: "Mensagens na DM",
        icon: Mail,
        description: "Envio de notificações automáticas via DM.",
      },
      {
        id: "backup_servidor",
        label: "Backup Servidor",
        icon: Database,
        description: "Sistema completo de backup de segurança.",
      },
    ],
  },
  {
    group: "VIP",
    items: [
      {
        id: "vipconfig",
        label: "VIP",
        icon: Crown,
        description: "Gerenciamento de planos, expirações e compras.",
      },
    ],
  },
  {
    group: "Logs",
    items: [
      {
        id: "logs",
        label: "Logs",
        icon: ScrollText,
        description: "Registro completo de todas as ações do bot no servidor.",
      },
    ],
  },
];

const SITE_PERMISSIONS = [
  {
    id: "POSSE",
    title: "Posse",
    desc: "Usuários com essa permissão têm acesso a todas as funcionalidades do site.",
    warning: "CUIDADO AO CONCEDER ESSA PERMISSÃO.",
  },
  {
    id: "VIEW_ANTIRAIDING",
    title: "Ver Antiraiding",
    desc: "Usuários com essa permissão podem visualizar as configurações de antiraiding.",
  },
  {
    id: "EDIT_ANTIRAIDING",
    title: "Editar Antiraiding",
    desc: "Usuários com essa permissão podem editar as configurações de antiraiding.",
    warning: "CUIDADO AO CONCEDER ESSA PERMISSÃO.",
    requires: "Ver Antiraiding",
  },
  {
    id: "VIEW_COUNTER",
    title: "Ver Contador",
    desc: "Usuários com essa permissão podem visualizar as configurações de contador.",
  },
  {
    id: "EDIT_COUNTER",
    title: "Editar Contador",
    desc: "Usuários com essa permissão podem fazer alterações nas configurações de contador.",
    requires: "Ver Contador",
  },
  {
    id: "VIEW_RECEPTION",
    title: "Ver Recepção",
    desc: "Usuários com essa permissão podem visualizar as configurações de mensagens de entrada e saída.",
  },
  {
    id: "EDIT_RECEPTION",
    title: "Editar Recepção",
    desc: "Usuários com essa permissão podem fazer alterações nas configurações de mensagens de entrada e saída.",
    requires: "Ver Recepção",
  },
  {
    id: "VIEW_REGISTER",
    title: "Ver Registro",
    desc: "Usuários com essa permissão podem visualizar as configurações de registro.",
  },
  {
    id: "EDIT_REGISTER",
    title: "Editar Registro",
    desc: "Usuários com essa permissão podem fazer alterações nas configurações de registro.",
    requires: "Ver Registro",
  },
  {
    id: "VIEW_REGISTER_LIST",
    title: "Ver Lista de Registros",
    desc: "Usuários com essa permissão podem ver a lista de registro.",
    requires: "Ver Registro",
  },
  {
    id: "VIEW_TIMECALL",
    title: "Ver Tempo em Call",
    desc: "Usuários com essa permissão podem acessar as configurações de tempo em call.",
  },
  {
    id: "EDIT_TIMECALL",
    title: "Editar Tempo em Call",
    desc: "Usuários com essa permissão podem editar as configurações de tempo em call.",
    requires: "Ver Tempo em Call",
  },
  {
    id: "RESET_TIMECALL",
    title: "Resetar Tempo em Call",
    desc: "Usuários com essa permissão podem resetar os usuários que possuem tempo em call.",
    requires: "Ver Tempo em Call",
  },
  {
    id: "VIEW_PERMISSIONS",
    title: "Ver Permissões",
    desc: "Usuários com essa permissão podem visualizar as permissões dos cargos configurados do servidor.",
  },
  {
    id: "EDIT_PERMISSIONS",
    title: "Editar Permissões",
    desc: "Usuários com essa permissão podem editar as permissões dos cargos configurados do servidor.",
    warning: "CUIDADO AO CONCEDER ESSA PERMISSÃO.",
    requires: "Ver Permissões",
  },
  {
    id: "VIEW_PERMISSIONS_SITE",
    title: "Ver Permissões (Site)",
    desc: "Usuários com essa permissão podem visualizar as permissões dos usuários configurados no site.",
  },
  {
    id: "EDIT_PERMISSIONS_SITE",
    title: "Editar Permissões (Site)",
    desc: "Usuários com essa permissão podem editar as permissões dos usuários configurados no site.",
  },
  {
    id: "VIEW_CATEGORY_VIP",
    title: "Ver Categorias VIP",
    desc: "Usuários com essa permissão podem visualizar os VIPs atualmente criados.",
  },
  {
    id: "EDIT_CATEGORY_VIP",
    title: "Editar Categorias VIP",
    desc: "Usuários com essa permissão podem criar novos VIPs, editar os atuais e excluir VIPs existentes.",
    requires: "Ver Categorias VIP",
  },
  {
    id: "EDIT_VIP",
    title: "Editar VIP",
    desc: "Usuários com essa permissão podem dar VIPs, editar os atuais e remover VIPs existentes.",
    requires: "Ver Categorias VIP",
  },
  {
    id: "VIEW_DEFENSE",
    title: "Ver Defesa",
    desc: "Usuários com essa permissão podem acessar as configurações de defesa.",
  },
  {
    id: "EDIT_DEFENSE",
    title: "Editar Defesa",
    desc: "Usuários com essa permissão podem editar as configurações de defesa.",
    requires: "Ver Defesa",
  },
  {
    id: "VIEW_SETTINGS",
    title: "Ver Configurações",
    desc: "Usuários com essa permissão podem acessar as configurações de básicas do servidor.",
  },
  {
    id: "EDIT_SETTINGS",
    title: "Editar Configurações",
    desc: "Usuários com essa permissão podem editar as configurações de básicas do servidor (Alterar prefixo, cargos de entrada, cargo de mute...).",
    requires: "Ver Configurações",
  },
  {
    id: "VIEW_AUDITLOG",
    title: "Ver Registro de Auditoria",
    desc: "Usuários com essa permissão podem ver o registro de auditoria do site na pagina de configurações básicas do servidor.",
  },
  {
    id: "VIEW_EXPERIENCE",
    title: "Ver Experiência",
    desc: "Usuários com essa permissão podem ver as configurações de níveis.",
  },
  {
    id: "EDIT_EXPERIENCE",
    title: "Editar Experiência",
    desc: "Usuários com essa permissão podem editar as configurações de níveis.",
    requires: "Ver Experiência",
  },
  {
    id: "VIEW_AUTO_REACTION",
    title: "Ver Reações Automáticas",
    desc: "Usuários com essa permissão podem ver as configurações de reações automáticas.",
  },
  {
    id: "EDIT_AUTO_REACTION",
    title: "Editar Reações Automáticas",
    desc: "Usuários com essa permissão podem editar as configurações de reações automáticas.",
    requires: "Ver Reações Automáticas",
  },
  {
    id: "VIEW_AUTO_MESSAGE",
    title: "Ver Mensagens Automáticas",
    desc: "Usuários com essa permissão podem ver as configurações de mensagens automáticas.",
  },
  {
    id: "EDIT_AUTO_MESSAGE",
    title: "Editar Mensagens Automáticas",
    desc: "Usuários com essa permissão podem editar as configurações de mensagens automáticas.",
    requires: "Ver Mensagens Automáticas",
  },
];

const ROLE_PERMISSIONS = [
  {
    id: "CLEAR",
    title: "Limpar Chat",
    desc: "Usuários com essa permissão podem limpar os canais de texto (s!clear).",
  },
  {
    id: "LOCK",
    title: "Bloquear/Desbloquear um Canal",
    desc: "Usuários com essa permissão podem bloquear/desbloquear canais de texto (s!lock / s!unlock).",
  },
  {
    id: "BAN",
    title: "Banir Membros",
    desc: "",
    warning: "CUIDADO AO CONCEDER ESSA PERMISSÃO.",
  },
  {
    id: "UNBAN",
    title: "Desbanir Membros",
    desc: "",
    warning: "CUIDADO AO CONCEDER ESSA PERMISSÃO.",
  },
  {
    id: "KICK",
    title: "Expulsar Membros",
    desc: "",
    warning: "CUIDADO AO CONCEDER ESSA PERMISSÃO.",
  },
  {
    id: "MUTE",
    title: "Mutar Membros",
    desc: "Usuários com essa permissão podem mutar usuários (s!mute).",
  },
  {
    id: "MUTECALL",
    title: "Mutar Membros em Call",
    desc: "Usuários com essa permissão podem mutar usuários em call (s!mutecall).",
  },
  {
    id: "REGISTER",
    title: "Registrar Membros",
    desc: "Usuários com essa permissão podem registrar membros (s!register).",
  },
  {
    id: "POSSE",
    title: "Posse",
    desc: "Usuários com essa permissão têm acesso a todas as funcionalidades do bot.",
    warning: "CUIDADO AO CONCEDER ESSA PERMISSÃO.",
  },
  {
    id: "ADV",
    title: "Advertir Membros",
    desc: "Usuários com essa permissão podem advertir membros (s!adv).",
    warning: "CUIDADO AO CONCEDER ESSA PERMISSÃO.",
  },
];

const LOG_CATEGORIES = [
  {
    id: "gerais",
    label: "Gerais",
    items: [
      {
        id: "banimento",
        label: "Banimento",
        description: "Registra quando um membro é banido.",
      },
      {
        id: "desbanimento",
        label: "Desbanimento",
        description: "Registra quando um membro é desbanido.",
      },
      {
        id: "kick",
        label: "Expulsões",
        description: "Registra quando um membro é expulso do servidor.",
      },
      {
        id: "criar_cargos",
        label: "Criar Cargos",
        description: "Registra a criação de novos cargos.",
      },
      {
        id: "deletar_cargos",
        label: "Deletar Cargos",
        description: "Registra a exclusão de cargos.",
      },
      {
        id: "editar_cargos",
        label: "Editar Cargos",
        description: "Registra alterações em cargos existentes.",
      },
      {
        id: "adicionar_cargos",
        label: "Adicionar Cargos",
        description: "Registra quando um cargo é dado a um membro.",
      },
      {
        id: "remover_cargos",
        label: "Remover Cargos",
        description: "Registra quando um cargo é removido de um membro.",
      },
      {
        id: "criar_canais",
        label: "Criar Canais",
        description: "Registra a criação de novos canais.",
      },
      {
        id: "deletar_canais",
        label: "Deletar Canais",
        description: "Registra a exclusão de canais.",
      },
      {
        id: "atualizar_canais",
        label: "Atualizar Canais",
        description: "Registra alterações em canais existentes.",
      },
      {
        id: "silenciar_chat",
        label: "Silenciar chat",
        description: "Registra silenciamentos de chat (Timeout).",
      },
      {
        id: "silenciar_voz",
        label: "Silenciar voz",
        description: "Registra silenciamentos de voz.",
      },
      {
        id: "entrada",
        label: "Entrada",
        description: "Registra a entrada de novos membros.",
      },
      {
        id: "saida",
        label: "Saída",
        description: "Registra a saída de membros do servidor.",
      },
      {
        id: "invites",
        label: "Logs Invites",
        description: "Registra o uso de convites para entrar no servidor.",
      },
      {
        id: "bots",
        label: "Bots adicionados",
        description: "Registra quando um bot é adicionado ao servidor.",
      },
      {
        id: "mensagens_deletadas",
        label: "Mensagens deletadas",
        description: "Registra exclusões de mensagens.",
      },
      {
        id: "mensagens_editadas",
        label: "Mensagens Editadas",
        description: "Registra edições de mensagens existentes.",
      },
      {
        id: "trafego",
        label: "Tráfego",
        description: "Registra entrada e saída de membros em canais de voz.",
      },
    ],
  },
  {
    id: "banimentos_expulsoes",
    label: "Banimentos e Expulsões",
    items: [
      {
        id: "banimento",
        label: "Banimento",
        description: "Registra quando um membro é banido.",
      },
      {
        id: "desbanimento",
        label: "Desbanimento",
        description: "Registra quando um membro é desbanido.",
      },
      {
        id: "kick",
        label: "Expulsões",
        description: "Registra quando um membro é expulso do servidor.",
      },
    ],
  },
  {
    id: "cargos",
    label: "Cargos",
    items: [
      {
        id: "criar_cargos",
        label: "Criar Cargos",
        description: "Registra a criação de novos cargos.",
      },
      {
        id: "deletar_cargos",
        label: "Deletar Cargos",
        description: "Registra a exclusão de cargos.",
      },
      {
        id: "editar_cargos",
        label: "Editar Cargos",
        description: "Registra alterações em cargos existentes.",
      },
      {
        id: "adicionar_cargos",
        label: "Adicionar Cargos",
        description: "Registra quando um cargo é dado a um membro.",
      },
      {
        id: "remover_cargos",
        label: "Remover Cargos",
        description: "Registra quando um cargo é removido de um membro.",
      },
    ],
  },
  {
    id: "canais",
    label: "Canais",
    items: [
      {
        id: "criar_canais",
        label: "Criar Canais",
        description: "Registra a criação de novos canais.",
      },
      {
        id: "deletar_canais",
        label: "Deletar Canais",
        description: "Registra a exclusão de canais.",
      },
      {
        id: "atualizar_canais",
        label: "Atualizar Canais",
        description: "Registra alterações em canais existentes.",
      },
    ],
  },
  {
    id: "membros_silenciados",
    label: "Membros Silenciados",
    items: [
      {
        id: "silenciar_chat",
        label: "Silenciar chat",
        description: "Registra silenciamentos de chat (Timeout).",
      },
      {
        id: "silenciar_voz",
        label: "Silenciar voz",
        description: "Registra silenciamentos de voz.",
      },
    ],
  },
  {
    id: "recepcao_bots",
    label: "Recepção e Bots",
    items: [
      {
        id: "entrada",
        label: "Entrada",
        description: "Registra a entrada de novos membros.",
      },
      {
        id: "saida",
        label: "Saída",
        description: "Registra a saída de membros do servidor.",
      },
      {
        id: "invites",
        label: "Logs Invites",
        description: "Registra o uso de convites para entrar no servidor.",
      },
      {
        id: "bots",
        label: "Bots adicionados",
        description: "Registra quando um bot é adicionado ao servidor.",
      },
    ],
  },
  {
    id: "mensagens",
    label: "Mensagens",
    items: [
      {
        id: "mensagens_deletadas",
        label: "Mensagens deletadas",
        description: "Registra exclusões de mensagens.",
      },
      {
        id: "mensagens_editadas",
        label: "Mensagens Editadas",
        description: "Registra edições de mensagens existentes.",
      },
    ],
  },
  {
    id: "trafego_voz",
    label: "Tráfego de Voz",
    items: [
      {
        id: "trafego",
        label: "Tráfego",
        description: "Registra entrada e saída de membros em canais de voz.",
      },
    ],
  },
];

const Dashboard = () => {
  const { guildId } = useParams();
  const navigate = useNavigate();
  const [config, setConfig] = useState<any>(null);
  const [originalConfig, setOriginalConfig] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(categories[0].items[0].id);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">(
    "idle",
  );
  const [isDirty, setIsDirty] = useState(false);

  // Estado para grupos expandidos da sidebar
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    {
      Geral: true,
      Comunidade: true, // Expandido por padrão como no exemplo
      Moderação: false,
      Proteção: false,
      Servidor: false,
      VIP: false,
      Logs: false,
    },
  );

  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupName]: !prev[groupName],
    }));
  };

  // Removendo timeouts de auto-save pois agora é manual
  const configRef = useRef<any>(null);
  const [serverStats, setServerStats] = useState<any>(null);

  // Permissões state
  const [permAddType, setPermAddType] = useState<"user" | "role">("user");
  const [permAddStep, setPermAddStep] = useState(1);
  const [permAddLevel, setPermAddLevel] = useState<"basic" | "full">("basic");
  const [permCargoEnabled, setPermCargoEnabled] = useState(false);
  const [permSiteEnabled, setPermSiteEnabled] = useState(false);
  const [serverRoles, setServerRoles] = useState<
    { id: string; name: string; color: number }[]
  >([]);
  const [selectedRole, setSelectedRole] = useState("");
  const [userInput, setUserInput] = useState("");
  const [siteUsers, setSiteUsers] = useState<
    { id: string; username: string; avatar: string; global_name?: string; loading?: boolean; error?: boolean }[]
  >([]);
  const [selectedUser, setSelectedUser] = useState("");

  // Busca automática de usuário ao digitar ID
  useEffect(() => {
    const fetchUserPreview = async () => {
      const id = userInput.trim();
      if (id.length >= 17 && id.length <= 19 && /^\d+$/.test(id)) {
        if (siteUsers.find(u => u.id === id)) return; // Já temos
        try {
          const res = await axios.get(`/api/discord/user/${id}`, { withCredentials: true });
          if (res.data) {
            setSiteUsers(prev => [...prev, { ...res.data, perms: [], loading: false, error: false }]);
          }
        } catch (err: any) {
          // Marca o usuário como erro para o frontend saber que falhou
          setSiteUsers(prev => [...prev, { id, username: "Não encontrado", avatar: "", error: true }]);
        }
      }
    };
    const timer = setTimeout(fetchUserPreview, 500); // Debounce de 500ms
    return () => clearTimeout(timer);
  }, [userInput, siteUsers]);

  // Webhook States
  const [webhookData, setWebhookData] = useState<any>({
    channelId: "",
    embed: {
      title: "",
      description: "",
      color: "#747f8d",
      author: { name: "", icon_url: "" },
      footer: { text: "", icon_url: "" },
      thumbnail: { url: "" },
      image: { url: "" },
      fields: [],
    },
    content: "",
  });
  const [guildChannels, setGuildChannels] = useState<
    { id: string; name: string }[]
  >([]);
  const [isSendingWebhook, setIsSendingWebhook] = useState(false);
  const [webhookTemplates, setWebhookTemplates] = useState<any[]>([]);
  const [templateName, setTemplateName] = useState("");
  const [movChatSubTab, setMovChatSubTab] = useState<
    "configuracao" | "ranking"
  >("configuracao");
  const [selectedMovChatRole, setSelectedMovChatRole] = useState("");
  const [selectedMovChatChannel, setSelectedMovChatChannel] = useState("");
  const [selectedTwitterChannel, setSelectedTwitterChannel] = useState("");
  const [logsCategoryTab, setLogsCategoryTab] = useState(LOG_CATEGORIES[0].id);
  const [selectedProtecaoRole, setSelectedProtecaoRole] = useState<
    Record<string, string>
  >({});

  const addProtecaoRole = (shieldId: string) => {
    const roleId = selectedProtecaoRole[shieldId];
    if (!roleId) return;

    const currentRoles = config?.ProtecaoGeral?.[`${shieldId}_roles`] || [];
    if (currentRoles.includes(roleId)) return;

    handleNestedChange("ProtecaoGeral", `${shieldId}_roles`, [
      ...currentRoles,
      roleId,
    ]);
    setSelectedProtecaoRole((prev) => ({ ...prev, [shieldId]: "" }));
  };

  const removeProtecaoRole = (shieldId: string, roleId: string) => {
    const currentRoles = config?.ProtecaoGeral?.[`${shieldId}_roles`] || [];
    handleNestedChange(
      "ProtecaoGeral",
      `${shieldId}_roles`,
      currentRoles.filter((id: string) => id !== roleId),
    );
  };

  useEffect(() => {
    if (
      (activeTab === "webhook" ||
        activeTab === "contadorcall" ||
        activeTab === "movchat" ||
        activeTab === "twitter" ||
        activeTab === "logs") &&
      guildId
    ) {
      const fetchChannels = async () => {
        try {
          const res = await axios.get(
            `/api/guilds/${guildId}/channels`,
            { withCredentials: true },
          );
          setGuildChannels(res.data);
        } catch (err) {
          console.error("Erro ao buscar canais:", err);
        }
      };
      fetchChannels();

      if (activeTab === "webhook") {
        // Carregar templates do localStorage por enquanto
        const saved = localStorage.getItem(`webhook_templates_${guildId}`);
        if (saved) {
          setWebhookTemplates(JSON.parse(saved));
        }
      }
    }
  }, [activeTab, guildId]);

  const handleWebhookSend = async () => {
    if (!webhookData.channelId) {
      alert("Selecione um canal de destino.");
      return;
    }
    setIsSendingWebhook(true);
    try {
      await axios.post(
        `/api/guilds/${guildId}/webhook/send`,
        webhookData,
        { withCredentials: true },
      );
      // Mostrar toast se possível, ou alert simples
      alert("Webhook enviado com sucesso!");
    } catch (err) {
      console.error("Erro ao enviar webhook:", err);
      alert("Erro ao enviar webhook.");
    } finally {
      setIsSendingWebhook(false);
    }
  };

  const handleSaveTemplate = () => {
    if (!templateName.trim()) {
      alert("Dê um nome ao seu template.");
      return;
    }
    const newTemplate = {
      id: Date.now().toString(),
      name: templateName,
      data: JSON.parse(JSON.stringify(webhookData)),
    };
    const updated = [...webhookTemplates, newTemplate];
    setWebhookTemplates(updated);
    localStorage.setItem(
      `webhook_templates_${guildId}`,
      JSON.stringify(updated),
    );
    setTemplateName("");
    alert("Template salvo!");
  };

  const handleDeleteTemplate = (id: string) => {
    const updated = webhookTemplates.filter((t: any) => t.id !== id);
    setWebhookTemplates(updated);
    localStorage.setItem(
      `webhook_templates_${guildId}`,
      JSON.stringify(updated),
    );
  };

  const handleLoadTemplate = (template: any) => {
    setWebhookData(JSON.parse(JSON.stringify(template.data)));
    alert(`Template "${template.name}" carregado!`);
  };

  const handleAddField = () => {
    if (webhookData.embed.fields.length >= 25) {
      alert("Limite de 25 campos atingido.");
      return;
    }
    setWebhookData((prev: any) => ({
      ...prev,
      embed: {
        ...prev.embed,
        fields: [
          ...prev.embed.fields,
          { name: "Novo campo", value: "Conteúdo do campo", inline: false },
        ],
      },
    }));
  };

  const handleRemoveField = (index: number) => {
    setWebhookData((prev: any) => ({
      ...prev,
      embed: {
        ...prev.embed,
        fields: prev.embed.fields.filter((_: any, i: number) => i !== index),
      },
    }));
  };

  const handleFieldChange = (index: number, key: string, value: any) => {
    setWebhookData((prev: any) => ({
      ...prev,
      embed: {
        ...prev.embed,
        fields: prev.embed.fields.map((f: any, i: number) =>
          i === index ? { ...f, [key]: value } : f,
        ),
      },
    }));
  };

  const addSiteUser = async (forcedPerms: string[] = []) => {
    const id = userInput.trim();
    if (!id) return;

    let alreadyIn = false;
    setConfig((prev: any) => {
      if (prev?.PermissoesSite?.usuarios?.some((u: any) => u.id === id)) {
        alreadyIn = true;
      }
      return prev;
    });

    if (alreadyIn) {
      alert("Usuário já configurado.");
      return;
    }

    const cached = siteUsers.find((u) => u.id === id && !u.error);
    
    const pushUserToConfig = (userObj: any) => {
      handleNestedChange("PermissoesSite", "usuarios", (prevUsers: any[]) => {
        const users = prevUsers || [];
        if (users.some(u => u.id === userObj.id)) return users;
        return [...users, { id: userObj.id, perms: forcedPerms }];
      });
      handleNestedChange("PermissoesSite", "ativado", true);
      setPermSiteEnabled(true);
    };

    if (cached) {
      pushUserToConfig(cached);
      return;
    }

    setSiteUsers((prev) => [
      ...prev,
      { id, username: id, avatar: "https://cdn.discordapp.com/embed/avatars/0.png", loading: true },
    ]);

    try {
      const res = await axios.get(`/api/discord/user/${id}`, { withCredentials: true });
      const newUser = { ...res.data, perms: [], loading: false };
      setSiteUsers((prev) => prev.map((u) => (u.id === id ? newUser : u)));
      pushUserToConfig(newUser);
    } catch {
      const newUser = { id, username: id, avatar: "https://cdn.discordapp.com/embed/avatars/0.png", perms: [], loading: false };
      setSiteUsers((prev) => prev.map((u) => (u.id === id ? newUser : u)));
      pushUserToConfig(newUser);
    }
  };

  const removeSiteUser = (id: string) => {
    setSiteUsers((prev) => prev.filter((u) => u.id !== id));
    if (selectedUser === id) setSelectedUser("");

    // Sync with config
    handleNestedChange(
      "PermissoesSite",
      "usuarios",
      (currentUsers: any[]) => (currentUsers || []).filter((u: any) => u.id !== id),
    );
  };

  // Manter ref sempre atualizada
  useEffect(() => {
    configRef.current = config;
  }, [config]);

  const saveToServer = useCallback(async () => {
    if (!config || !guildId) return;
    setSaveStatus("saving");
    try {
      await axios.put(
        `/api/guilds/${guildId}/config`,
        config,
        {
          withCredentials: true,
        },
      );
      setOriginalConfig(JSON.parse(JSON.stringify(config)));
      setSaveStatus("saved");
      setIsDirty(false);
      setTimeout(() => setSaveStatus("idle"), 4000);
    } catch (error: any) {
      console.error(error);
      setSaveStatus("idle");
      const errorMessage =
        error.response?.data?.details ||
        error.response?.data?.error ||
        error.message ||
        "Erro desconhecido ao salvar.";
      alert(`Erro ao salvar configurações: ${errorMessage}`);
    }
  }, [config, guildId]);

  const handleDiscard = () => {
    if (originalConfig) {
      setConfig(JSON.parse(JSON.stringify(originalConfig)));
      setIsDirty(false);
    }
  };

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const isPremium = config?.premium || false;
  const isDeveloper = config?._isDeveloper || false;

  const handleNestedChange = (section: string, field: string, value: any) => {
    setConfig((prev: any) => {
      const currentSection = prev?.[section] || {};
      const actualValue = typeof value === 'function' ? value(currentSection[field]) : value;
      
      const updated = {
        ...prev,
        [section]: {
          ...currentSection,
          [field]: actualValue,
        },
      };
      setIsDirty(true);
      return updated;
    });
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "avatar" | "banner",
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("O arquivo deve ter no máximo 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      handleNestedChange("Configuracoes", field, base64);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const [configResponse, rolesResponse] = await Promise.all([
          axios.get(`/api/guilds/${guildId}/config`, {
            withCredentials: true,
          }),
          axios
            .get(`/api/guilds/${guildId}/roles`, {
              withCredentials: true,
            })
            .catch(() => ({ data: [] })),
        ]);
        setConfig(configResponse.data);
        setOriginalConfig(configResponse.data);
        setServerRoles(rolesResponse.data || []);

        // Inicializar estados de permissões
        if (configResponse.data.PermissoesCargo) {
          setPermCargoEnabled(
            configResponse.data.PermissoesCargo.ativado || false,
          );
        }
        if (configResponse.data.PermissoesSite) {
          setPermSiteEnabled(
            configResponse.data.PermissoesSite.ativado || false,
          );
          
          const usersInConfig = configResponse.data.PermissoesSite.usuarios || [];
          setSiteUsers(usersInConfig);
          setSiteUsers(usersInConfig.map((u: any) => ({ ...u, loading: true, error: false }))); // Adiciona loading e error

          // Buscar metadados dos usuários do site se houver
          if (usersInConfig.length > 0) {
            usersInConfig.forEach(async (u: any) => {
              try {
                const res = await axios.get(`/api/discord/user/${u.id}`, { withCredentials: true });
                setSiteUsers(prev => prev.map(pu => pu.id === u.id ? { ...res.data, perms: u.perms || [], loading: false, error: false } : pu));
              } catch (e: any) {
                console.warn(`[Permissoes] Falha ao carregar metadados para ${u.id}:`, e.response?.data?.error || e.message);
                setSiteUsers(prev => prev.map(pu => pu.id === u.id ? { ...pu, loading: false, error: true } : pu));
              }
            });
          }
        }
      } catch (error) {
        console.error("Erro ao puxar configuração:", error);
        navigate("/lista", { replace: true });
      } finally {
        setIsLoading(false);
      }
    };

    const fetchStats = async () => {
      try {
        const res = await axios.get(
          `/api/guilds/${guildId}/stats`,
          { withCredentials: true },
        );
        setServerStats(res.data);
      } catch (err) {
        console.error("Erro ao carregar estatísticas:", err);
      }
    };

    if (guildId) {
      fetchConfig();
      fetchStats();
    }
  }, [guildId, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-white/10 border-t-[#bc224d] animate-spin"></div>
      </div>
    );
  }

  const allCategories = categories.flatMap((g) => g.items);
  const activeCategory =
    allCategories.find((c) => c.id === activeTab) || allCategories[0];
  const ActiveIcon = activeCategory.icon;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      <Navbar />

      <main className="flex-1 w-full pt-20 flex flex-col md:flex-row overflow-hidden">
        <aside className="hidden md:flex flex-col w-[280px] shrink-0 border-r border-white/5 bg-[#0a0a0a]/40 backdrop-blur-xl px-4 py-6 sticky top-20 h-[calc(100vh-5rem)] overflow-hidden">
          {/* Cabeçalho do Servidor na Sidebar */}
          <div className="flex items-center gap-3 rounded-xl border border-[#1e1f22]/70 bg-white/[0.03] px-3 py-2">
            <div className="w-8 h-8 shrink-0 rounded-xl bg-gradient-to-br from-[#bc224d] to-[#7a1632] flex items-center justify-center text-white text-xs font-semibold overflow-hidden shadow-lg shadow-[#bc224d]/20 border border-white/5">
              {serverStats?.bot?.avatar ? (
                <img
                  src={serverStats.bot.avatar}
                  alt="Bot Avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src="https://i.imgur.com/rIDrnAG.png"
                  alt="Bot Avatar"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                Servidor
              </p>
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold text-white truncate max-w-[140px]">
                  {config?.Configuracoes?.username || serverStats?.bot?.username || "Wyz"}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 my-1 opacity-50"></div>

          <ScrollArea className="flex-1 -mr-3 pr-3">
            <div className="flex flex-col gap-1 px-1">
              {/* Seção Superior (Ações Core) */}
              <div className="grid gap-1 mb-4">
                {categories
                  .find((g) => g.group === "Geral")
                  ?.items.map((cat) => {
                    const Icon = cat.icon;
                    const isActive = activeTab === cat.id;

                    // Cores específicas para botões core como no exemplo
                    let activeClass = "bg-[#bc224d]/15 text-[#bc224d]";
                    let iconClass = "text-[#bc224d]";

                    // O exemplo mostra Permissões em Vermelho
                    if (cat.id === "permissoes" && isActive) {
                      activeClass = "bg-red-500/10 text-red-500";
                      iconClass = "text-red-500";
                    }

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveTab(cat.id)}
                        className={`group w-full text-left px-3 py-2 rounded-xl text-xs transition-all flex items-center gap-2.5 font-semibold ${
                          isActive
                            ? activeClass
                            : "text-neutral-400 hover:text-neutral-200 hover:bg-white/5"
                        }`}
                      >
                        <Icon
                          className={`w-3.5 h-3.5 transition-colors ${
                            isActive
                              ? iconClass
                              : "text-neutral-500 group-hover:text-neutral-300"
                          }`}
                        />
                        {cat.label}
                      </button>
                    );
                  })}
              </div>

              <div className="px-2 pb-2 text-[10px] text-neutral-500 font-bold uppercase tracking-[0.3em]">
                Módulos
              </div>

              {/* Seção de Módulos (Categorias) */}
              <div className="flex flex-col gap-1">
                {categories
                  .filter((g) => g.group !== "Geral")
                  .map((group) => {
                    const isExpanded = expandedGroups[group.group];

                    // Ícones específicos como no exemplo
                    let GroupIcon = LayoutGrid;
                    if (group.group === "Comunidade") GroupIcon = Users;
                    if (group.group === "Moderação") GroupIcon = ShieldAlert;
                    if (group.group === "Proteção") GroupIcon = ShieldCheck;
                    if (group.group === "Servidor") GroupIcon = ClipboardList;
                    if (group.group === "VIP") GroupIcon = Crown;
                    if (group.group === "Logs") GroupIcon = ScrollText;

                    return (
                      <div key={group.group} className="mb-1">
                        <button
                          type="button"
                          onClick={() => toggleGroup(group.group)}
                          className="w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-[11px] font-bold text-neutral-500 uppercase tracking-[0.1em] hover:text-neutral-300 transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <GroupIcon className="w-3.5 h-3.5 text-neutral-500" />
                            {group.group}
                          </span>
                          <span className="flex items-center gap-2">
                            <span className="text-[10px] text-neutral-500/40 font-mono">
                              {group.items.length}
                            </span>
                            <ChevronDown
                              className={`w-3 h-3 transition-transform duration-200 ${isExpanded ? "rotate-0" : "-rotate-90"}`}
                            />
                          </span>
                        </button>

                        {isExpanded && (
                          <div className="mt-1 grid gap-0.5 pl-2 border-l border-white/5 ml-3 animate-in fade-in slide-in-from-left-1 duration-200">
                            {group.items.map((cat) => {
                              const Icon = cat.icon;
                              const isActive = activeTab === cat.id;

                              return (
                                <button
                                  key={cat.id}
                                  type="button"
                                  onClick={() => setActiveTab(cat.id)}
                                  className={`group w-full text-left px-3 py-1.5 rounded-xl text-xs transition-all flex items-center gap-2.5 font-medium ${
                                    isActive
                                      ? "bg-[#bc224d]/10 text-[#bc224d]"
                                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                                  }`}
                                >
                                  <Icon
                                    className={`w-3 h-3 transition-colors ${
                                      isActive
                                        ? "text-[#bc224d]"
                                        : "text-neutral-500 group-hover:text-neutral-400"
                                    }`}
                                  />
                                  {cat.label}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          </ScrollArea>
        </aside>

        {/* Conteúdo Central Clean */}
        <div className="flex-1 flex flex-col h-full bg-[#0a0a0a]">
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Cabeçalho do Conteúdo */}
            <div className="px-6 py-5 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/[0.02]">
              <div>
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <div className="p-1.5 bg-[#bc224d]/10 rounded-md">
                    <ActiveIcon className="w-5 h-5 text-[#bc224d]" />
                  </div>
                  Módulo: {activeCategory.label}
                </h2>
                <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed max-w-lg">
                  {activeCategory.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {saveStatus === "saving" && (
                  <div className="flex items-center gap-2 text-neutral-400 animate-pulse">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span className="text-xs font-medium">Salvando...</span>
                  </div>
                )}
              </div>
            </div>

            {/* Área de Inputs / Formulário */}
            <div className="p-6 md:p-10 flex-1 overflow-y-auto custom-scrollbar">
              <div className="w-full">
                {activeTab === "geral" ? (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="rounded-2xl bg-[#111]/40 border border-white/5 p-6 shadow-xl relative overflow-hidden backdrop-blur-sm">
                      <div className="space-y-6 relative z-10">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                              Resumo do servidor
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-center">
                                <LayoutGrid className="w-4 h-4 text-[#bc224d]" />
                              </div>
                              <h2 className="text-xl font-bold text-white tracking-tight">
                                Visão Geral
                              </h2>
                            </div>
                          </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                          <div className="group relative rounded-2xl bg-[#0a0a0a]/60 border border-white/5 p-4 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.04] hover:border-[#bc224d]/30 overflow-hidden">
                            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#bc224d]/40 to-transparent"></div>
                            <div className="flex items-center gap-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                              <Sparkles className="w-3 h-3 text-[#bc224d]" />
                              <span>Bot do servidor</span>
                            </div>
                            <div className="flex items-center gap-3 mt-4">
                              <div className="w-10 h-10 rounded-full bg-[#111] border border-white/10 overflow-hidden shrink-0">
                                <img
                                  src={
                                    serverStats?.bot?.avatar ||
                                    "https://cdn.discordapp.com/embed/avatars/0.png"
                                  }
                                  alt={serverStats?.bot?.username || "Bot"}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-white leading-tight truncate">
                                  {serverStats?.bot?.username || "Bot"}
                                </p>
                                <p className="text-[10px] text-neutral-500 mt-1">
                                  Prefixo:{" "}
                                  <span className="text-[#bc224d] font-bold">
                                    {config?.Configuracoes?.prefix || "!"}
                                  </span>
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="group relative rounded-2xl bg-[#0a0a0a]/60 border border-white/5 p-4 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.04] hover:border-[#bc224d]/30 overflow-hidden">
                            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#bc224d]/40 to-transparent"></div>
                            <div className="flex items-center gap-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                              {(() => {
                                const id = String(guildId);
                                const devIds = [
                                  "607700740097441803",
                                  "607700740097441800",
                                  "408002057522380801",
                                  "408002057522380800",
                                ];
                                return devIds.includes(id) ? (
                                  <>
                                    <Shield className="w-3 h-3 text-[#bc224d]" />
                                    <span>Desenvolvedor</span>
                                  </>
                                ) : (
                                  <>
                                    <Users className="w-3 h-3 text-[#bc224d]" />
                                    <span>Membros</span>
                                  </>
                                );
                              })()}
                            </div>
                            <div className="mt-3">
                              <p className="text-2xl font-black text-white leading-none">
                                {(() => {
                                  const id = String(guildId);
                                  const devIds = [
                                    "607700740097441803",
                                    "607700740097441800",
                                    "408002057522380801",
                                    "408002057522380800",
                                  ];
                                  return devIds.includes(id)
                                    ? "OFICIAL"
                                    : (serverStats?.stats?.members ?? "0");
                                })()}
                              </p>
                              <p className="text-[10px] text-neutral-500 mt-2 font-medium">
                                {(() => {
                                  const id = String(guildId);
                                  const devIds = [
                                    "607700740097441803",
                                    "607700740097441800",
                                    "408002057522380801",
                                    "408002057522380800",
                                  ];
                                  return devIds.includes(id)
                                    ? "Servidor do Desenvolvedor"
                                    : "No servidor atual";
                                })()}
                              </p>
                            </div>
                          </div>

                          <div className="group relative rounded-2xl bg-[#0a0a0a]/60 border border-white/5 p-4 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.04] hover:border-[#bc224d]/30 overflow-hidden">
                            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#bc224d]/40 to-transparent"></div>
                            <div className="flex items-center gap-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                              <Tags className="w-3 h-3 text-[#bc224d]" />
                              <span>Cargos</span>
                            </div>
                            <div className="mt-3">
                              <p className="text-2xl font-black text-white leading-none">
                                {serverStats?.stats?.roles ?? "0"}
                              </p>
                              <p className="text-[10px] text-neutral-500 mt-2 font-medium">
                                Cargos criados
                              </p>
                            </div>
                          </div>

                          <div className="group relative rounded-2xl bg-[#0a0a0a]/60 border border-white/5 p-4 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.04] hover:border-[#bc224d]/30 overflow-hidden">
                            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#bc224d]/40 to-transparent"></div>
                            <div className="flex items-center gap-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                              <MessageSquare className="w-3 h-3 text-[#bc224d]" />
                              <span>Canais</span>
                            </div>
                            <div className="mt-3">
                              <p className="text-2xl font-black text-white leading-none">
                                {serverStats?.stats?.channels ?? "0"}
                              </p>
                              <p className="text-[10px] text-neutral-500 mt-2 font-medium">
                                Canais de texto e voz
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent">
                          <div className="rounded-2xl bg-[#0a0a0a]/80 border border-transparent p-5 shadow-lg space-y-5 backdrop-blur-md">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                              <div>
                                <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                                  Registro de auditoria
                                </p>
                                <div className="flex items-center gap-2 mt-1">
                                  <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-center">
                                    <ScrollText className="w-4 h-4 text-[#bc224d]" />
                                  </div>
                                  <h2 className="text-lg font-bold text-white">
                                    Auditoria
                                  </h2>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  className="h-9 w-9 inline-flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/5 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-60 disabled:cursor-not-allowed group"
                                  title="Atualizar"
                                >
                                  <RefreshCcw className="h-4 w-4 group-hover:rotate-180 transition-transform duration-500" />
                                </button>
                                <button className="h-9 px-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-medium text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-colors">
                                  Limpar registro
                                </button>
                                <button className="h-9 px-3 rounded-xl bg-white/[0.04] border border-white/5 text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/10 transition-colors">
                                  Limpar filtros
                                </button>
                              </div>
                            </div>

                            <div className="grid gap-3 lg:grid-cols-[2fr_1fr_1fr]">
                              <input
                                placeholder="Buscar por usuário, ação ou descrição"
                                className="h-10 px-3 rounded-xl bg-white/[0.02] border border-white/5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#bc224d]/50 focus:ring-1 focus:ring-[#bc224d]/50 transition-all outline-none"
                                defaultValue=""
                              />
                              <div className="relative">
                                <button
                                  type="button"
                                  className="h-10 w-full inline-flex items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-3 text-sm text-neutral-300 transition-colors hover:bg-white/[0.06] hover:border-white/10 focus:outline-none"
                                >
                                  <span className="truncate">
                                    Todos os usuários
                                  </span>
                                  <ChevronDown className="h-4 w-4 text-neutral-500" />
                                </button>
                              </div>
                              <div className="grid grid-cols-[1fr_1fr] gap-2">
                                <div className="relative">
                                  <button
                                    type="button"
                                    className="h-10 w-full inline-flex items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-3 text-sm text-neutral-300 transition-colors hover:bg-white/[0.06] hover:border-white/10 focus:outline-none"
                                  >
                                    <span className="truncate">Tudo</span>
                                    <ChevronDown className="h-4 w-4 text-neutral-500" />
                                  </button>
                                </div>
                                <div className="relative">
                                  <button
                                    type="button"
                                    className="h-10 w-full inline-flex items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-3 text-sm text-neutral-300 transition-colors hover:bg-white/[0.06] hover:border-white/10 focus:outline-none"
                                  >
                                    <span className="truncate">Recentes</span>
                                    <ChevronDown className="h-4 w-4 text-neutral-500" />
                                  </button>
                                </div>
                              </div>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-3">
                              <div className="rounded-xl bg-white/[0.02] border border-white/5 p-4">
                                <p className="text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
                                  Registros filtrados
                                </p>
                                <p className="text-xl font-bold text-white mt-1">
                                  0
                                </p>
                              </div>
                              <div className="rounded-xl bg-white/[0.02] border border-white/5 p-4">
                                <p className="text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
                                  Usuários envolvidos
                                </p>
                                <p className="text-xl font-bold text-white mt-1">
                                  0
                                </p>
                              </div>
                              <div className="rounded-xl bg-white/[0.02] border border-white/5 p-4">
                                <p className="text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
                                  Últimas 24h
                                </p>
                                <p className="text-xl font-bold text-white mt-1">
                                  0
                                </p>
                              </div>
                            </div>

                            <div className="rounded-xl bg-white/[0.02] border border-white/5 p-8 text-center flex flex-col items-center justify-center">
                              <ScrollText className="w-8 h-8 text-neutral-600 mb-3" />
                              <p className="text-sm font-medium text-neutral-300">
                                Nenhum registro encontrado
                              </p>
                              <p className="text-[13px] text-neutral-500 mt-1">
                                As ações administrativas realizadas no painel
                                aparecerão aqui.
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="grid gap-3 lg:grid-cols-2">
                          <div className="relative rounded-2xl bg-[#0a0a0a]/40 border border-white/5 p-5 shadow-lg overflow-hidden group">
                            <div className="blur-[3px] opacity-70 transition-all duration-500">
                              <div className="flex items-center justify-between">
                                <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                                  Membros online
                                </p>
                                <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded-md text-neutral-500">
                                  Últimas 24h
                                </span>
                              </div>
                              <div className="mt-5 grid grid-cols-12 gap-1.5 items-end h-16">
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(
                                  (i) => (
                                    <div
                                      key={i}
                                      className="rounded-t-sm bg-[#bc224d]/60 w-full"
                                      style={{
                                        height: `${Math.max(20, Math.random() * 100)}%`,
                                      }}
                                    ></div>
                                  ),
                                )}
                              </div>
                            </div>
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a]/80 text-center p-4 backdrop-blur-[2px] transition-all group-hover:bg-[#0a0a0a]/90">
                              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#bc224d]/30 bg-[#bc224d]/10 px-3 py-1.5 text-[11px] font-bold text-[#bc224d] shadow-[0_0_15px_rgba(188,34,77,0.2)]">
                                <Crown className="h-3.5 w-3.5" />
                                Análise Premium+
                              </div>
                              <p className="text-sm font-bold text-white mt-3">
                                Desbloqueie métricas em tempo real
                              </p>
                              <p className="text-xs text-neutral-400 mt-1.5 max-w-[200px] leading-relaxed">
                                Ative o Premium+ para acompanhar online e
                                chamadas nas últimas 24h.
                              </p>
                            </div>
                          </div>

                          <div className="relative rounded-2xl bg-[#0a0a0a]/40 border border-white/5 p-5 shadow-lg overflow-hidden group">
                            <div className="blur-[3px] opacity-70 transition-all duration-500">
                              <div className="flex items-center justify-between">
                                <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                                  Membros em call
                                </p>
                                <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded-md text-neutral-500">
                                  Últimas 24h
                                </span>
                              </div>
                              <div className="mt-5 grid grid-cols-12 gap-1.5 items-end h-16">
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(
                                  (i) => (
                                    <div
                                      key={i}
                                      className="rounded-t-sm bg-emerald-500/60 w-full"
                                      style={{
                                        height: `${Math.max(20, Math.random() * 100)}%`,
                                      }}
                                    ></div>
                                  ),
                                )}
                              </div>
                            </div>
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a]/80 text-center p-4 backdrop-blur-[2px] transition-all group-hover:bg-[#0a0a0a]/90">
                              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-bold text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                                <Crown className="h-3.5 w-3.5" />
                                Análise Premium+
                              </div>
                              <p className="text-sm font-bold text-white mt-3">
                                Desbloqueie métricas em tempo real
                              </p>
                              <p className="text-xs text-neutral-400 mt-1.5 max-w-[200px] leading-relaxed">
                                Ative o Premium+ para acompanhar online e
                                chamadas nas últimas 24h.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === "comandos" ? (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        {
                          id: "aparencia",
                          label: "Aparência",
                          icon: Palette,
                          color: "text-blue-400",
                        },
                        {
                          id: "seguranca",
                          label: "Segurança",
                          icon: Shield,
                          color: "text-red-400",
                        },
                        {
                          id: "servidor",
                          label: "Servidor",
                          icon: Settings,
                          color: "text-purple-400",
                        },
                        {
                          id: "tickets",
                          label: "Tickets",
                          icon: Ticket,
                          color: "text-orange-400",
                        },
                        {
                          id: "comunidade",
                          label: "Comunidade",
                          icon: Users,
                          color: "text-emerald-400",
                        },
                        {
                          id: "entretenimento",
                          label: "Entretenimento",
                          icon: MessageSquare,
                          color: "text-pink-400",
                        },
                        {
                          id: "economia-loja",
                          label: "Economia e Loja",
                          icon: DollarSign,
                          color: "text-yellow-400",
                        },
                        {
                          id: "fivem",
                          label: "Área FiveM",
                          icon: Gamepad2,
                          color: "text-cyan-400",
                        },
                      ].map((sys) => (
                        <button
                          key={sys.id}
                          onClick={() => setActiveTab(sys.id)}
                          className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#bc224d]/30 transition-all flex items-center gap-4 text-left group"
                        >
                          <div
                            className={`w-10 h-10 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0 group-hover:bg-[#bc224d]/10 transition-colors`}
                          >
                            <sys.icon
                              className={`w-5 h-5 ${sys.color} group-hover:text-[#bc224d] transition-colors`}
                            />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white">
                              {sys.label}
                            </h4>
                            <p className="text-[11px] text-neutral-500 mt-0.5">
                              Clique para configurar este módulo
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-[#bc224d]/10 to-transparent border border-[#bc224d]/20 text-center">
                      <p className="text-sm text-neutral-300 italic">
                        "Mais sistemas estão sendo desenvolvidos e integrados ao
                        painel web regularmente."
                      </p>
                    </div>
                  </div>
                ) : activeTab === "aparencia" ? (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="rounded-2xl bg-[#111]/40 border border-white/5 p-6 shadow-xl backdrop-blur-sm">
                      <div className="space-y-6">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="text-xs text-neutral-400 font-semibold uppercase tracking-wider">
                              Identidade do bot
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-center">
                                <Palette className="w-4 h-4 text-[#bc224d]" />
                              </div>
                              <h2 className="text-xl font-bold text-white tracking-tight">
                                Aparência
                              </h2>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span className="inline-flex items-center gap-1 rounded-full border border-white/5 bg-white/[0.02] px-3 py-1 text-neutral-400">
                              <Sparkles className="h-3.5 w-3.5 text-[#bc224d]" />
                              Preview instantâneo
                            </span>
                          </div>
                        </div>

                        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
                          <div className="space-y-4">
                            {/* Identidade */}
                            <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 p-5">
                              <div className="flex items-center gap-2 text-[11px] text-discord-text-muted">
                                <User className="w-3.5 h-3.5" />
                                Identidade
                              </div>
                              <div className="grid gap-4 mt-4 sm:grid-cols-2">
                                <label className="text-xs text-discord-text-muted">
                                  Username
                                  <div className="mt-1 relative group">
                                    <Type className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-discord-text-muted group-focus-within:text-white transition-colors" />
                                    <input
                                      className="h-10 w-full pl-9 pr-3 rounded-xl bg-discord-input border border-[#1e1f22] text-sm text-discord-text-primary focus:outline-none focus:ring-1 focus:ring-white/10 transition-all"
                                      placeholder="Nome do bot"
                                      value={
                                        config?.Configuracoes?.username ||
                                        serverStats?.bot?.username || 
                                        "Wyz"
                                      }
                                      onChange={(e) =>
                                        handleNestedChange(
                                          "Configuracoes",
                                          "username",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </div>
                                </label>
                                <label className="text-xs text-discord-text-muted">
                                  Prefixo
                                  <div className="mt-1 relative group">
                                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-discord-text-muted group-focus-within:text-white transition-colors" />
                                    <input
                                      maxLength={5}
                                      value={
                                        config?.Configuracoes?.prefix || ""
                                      }
                                      onChange={(e) =>
                                        handleNestedChange(
                                          "Configuracoes",
                                          "prefix",
                                          e.target.value,
                                        )
                                      }
                                      className="h-10 w-full pl-9 pr-3 rounded-xl bg-discord-input border border-[#1e1f22] text-sm text-discord-text-primary focus:outline-none focus:ring-1 focus:ring-white/10 transition-all font-mono"
                                      placeholder="!"
                                    />
                                  </div>
                                </label>
                              </div>
                            </div>

                            {/* Avatar e banner */}
                            <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 p-5">
                              <div className="flex items-center gap-2 text-[11px] text-discord-text-muted">
                                <ImageIcon className="w-3.5 h-3.5" />
                                Avatar e banner
                              </div>
                              <div className="grid gap-4 mt-4">
                                <div className="text-xs text-discord-text-muted">
                                  <p className="mb-2 font-semibold">Avatar</p>
                                  <div className="flex flex-wrap items-center gap-3">
                                    <input
                                      type="file"
                                      id="avatar-upload-input"
                                      onChange={(e) =>
                                        handleFileChange(e, "avatar")
                                      }
                                      className="hidden"
                                      accept="image/*"
                                    />
                                    <label
                                      htmlFor="avatar-upload-input"
                                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-discord-input border border-[#1e1f22] text-xs text-discord-text-secondary hover:text-white hover:bg-white/5 transition-all cursor-pointer active:scale-95 shadow-lg group/btn"
                                    >
                                      <CloudUpload className="w-4 h-4 text-discord-text-muted group-hover/btn:scale-110 transition-transform" />
                                      <span className="font-medium">
                                        Escolher arquivo
                                      </span>
                                    </label>
                                    <span className="text-[11px] text-discord-text-muted italic bg-white/5 px-2 py-1 rounded-md">
                                      {config?.Configuracoes?.avatar
                                        ? "✓ Arquivo pronto"
                                        : "Avatar atual"}
                                    </span>
                                  </div>
                                </div>
                                <div className="text-xs text-discord-text-muted">
                                  <p className="mb-2 font-semibold">Banner</p>
                                  <div className="flex flex-wrap items-center gap-3">
                                    <input
                                      type="file"
                                      id="banner-upload-input"
                                      onChange={(e) =>
                                        handleFileChange(e, "banner")
                                      }
                                      className="hidden"
                                      accept="image/*"
                                    />
                                    <label
                                      htmlFor="banner-upload-input"
                                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-discord-input border border-[#1e1f22] text-xs text-discord-text-secondary hover:text-white hover:bg-white/5 transition-all cursor-pointer active:scale-95 shadow-lg group/btn"
                                    >
                                      <CloudUpload className="w-4 h-4 text-discord-text-muted group-hover/btn:scale-110 transition-transform" />
                                      <span className="font-medium">
                                        Escolher arquivo
                                      </span>
                                    </label>
                                    <span className="text-[11px] text-discord-text-muted italic bg-white/5 px-2 py-1 rounded-md">
                                      {config?.Configuracoes?.banner
                                        ? "✓ Arquivo pronto"
                                        : "Nenhum selecionado"}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Sobre o bot */}
                            <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 p-5">
                              <div className="flex items-center gap-2 text-[11px] text-discord-text-muted">
                                <Type className="w-3.5 h-3.5" />
                                Sobre o bot
                                <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-discord-yellow/15 border border-discord-yellow/30 px-2 py-0.5 text-[10px] text-discord-yellow">
                                  <Crown className="h-3 w-3" />
                                  Premium
                                </span>
                              </div>
                              <label className="block text-xs text-discord-text-muted mt-4">
                                About me
                                <textarea
                                  disabled={!isDeveloper}
                                  className="mt-2 min-h-[110px] w-full rounded-xl bg-discord-input border border-[#1e1f22] p-3 text-sm text-discord-text-primary resize-none disabled:opacity-60 disabled:cursor-not-allowed"
                                  placeholder="Conte em poucas linhas o que o bot faz de especial no servidor."
                                  value={config?.Configuracoes?.sobre || ""}
                                  onChange={(e) =>
                                    handleNestedChange(
                                      "Configuracoes",
                                      "sobre",
                                      e.target.value,
                                    )
                                  }
                                ></textarea>
                              </label>
                              <p className="mt-3 text-[11px] text-discord-yellow">
                                Disponivel no Premium e Premium+.
                              </p>
                            </div>

                            {/* Cor das embeds */}
                            <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 p-5">
                              <div className="flex items-center gap-2 text-[11px] text-discord-text-muted">
                                <Palette className="w-3.5 h-3.5" />
                                Cor das embeds
                              </div>
                              <div className="mt-4 space-y-4">
                                <div>
                                  <p className="text-[11px] text-neutral-500 mb-2 font-medium uppercase tracking-tight">
                                    Paleta personalizada
                                  </p>
                                  <a
                                    href="https://corhexa.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-[11px] text-[#bc224d] hover:text-[#bc224d]/80 transition-colors mb-4 group"
                                  >
                                    Gerador de cores (corhexa.com)
                                    <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                                  </a>

                                  <div className="flex flex-wrap items-center gap-2 mb-4">
                                    <input
                                      type="text"
                                      className="h-9 w-28 rounded-xl bg-[#0a0a0a]/40 border border-white/5 px-3 text-xs text-white font-mono focus:ring-1 focus:ring-[#bc224d]/40 outline-none"
                                      placeholder="#bc224d"
                                      value={
                                        config?.Configuracoes?.embed ||
                                        config?.Configuracoes?.cor ||
                                        "#bc224d"
                                      }
                                      onChange={(e) => {
                                        const val = e.target.value;
                                        const cleanHex = val.replace("#", "");
                                        const dec = parseInt(cleanHex, 16);
                                        
                                        // Campos em Configuracoes
                                        handleNestedChange("Configuracoes", "embed", val);
                                        handleNestedChange("Configuracoes", "cor", val); // Mantemos hex por compatibilidade
                                        handleNestedChange("Configuracoes", "Cor", val);
                                        handleNestedChange("Configuracoes", "Embed", val);
                                        handleNestedChange("Configuracoes", "color", val);
                                        handleNestedChange("Configuracoes", "Color", val);
                                        handleNestedChange("Configuracoes", "hex", val);
                                        handleNestedChange("Configuracoes", "cor_hex", cleanHex);
                                        handleNestedChange("Configuracoes", "embed_hex", cleanHex);
                                        handleNestedChange("Configuracoes", "cor_embed", val);
                                        handleNestedChange("Configuracoes", "embed_color", val);
                                        
                                        if (!isNaN(dec)) {
                                          handleNestedChange("Configuracoes", "embed_int", dec);
                                          handleNestedChange("Configuracoes", "cor_int", dec);
                                          handleNestedChange("Configuracoes", "color_int", dec);
                                        }

                                        // Campos no Root
                                        setConfig((prev: any) => ({
                                          ...prev,
                                          embed: val,
                                          cor: val,
                                          color: val,
                                          hex: val,
                                          cor_hex: cleanHex,
                                          embed_hex: cleanHex,
                                          Color: val,
                                          Embed: val,
                                          embed_int: isNaN(dec) ? undefined : dec,
                                          cor_int: isNaN(dec) ? undefined : dec,
                                          color_int: isNaN(dec) ? undefined : dec,
                                          cor_embed: val,
                                          embed_color: val
                                        }));
                                      }}
                                    />
                                    <button
                                      type="button"
                                      className="h-9 px-4 rounded-xl bg-white/[0.04] border border-white/5 text-xs text-neutral-400 hover:text-white hover:bg-white/10 transition-all font-medium"
                                    >
                                      Adicionar cor
                                    </button>
                                    <div className="flex items-center gap-2 rounded-xl border border-white/5 bg-[#0a0a0a]/40 px-3 py-2 text-[11px] text-neutral-300">
                                      <span
                                        className="h-3 w-3 rounded-full shadow-[0_0_8px_rgba(188,34,77,0.4)]"
                                        style={{
                                          backgroundColor:
                                            config?.Configuracoes?.embed ||
                                            config?.Configuracoes?.cor ||
                                            "#bc224d",
                                        }}
                                      ></span>
                                      {config?.Configuracoes?.embed ||
                                        config?.Configuracoes?.cor ||
                                        "#bc224d"}
                                    </div>
                                  </div>

                                  <div className="flex flex-wrap gap-2.5">
                                    {[
                                      { name: "Red", hex: "#bc224d", theme: "Vermelho" },
                                      { name: "Pink", hex: "#eb459e", theme: "Rosa" },
                                      { name: "Purple", hex: "#9449FF", theme: "Roxo" },
                                      { name: "Indigo", hex: "#5865F2", theme: "Azul" },
                                      { name: "Blue", hex: "#00b0f4", theme: "Azul" },
                                      { name: "Emerald", hex: "#57f287", theme: "Verde" },
                                      { name: "Green", hex: "#2d7d46", theme: "Verde" },
                                      { name: "Yellow", hex: "#faa61a", theme: "Amarelo" },
                                      { name: "Grey", hex: "#747f8d", theme: "Preto" },
                                      { name: "Black", hex: "#000000", theme: "Preto" },
                                      { name: "White", hex: "#ffffff", theme: "Branco" },
                                    ].map((cor) => (
                                      <button
                                        key={cor.hex}
                                        onClick={() => {
                                          const val = cor.hex;
                                          const cleanHex = val.replace("#", "");
                                          const dec = parseInt(cleanHex, 16);

                                          // Em Configuracoes
                                          handleNestedChange("Configuracoes", "cor", cor.theme);
                                          handleNestedChange("Configuracoes", "cor_nome", cor.theme);
                                          handleNestedChange("Configuracoes", "embed", val);
                                          handleNestedChange("Configuracoes", "Cor", cor.theme);
                                          handleNestedChange("Configuracoes", "Embed", val);
                                          handleNestedChange("Configuracoes", "color", val);
                                          handleNestedChange("Configuracoes", "Color", val);
                                          handleNestedChange("Configuracoes", "hex", val);
                                          handleNestedChange("Configuracoes", "cor_hex", cleanHex);
                                          handleNestedChange("Configuracoes", "embed_hex", cleanHex);
                                          handleNestedChange("Configuracoes", "cor_embed", val);
                                          handleNestedChange("Configuracoes", "embed_color", val);
                                          handleNestedChange("Configuracoes", "embed_int", dec);
                                          handleNestedChange("Configuracoes", "cor_int", dec);
                                          handleNestedChange("Configuracoes", "color_int", dec);

                                          // Root level
                                          setConfig((prev: any) => ({
                                            ...prev,
                                            embed: val,
                                            cor: cor.theme,
                                            color: val,
                                            hex: val,
                                            cor_hex: cleanHex,
                                            embed_hex: cleanHex,
                                            Color: val,
                                            Embed: val,
                                            embed_int: dec,
                                            cor_int: dec,
                                            color_int: dec,
                                            cor_embed: val,
                                            embed_color: val
                                          }));
                                        }}
                                        type="button"
                                        className={`relative h-10 w-10 rounded-xl border transition-all hover:scale-110 shadow-lg ${config?.Configuracoes?.embed === cor.hex ? "border-white ring-2 ring-[#bc224d]/40 scale-105" : "border-white/10 hover:border-white/30"}`}
                                        style={{ backgroundColor: cor.hex }}
                                        title={cor.name}
                                      >
                                        {config?.Configuracoes?.embed ===
                                          cor.hex && (
                                          <div className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-[#bc224d] border border-white flex items-center justify-center text-white scale-75 shadow-lg">
                                            <Check className="h-3 w-3" />
                                          </div>
                                        )}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                                <label className="block text-xs text-neutral-400 mt-2">
                                  Manual Hex
                                  <input
                                    className="mt-2 h-10 w-full rounded-xl bg-[#0a0a0a]/40 border border-white/5 px-3 text-sm text-white font-mono focus:ring-1 focus:ring-[#bc224d]/40 outline-none"
                                    placeholder="#bc224d"
                                    value={
                                      config?.Configuracoes?.embed || "#bc224d"
                                    }
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      const cleanHex = val.replace("#", "");
                                      const dec = parseInt(cleanHex, 16);

                                      // Em Configuracoes
                                      handleNestedChange("Configuracoes", "embed", val);
                                      handleNestedChange("Configuracoes", "cor", val);
                                      handleNestedChange("Configuracoes", "Cor", val);
                                      handleNestedChange("Configuracoes", "Embed", val);
                                      handleNestedChange("Configuracoes", "color", val);
                                      handleNestedChange("Configuracoes", "Color", val);
                                      handleNestedChange("Configuracoes", "hex", val);
                                      handleNestedChange("Configuracoes", "cor_hex", cleanHex);
                                      handleNestedChange("Configuracoes", "embed_hex", cleanHex);
                                      handleNestedChange("Configuracoes", "cor_embed", val);
                                      handleNestedChange("Configuracoes", "embed_color", val);
                                      
                                      if (!isNaN(dec)) {
                                          handleNestedChange("Configuracoes", "embed_int", dec);
                                          handleNestedChange("Configuracoes", "cor_int", dec);
                                          handleNestedChange("Configuracoes", "color_int", dec);
                                      }

                                      // Root level
                                      setConfig((prev: any) => ({
                                        ...prev,
                                        embed: val,
                                        cor: val,
                                        color: val,
                                        hex: val,
                                        cor_hex: cleanHex,
                                        embed_hex: cleanHex,
                                        Color: val,
                                        Embed: val,
                                        embed_int: isNaN(dec) ? undefined : dec,
                                        cor_int: isNaN(dec) ? undefined : dec,
                                        color_int: isNaN(dec) ? undefined : dec,
                                        cor_embed: val,
                                        embed_color: val
                                      }));
                                    }}
                                  />
                                </label>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            {/* Preview */}
                            <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 p-5 relative overflow-hidden group">
                              <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-2 text-[11px] text-discord-text-muted font-medium tracking-tight">
                                  <Sparkles className="w-3.5 h-3.5" />
                                  Preview
                                </div>
                                <span className="text-[10px] text-discord-text-muted font-medium">
                                  Como os usuários veem
                                </span>
                              </div>

                              <div className="mt-4 relative rounded-2xl border border-[#1e1f22] bg-discord-input overflow-hidden group/card shadow-2xl">
                                <div
                                  className="h-24 w-full relative transition-all duration-500 group-hover/card:scale-105"
                                  style={{
                                    backgroundImage: config?.Configuracoes
                                      ?.banner
                                      ? `url(${config.Configuracoes.banner})`
                                      : "linear-gradient(135deg, rgba(88, 101, 242, 0.35), rgba(235, 69, 158, 0.25), rgba(87, 242, 135, 0.2))",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                  }}
                                >
                                  <div className="absolute inset-0 bg-black/30"></div>
                                </div>
                                <div className="px-5 pb-5 relative h-full">
                                  <div className="-mt-8 flex items-end gap-3">
                                    <div className="w-16 h-16 rounded-2xl border-4 border-discord-input bg-discord-dark overflow-hidden shadow-2xl">
                                      <img
                                        src={
                                          config?.Configuracoes?.avatar ||
                                          serverStats?.bot?.avatar ||
                                          "https://i.imgur.com/rIDrnAG.png"
                                        }
                                        alt="avatar"
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0 pb-1">
                                      <p className="text-sm font-semibold text-discord-text-primary truncate">
                                        {config?.Configuracoes?.username || serverStats?.bot?.username || "Wyz"}
                                      </p>
                                      <p className="text-[11px] text-discord-text-muted truncate">
                                        Prefixo atual:{" "}
                                        <span className="text-discord-text-primary font-bold font-mono">
                                          {config?.Configuracoes?.prefix || ";"}
                                        </span>
                                      </p>
                                    </div>
                                  </div>
                                  <p className="mt-3 text-xs text-discord-text-muted leading-relaxed font-medium">
                                    {config?.Configuracoes?.sobre ||
                                      "Bot desenvolvido pela Wyz Bots ▷ Support: https://discord.gg/wyz"}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Preview da Embed */}
                            <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 p-5 relative overflow-hidden group">
                              <div className="flex items-center justify-between relative z-10">
                                <p className="text-[11px] text-discord-text-muted font-medium">
                                  Preview da embed
                                </p>
                                <span className="text-[10px] text-discord-text-muted font-medium">
                                  Cor aplicada
                                </span>
                              </div>
                              <div className="mt-4 rounded-xl border border-[#1e1f22] bg-discord-input p-4">
                                <div
                                  className="rounded-lg bg-discord-dark/50 p-4 border-l-4 shadow-xl"
                                  style={{
                                    borderLeftColor:
                                      config?.Configuracoes?.embed || 
                                      config?.Configuracoes?.cor || 
                                      config?.cor || 
                                      "#bc224d",
                                  }}
                                >
                                  <p className="text-xs text-discord-text-muted font-medium">
                                    {config?.Configuracoes?.username || serverStats?.bot?.username || "Wyz™"}
                                  </p>
                                  <p className="text-sm font-semibold text-discord-text-primary mt-1">
                                    Bem-vindo ao servidor!
                                  </p>
                                  <p className="text-xs text-discord-text-secondary mt-2 leading-relaxed">
                                    Use{" "}
                                    <span className="font-mono text-discord-text-primary">
                                      {config?.Configuracoes?.prefix || ";"}
                                      menu
                                    </span>{" "}
                                    para ver todos os comandos disponíveis.
                                  </p>
                                  <div className="mt-3 flex items-center gap-2 text-[11px] text-discord-text-muted">
                                    <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.03] px-2 py-0.5 border border-[#1e1f22]">
                                      {config?.Configuracoes?.username || serverStats?.bot?.username || "Wyz™"}
                                    </span>
                                    <span>Agora</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Tip Box */}
                            <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-[11px] text-neutral-500 flex items-center gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#bc224d] shadow-[0_0_10px_rgba(188,34,77,0.5)]"></div>
                              Dica: escolha uma cor de embed que combine com o
                              banner e mantenha o avatar sempre legível.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === "permissoes" ? (
                  <div className="rounded-2xl bg-discord-dark/80 border border-[#1e1f22] p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="space-y-5">
                      {/* Header */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-discord-text-muted">Controle de acesso</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-8 h-8 rounded-xl bg-discord-sidebar/60 border border-[#1e1f22]/80 flex items-center justify-center">
                              <KeyRound className="w-4 h-4 text-discord-text-secondary" />
                            </div>
                            <h2 className="text-lg font-semibold text-discord-text-primary">Permissoes</h2>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              const [configResponse, rolesResponse] = await Promise.all([
                                axios.get(`/api/guilds/${guildId}/config`, {
                                  withCredentials: true,
                                }),
                                axios
                                  .get(`/api/guilds/${guildId}/roles`, {
                                    withCredentials: true,
                                  })
                                  .catch(() => ({ data: [] })),
                              ]);
                              setConfig(configResponse.data);
                              setServerRoles(rolesResponse.data || []);
                            } catch (e) {
                              console.error(e);
                            }
                          }}
                          className="h-9 w-9 inline-flex items-center justify-center rounded-xl bg-discord-sidebar/60 border border-[#1e1f22]/80 text-discord-text-secondary hover:text-discord-text-primary hover:bg-discord-sidebar/80 disabled:opacity-60 disabled:cursor-not-allowed"
                          title="Atualizar"
                          aria-label="Atualizar"
                        >
                          <RefreshCcw className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
                        {/* Coluna Esquerda: Adicionar Acesso */}
                        <div className="rounded-2xl bg-discord-darker/70 border border-[#1e1f22]/80 p-5 shadow-discord-xl">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs text-discord-text-muted">Adicionar acesso</p>
                              <p className="text-sm font-semibold text-discord-text-primary">Passo a passo</p>
                            </div>
                            <span className="text-[10px] text-discord-text-muted">3 passos</span>
                          </div>

                          {/* Progress Indicators */}
                          <div className="mt-4 grid grid-cols-3 gap-2 text-[10px]">
                            <div
                              onClick={() => setPermAddStep(1)}
                              className={`rounded-xl border px-2 py-1.5 text-center font-semibold cursor-pointer transition-all ${
                                permAddStep >= 1
                                  ? "border-discord-blurple/40 bg-discord-blurple/10 text-discord-blurple"
                                  : "border-[#1e1f22]/80 bg-discord-sidebar/40 text-discord-text-muted"
                              }`}
                            >
                              1. Tipo
                            </div>
                            <div
                              onClick={() => permAddStep >= 2 && setPermAddStep(2)}
                              className={`rounded-xl border px-2 py-1.5 text-center font-semibold cursor-pointer transition-all ${
                                permAddStep >= 2
                                  ? "border-discord-blurple/40 bg-discord-blurple/10 text-discord-blurple"
                                  : "border-[#1e1f22]/80 bg-discord-sidebar/40 text-discord-text-muted"
                              }`}
                            >
                              2. ID
                            </div>
                            <div
                              onClick={() => permAddStep >= 3 && setPermAddStep(3)}
                              className={`rounded-xl border px-2 py-1.5 text-center font-semibold cursor-pointer transition-all ${
                                permAddStep >= 3
                                  ? "border-discord-blurple/40 bg-discord-blurple/10 text-discord-blurple"
                                  : "border-[#1e1f22]/80 bg-discord-sidebar/40 text-discord-text-muted"
                              }`}
                            >
                              3. Acesso
                            </div>
                          </div>

                          {/* Step 1: Tipo */}
                          <div className="mt-4">
                            <p className="text-xs text-discord-text-muted">1. Escolha o tipo</p>
                            <div className="mt-2 grid gap-2 sm:grid-cols-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setPermAddType("user");
                                  setPermAddStep(2);
                                }}
                                className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                                  permAddType === "user"
                                    ? "border-discord-blurple/40 bg-discord-blurple/10 text-discord-blurple"
                                    : "border-[#1e1f22]/80 bg-discord-sidebar/40 text-discord-text-muted hover:text-discord-text-secondary"
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <UserRound className="w-4 h-4" />
                                  <span className="text-xs font-semibold">Usuario</span>
                                </div>
                                <p className="text-[10px] mt-1 text-discord-text-muted">
                                  Dar acesso direto a uma pessoa.
                                </p>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setPermAddType("role");
                                  setPermAddStep(2);
                                }}
                                className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                                  permAddType === "role"
                                    ? "border-discord-blurple/40 bg-discord-blurple/10 text-discord-blurple"
                                    : "border-[#1e1f22]/80 bg-discord-sidebar/40 text-discord-text-muted hover:text-discord-text-secondary"
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <UsersRound className="w-4 h-4" />
                                  <span className="text-xs font-semibold">Cargo</span>
                                </div>
                                <p className="text-[10px] mt-1 text-discord-text-muted">
                                  Liberar para um grupo inteiro.
                                </p>
                              </button>
                            </div>
                          </div>

                          {/* Step 2: ID */}
                          <div className={`mt-4 ${permAddStep < 2 ? "opacity-40 pointer-events-none" : ""}`}>
                            <p className="text-xs text-discord-text-muted">2. Informe o alvo</p>
                            <div className="mt-2 grid gap-2">
                              {permAddType === "user" ? (
                                <div className="grid gap-2">
                                  <input
                                    placeholder="ID do usuario"
                                    className="h-11 px-3 rounded-xl bg-discord-input border border-[#1e1f22] text-sm text-discord-text-primary focus:outline-none transition-all"
                                    value={userInput}
                                    onChange={(e) => {
                                      setUserInput(e.target.value);
                                      if (e.target.value.length >= 17) setPermAddStep(3);
                                    }}
                                  />
                                  <div className="rounded-xl border border-[#1e1f22]/80 bg-discord-sidebar/50 px-3 py-2">
                                    <div className="flex items-center gap-3">
                                      <div className="w-9 h-9 rounded-xl bg-discord-sidebar/60 border border-[#1e1f22]/80 flex items-center justify-center text-xs font-semibold text-discord-text-primary overflow-hidden">
                                        {(() => {
                                          const user = siteUsers.find((u: any) => u.id === userInput.trim());
                                          if (user?.avatar) {
                                            return (
                                              <img
                                                src={user.avatar}
                                                alt={user.username}
                                                className="w-full h-full object-cover"
                                              />
                                            );
                                          }
                                          return "US";
                                        })()}
                                      </div>
                                      <div className="min-w-0">
                                        <p className="text-sm font-semibold text-discord-text-primary truncate">
                                          {(() => {
                                            const user = siteUsers.find((u: any) => u.id === userInput.trim());
                                            if (user?.error) return "ID Inválido / Não encontrado";
                                            if (user) return user.global_name || user.username;
                                            if (userInput.trim().length >= 17) return "Buscando usuário...";
                                            return "Usuario nao identificado";
                                          })()}
                                        </p>
                                        <p className="text-[10px] text-discord-text-muted truncate">
                                          {userInput ? `ID: ${userInput}` : "Cole o ID do usuario."}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                <Select
                                  value={selectedRole}
                                  onValueChange={(val) => {
                                    setSelectedRole(val);
                                    setPermAddStep(3);
                                  }}
                                >
                                  <SelectTrigger className="h-10 w-full inline-flex items-center justify-between gap-2 rounded-xl border border-[#2b2d31] bg-discord-sidebar/60 px-3 text-sm text-discord-text-primary transition-colors hover:bg-discord-sidebar/40 hover:border-[#2b2d31] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed shadow-discord">
                                    <SelectValue placeholder="Selecionar cargo" />
                                  </SelectTrigger>
                                  <SelectContent className="bg-discord-dark border-[#1e1f22] text-discord-text-primary rounded-xl">
                                    <ScrollArea className="h-[200px]">
                                      {serverRoles.length > 0 ? (
                                        serverRoles.map((role) => (
                                          <SelectItem
                                            key={role.id}
                                            value={role.id}
                                            className="focus:bg-[#bc224d]/10 focus:text-white"
                                          >
                                            <div className="flex items-center gap-2">
                                              <div
                                                className="w-2.5 h-2.5 rounded-full"
                                                style={{
                                                  backgroundColor: role.color
                                                    ? `#${role.color.toString(16).padStart(6, "0")}`
                                                    : "#99aab5",
                                                }}
                                              ></div>
                                              {role.name}
                                            </div>
                                          </SelectItem>
                                        ))
                                      ) : (
                                        <div className="px-3 py-4 text-center">
                                          <p className="text-xs text-discord-text-muted">Nenhum cargo encontrado.</p>
                                          <p className="text-[10px] text-discord-text-muted/60 mt-1">
                                            Verifique se o bot está no servidor.
                                          </p>
                                        </div>
                                      )}
                                    </ScrollArea>
                                  </SelectContent>
                                </Select>
                              )}
                            </div>
                          </div>

                          {/* Step 3: Acesso */}
                          <div className={`mt-4 ${permAddStep < 3 ? "opacity-40 pointer-events-none" : ""}`}>
                            <p className="text-xs text-discord-text-muted">3. Nivel de acesso</p>
                            <div className="mt-2 grid gap-2 sm:grid-cols-2">
                              <button
                                type="button"
                                onClick={() => setPermAddLevel("basic")}
                                className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                                  permAddLevel === "basic"
                                    ? "border-discord-green/40 bg-discord-green/10 text-discord-green"
                                    : "border-[#1e1f22]/80 bg-discord-sidebar/40 text-discord-text-muted hover:text-discord-text-secondary"
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <ShieldCheck className="w-4 h-4" />
                                  <span className="text-xs font-semibold">Basico</span>
                                </div>
                                <p className="text-[10px] mt-1 text-discord-text-muted">
                                  Acesso ao dashboard com modulos manuais.
                                </p>
                              </button>
                              <button
                                type="button"
                                onClick={() => setPermAddLevel("full")}
                                className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                                  permAddLevel === "full"
                                    ? "border-discord-blurple/40 bg-discord-blurple/10 text-discord-blurple"
                                    : "border-[#1e1f22]/80 bg-discord-sidebar/40 text-discord-text-muted hover:text-discord-text-secondary"
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <ShieldCheck className="w-4 h-4" />
                                  <span className="text-xs font-semibold">Completo</span>
                                </div>
                                <p className="text-[10px] mt-1 text-discord-text-muted">
                                  Libera todos os modulos direto.
                                </p>
                              </button>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            <p className="text-[11px] text-discord-text-muted">
                              O nome aparece automaticamente ao inserir o ID.
                            </p>
                            <button
                              type="button"
                              onClick={async () => {
                                if (permAddType === "user") {
                                  const perms =
                                    permAddLevel === "full" ? ["POSSE"] : [];
                                  await addSiteUser(perms);
                                } else {
                                  const currentCargos =
                                    config?.PermissoesCargo?.cargos || {};
                                  const newPerms =
                                    permAddLevel === "full"
                                      ? ["POSSE"]
                                      : ["VIEW_SETTINGS"];
                                  handleNestedChange("PermissoesCargo", "cargos", {
                                    ...currentCargos,
                                    [selectedRole]: newPerms,
                                  });
                                  if (!permCargoEnabled) {
                                    setPermCargoEnabled(true);
                                    handleNestedChange(
                                      "PermissoesCargo",
                                      "ativado",
                                      true,
                                    );
                                  }
                                }
                                setUserInput("");
                                setSelectedRole("");
                                setPermAddStep(1);
                              }}
                              disabled={
                                (permAddType === "user" && userInput.length < 17) ||
                                (permAddType === "role" && !selectedRole)
                              }
                              className="h-10 px-4 rounded-xl bg-discord-blurple/20 border border-discord-blurple/50 text-xs text-discord-blurple hover:text-white hover:bg-discord-blurple/70 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                              Adicionar acesso
                            </button>
                          </div>
                        </div>

                        <div className="rounded-2xl bg-discord-sidebar/60 border border-[#1e1f22]/80 p-4 shadow-discord">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs text-discord-text-muted">Acessos configurados</p>
                              <p className="text-sm font-semibold text-discord-text-primary">Usuarios e cargos</p>
                            </div>
                            <span className="text-[11px] text-discord-text-muted">
                              {(config?.PermissoesSite?.usuarios?.length || 0) +
                                Object.keys(config?.PermissoesCargo?.cargos || {}).length}
                            </span>
                          </div>

                          <div className="mt-3 grid gap-3">
                            <div className="space-y-4">
                                {/* Usuários */}
                                <div className="grid gap-2">
                                  <div className="flex items-center justify-between">
                                    <p className="text-[11px] text-discord-text-muted">
                                      Usuarios ({config?.PermissoesSite?.usuarios?.length || 0})
                                    </p>
                                  </div>
                                  <div className="grid gap-2">
                                    {(config?.PermissoesSite?.usuarios || []).map((userInConfig: any) => {
                                      const userMeta = siteUsers.find((u: any) => String(u.id) === String(userInConfig.id));
                                      return (
                                        <div
                                          key={userInConfig.id}
                                          className="rounded-2xl bg-discord-dark/70 border border-[#1e1f22]/80 p-3 shadow-discord"
                                        >
                                          <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-3 min-w-0">
                                              <div className="w-9 h-9 rounded-xl bg-discord-sidebar/70 border border-[#1e1f22]/80 overflow-hidden flex items-center justify-center text-xs font-semibold text-discord-text-primary">
                                                {userMeta?.avatar ? (
                                                  <img
                                                    src={userMeta.avatar}
                                                    alt={userMeta.username}
                                                    className="w-full h-full object-cover"
                                                  />
                                                ) : (
                                                  "US"
                                                )}
                                              </div>
                                              <div className="min-w-0">
                                                <p className="text-sm font-semibold text-discord-text-primary truncate">
                                                  {userMeta?.global_name || userMeta?.username || userInConfig.id}
                                                </p>
                                                <p className="text-[10px] text-discord-text-muted truncate">
                                                  {userInConfig.id} · Usuario
                                                </p>
                                              </div>
                                            </div>
                                            <button
                                              type="button"
                                              onClick={() => removeSiteUser(userInConfig.id)}
                                              className="px-2 py-1 rounded-lg text-[10px] text-discord-red border border-discord-red/30 bg-discord-red/10 hover:bg-discord-red/20 disabled:opacity-60 disabled:cursor-not-allowed"
                                            >
                                              Remover
                                            </button>
                                          </div>
                                          <div className="mt-3 flex flex-wrap gap-2">
                                            {[
                                              "Dashboard",
                                              "Auditoria",
                                              "Moderacao",
                                              "Protecao",
                                              "Servidor",
                                              "VIP",
                                              "Comunidade",
                                              "Aparencia",
                                              "Permissoes",
                                            ].map((tag, idx) => (
                                              <button
                                                key={tag}
                                                type="button"
                                                className={`px-2.5 py-1 rounded-full text-[10px] border transition-colors ${
                                                  idx === 0 || userInConfig.perms?.includes("POSSE")
                                                    ? "bg-discord-green/15 border-discord-green/40 text-discord-green"
                                                    : "bg-discord-sidebar/40 border-[#1e1f22]/80 text-discord-text-muted hover:text-discord-text-secondary"
                                                }`}
                                              >
                                                {tag}
                                              </button>
                                            ))}
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                  {(!config?.PermissoesSite?.usuarios ||
                                    config?.PermissoesSite?.usuarios.length === 0) && (
                                    <p className="text-xs text-discord-text-muted">
                                      Nenhum usuário com acesso configurado.
                                    </p>
                                  )}
                                </div>

                                <div className="border-t border-[#1e1f22]/80"></div>

                                {/* Cargos */}
                                <div className="grid gap-2">
                                  <div className="flex items-center justify-between">
                                    <p className="text-[11px] text-discord-text-muted">
                                      Cargos ({Object.keys(config?.PermissoesCargo?.cargos || {}).length})
                                    </p>
                                  </div>
                                  <div className="grid gap-2">
                                    {Object.keys(config?.PermissoesCargo?.cargos || {}).map((roleId) => {
                                      const role = serverRoles.find((r: any) => r.id === roleId);
                                      if (!role) return null;
                                      const perms = config.PermissoesCargo.cargos[roleId] || [];
                                      return (
                                        <div
                                          key={roleId}
                                          className="rounded-2xl bg-discord-dark/70 border border-[#1e1f22]/80 p-3 shadow-discord"
                                        >
                                          <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-3 min-w-0">
                                              <div
                                                className="w-9 h-9 rounded-xl border border-[#1e1f22]/80 flex items-center justify-center shrink-0"
                                                style={{
                                                  backgroundColor: role.color
                                                    ? `#${role.color.toString(16).padStart(6, "0")}15`
                                                    : "#ffffff05",
                                                }}
                                              >
                                                <UsersRound
                                                  className="w-5 h-5"
                                                  style={{
                                                    color: role.color
                                                      ? `#${role.color.toString(16).padStart(6, "0")}`
                                                      : "#99aab5",
                                                  }}
                                                />
                                              </div>
                                              <div className="min-w-0">
                                                <p className="text-sm font-semibold text-discord-text-primary truncate">
                                                  {role.name}
                                                </p>
                                                <p className="text-[10px] text-discord-text-muted truncate">
                                                  {roleId} · Cargo
                                                </p>
                                              </div>
                                            </div>
                                             <button
                                               type="button"
                                               onClick={() => {
                                                 handleNestedChange("PermissoesCargo", "cargos", (currentCargos: any) => {
                                                   const newCargos = { ...currentCargos };
                                                   delete newCargos[roleId];
                                                   return newCargos;
                                                 });
                                               }}
                                               className="px-2 py-1 rounded-lg text-[10px] text-discord-red border border-discord-red/30 bg-discord-red/10 hover:bg-discord-red/20 disabled:opacity-60 disabled:cursor-not-allowed"
                                             >
                                              Remover
                                            </button>
                                          </div>
                                          <div className="mt-3 flex flex-wrap gap-2">
                                            {[
                                              "Dashboard",
                                              "Auditoria",
                                              "Moderacao",
                                              "Protecao",
                                              "Servidor",
                                              "VIP",
                                              "Comunidade",
                                              "Aparencia",
                                              "Permissoes",
                                            ].map((tag, idx) => (
                                              <button
                                                key={tag}
                                                type="button"
                                                className={`px-2.5 py-1 rounded-full text-[10px] border transition-colors ${
                                                  idx === 0 || perms.includes("POSSE")
                                                    ? "bg-discord-green/15 border-discord-green/40 text-discord-green"
                                                    : "bg-discord-sidebar/40 border-[#1e1f22]/80 text-discord-text-muted hover:text-discord-text-secondary"
                                                }`}
                                              >
                                                {tag}
                                              </button>
                                            ))}
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                  {Object.keys(config?.PermissoesCargo?.cargos || {}).length === 0 && (
                                    <p className="text-xs text-discord-text-muted">
                                      Nenhum cargo com acesso configurado.
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : activeTab === "webhook" ? (
                  <div className="bg-[#0a0a0a] min-h-screen p-6 lg:p-10 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex flex-wrap items-start justify-between gap-6">
                      <div>
                        <p className="text-xs text-neutral-500 font-bold uppercase tracking-wider">
                          Webhook
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-[#bc224d]/10 border border-[#bc224d]/20 flex items-center justify-center">
                            <LinkIcon className="w-6 h-6 text-[#bc224d]" />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold text-white tracking-tight">
                              Gerenciador de Webhooks
                            </h2>
                            <p className="text-[13px] text-neutral-500 font-medium">
                              Monte um embed em formato webhook e envie no canal
                              do servidor.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setWebhookData({
                              channelId: "",
                              embed: {
                                title: "",
                                description: "",
                                color: "#747f8d",
                                author: { name: "", icon_url: "" },
                                footer: { text: "", icon_url: "" },
                                thumbnail: { url: "" },
                                image: { url: "" },
                                fields: [],
                              },
                              content: "",
                            })
                          }
                          className="h-11 px-6 rounded-xl border border-white/5 bg-white/[0.03] text-sm font-semibold text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-all"
                        >
                          Limpar
                        </button>
                        <button
                          type="button"
                          disabled={isSendingWebhook}
                          onClick={handleWebhookSend}
                          className="h-11 px-6 rounded-xl bg-[#bc224d] text-sm font-bold text-white hover:bg-[#d42b5a] shadow-lg shadow-[#bc224d]/20 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
                        >
                          {isSendingWebhook ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Send className="w-4 h-4" />
                          )}
                          <span>Enviar webhook</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-10">
                      {/* Coluna de Configuração */}
                      <div className="space-y-6">
                        {/* Destino */}
                        <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-base font-bold text-white">
                                Destino
                              </p>
                              <p className="text-xs text-neutral-500 font-medium">
                                Selecione o canal onde a mensagem deve aparecer.
                              </p>
                            </div>
                            <span className="text-[10px] text-[#bc224d] font-bold uppercase px-2.5 py-1 rounded-full bg-[#bc224d]/10">
                              Obrigatório
                            </span>
                          </div>
                          <div className="mt-5">
                            <Select
                              value={webhookData.channelId}
                              onValueChange={(val) =>
                                setWebhookData((prev: any) => ({
                                  ...prev,
                                  channelId: val,
                                }))
                              }
                            >
                              <SelectTrigger className="w-full h-12 px-4 rounded-xl bg-white/[0.03] border-white/5 text-white text-sm focus:ring-[#bc224d]/40 shadow-sm">
                                <SelectValue placeholder="Selecione um canal" />
                              </SelectTrigger>
                              <SelectContent className="bg-[#141414] border border-white/[0.06] text-white shadow-2xl rounded-xl">
                                <ScrollArea className="max-h-[300px] w-full pr-3">
                                  {guildChannels.map((ch) => (
                                    <SelectItem
                                      key={ch.id}
                                      value={ch.id}
                                      className="focus:bg-white/[0.06] rounded-lg cursor-pointer py-2.5"
                                    >
                                      <div className="flex items-center gap-3">
                                        <Hash className="w-4 h-4 text-neutral-500" />
                                        <span className="text-sm">
                                          {ch.name}
                                        </span>
                                      </div>
                                    </SelectItem>
                                  ))}
                                  {guildChannels.length === 0 && (
                                    <div className="py-4 text-center text-sm text-neutral-500">
                                      Nenhum canal de texto encontrado
                                    </div>
                                  )}
                                </ScrollArea>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        {/* Conteúdo Principal */}
                        <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-base font-bold text-white">
                                Conteúdo do Embed
                              </p>
                              <p className="text-xs text-neutral-500 font-medium">
                                Título, descrição e cor principal.
                              </p>
                            </div>
                          </div>
                          <div className="mt-5 grid gap-4">
                            <div className="flex items-center gap-3">
                              <input
                                placeholder="Título"
                                value={webhookData.embed.title}
                                onChange={(e) =>
                                  setWebhookData((prev: any) => ({
                                    ...prev,
                                    embed: {
                                      ...prev.embed,
                                      title: e.target.value,
                                    },
                                  }))
                                }
                                className="w-full h-12 rounded-xl bg-white/[0.03] border border-white/5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#bc224d]/40 transition-all"
                              />
                              <button className="h-12 w-12 shrink-0 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-neutral-500 hover:text-white transition-all shadow-sm">
                                <Smile className="w-5 h-5" />
                              </button>
                            </div>
                            <div className="flex items-start gap-3">
                              <textarea
                                placeholder="Descrição"
                                rows={6}
                                value={webhookData.embed.description}
                                onChange={(e) =>
                                  setWebhookData((prev: any) => ({
                                    ...prev,
                                    embed: {
                                      ...prev.embed,
                                      description: e.target.value,
                                    },
                                  }))
                                }
                                className="w-full rounded-xl bg-white/[0.03] border border-white/5 px-4 py-3.5 text-sm md:text-base text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#bc224d]/40 transition-all resize-none shadow-sm"
                              />
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="flex-1">
                                <input
                                  type="text"
                                  placeholder="#bc224d"
                                  value={webhookData.embed.color}
                                  onChange={(e) =>
                                    setWebhookData((prev: any) => ({
                                      ...prev,
                                      embed: {
                                        ...prev.embed,
                                        color: e.target.value,
                                      },
                                    }))
                                  }
                                  className="w-full h-12 rounded-xl bg-white/[0.03] border border-white/5 px-4 text-sm font-mono text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#bc224d]/40 transition-all"
                                />
                              </div>
                              <div
                                className="w-12 h-12 rounded-xl border border-white/10 shadow-xl"
                                style={{
                                  backgroundColor: webhookData.embed.color,
                                }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Autor e Rodapé */}
                        <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-base font-bold text-white">
                                Autor e Rodapé
                              </p>
                              <p className="text-xs text-neutral-500 font-medium">
                                Detalhes opcionais para enriquecer a mensagem.
                              </p>
                            </div>
                          </div>
                          <div className="mt-5 grid gap-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <input
                                placeholder="Nome do autor"
                                value={webhookData.embed.author.name}
                                onChange={(e) =>
                                  setWebhookData((prev: any) => ({
                                    ...prev,
                                    embed: {
                                      ...prev.embed,
                                      author: {
                                        ...prev.embed.author,
                                        name: e.target.value,
                                      },
                                    },
                                  }))
                                }
                                className="w-full h-12 rounded-xl bg-white/[0.03] border border-white/5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#bc224d]/40"
                              />
                              <input
                                placeholder="Ícone do autor (URL)"
                                value={webhookData.embed.author.icon_url}
                                onChange={(e) =>
                                  setWebhookData((prev: any) => ({
                                    ...prev,
                                    embed: {
                                      ...prev.embed,
                                      author: {
                                        ...prev.embed.author,
                                        icon_url: e.target.value,
                                      },
                                    },
                                  }))
                                }
                                className="w-full h-12 rounded-xl bg-white/[0.03] border border-white/5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#bc224d]/40"
                              />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <input
                                placeholder="Texto do rodapé"
                                value={webhookData.embed.footer.text}
                                onChange={(e) =>
                                  setWebhookData((prev: any) => ({
                                    ...prev,
                                    embed: {
                                      ...prev.embed,
                                      footer: {
                                        ...prev.embed.footer,
                                        text: e.target.value,
                                      },
                                    },
                                  }))
                                }
                                className="w-full h-12 rounded-xl bg-white/[0.03] border border-white/5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#bc224d]/40"
                              />
                              <input
                                placeholder="Ícone do rodapé (URL)"
                                value={webhookData.embed.footer.icon_url}
                                onChange={(e) =>
                                  setWebhookData((prev: any) => ({
                                    ...prev,
                                    embed: {
                                      ...prev.embed,
                                      footer: {
                                        ...prev.embed.footer,
                                        icon_url: e.target.value,
                                      },
                                    },
                                  }))
                                }
                                className="w-full h-12 rounded-xl bg-white/[0.03] border border-white/5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#bc224d]/40"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Mídia */}
                        <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-base font-bold text-white">
                                Mídia
                              </p>
                              <p className="text-xs text-neutral-500 font-medium">
                                Thumbnail e imagem principal.
                              </p>
                            </div>
                          </div>
                          <div className="mt-5 grid gap-4">
                            <input
                              placeholder="Thumbnail (URL)"
                              value={webhookData.embed.thumbnail.url}
                              onChange={(e) =>
                                setWebhookData((prev: any) => ({
                                  ...prev,
                                  embed: {
                                    ...prev.embed,
                                    thumbnail: { url: e.target.value },
                                  },
                                }))
                              }
                              className="w-full h-12 rounded-xl bg-white/[0.03] border border-white/5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#bc224d]/40"
                            />
                            <input
                              placeholder="Imagem principal (URL)"
                              value={webhookData.embed.image.url}
                              onChange={(e) =>
                                setWebhookData((prev: any) => ({
                                  ...prev,
                                  embed: {
                                    ...prev.embed,
                                    image: { url: e.target.value },
                                  },
                                }))
                              }
                              className="w-full h-12 rounded-xl bg-white/[0.03] border border-white/5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#bc224d]/40"
                            />
                          </div>
                        </div>

                        {/* Campos (NOVO) */}
                        <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-base font-bold text-white">
                                Campos Extras
                              </p>
                              <p className="text-xs text-neutral-500 font-medium">
                                Adicione informações em formato de grade.
                              </p>
                            </div>
                            <button
                              onClick={handleAddField}
                              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-[11px] font-bold text-white hover:bg-white/[0.06] transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              Novo campo
                            </button>
                          </div>
                          <div className="mt-5 space-y-4">
                            {webhookData.embed.fields.map(
                              (field: any, idx: number) => (
                                <div
                                  key={idx}
                                  className="p-4 rounded-xl border border-white/5 bg-white/[0.02] space-y-3 relative group"
                                >
                                  <button
                                    onClick={() => handleRemoveField(idx)}
                                    className="absolute top-4 right-4 text-neutral-600 hover:text-red-500 transition-colors"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                  <input
                                    placeholder="Nome do campo"
                                    value={field.name}
                                    onChange={(e) =>
                                      handleFieldChange(
                                        idx,
                                        "name",
                                        e.target.value,
                                      )
                                    }
                                    className="w-full h-10 bg-transparent border-b border-white/5 text-sm font-bold text-white focus:outline-none focus:border-[#bc224d]/40 transition-all placeholder:text-neutral-700"
                                  />
                                  <textarea
                                    placeholder="Conteúdo do campo"
                                    rows={2}
                                    value={field.value}
                                    onChange={(e) =>
                                      handleFieldChange(
                                        idx,
                                        "value",
                                        e.target.value,
                                      )
                                    }
                                    className="w-full bg-transparent text-sm text-neutral-400 focus:outline-none transition-all resize-none placeholder:text-neutral-700"
                                  />
                                </div>
                              ),
                            )}
                            {webhookData.embed.fields.length === 0 && (
                              <div className="py-6 text-center border border-dashed border-white/5 rounded-xl">
                                <p className="text-xs text-neutral-600 italic">
                                  Nenhum campo adicionado.
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Coluna de Preview e Templates */}
                      <div className="space-y-6">
                        {/* Preview */}
                        <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6 sticky top-24">
                          <div className="flex items-center justify-between mb-5">
                            <div>
                              <p className="text-base font-bold text-white">
                                Preview
                              </p>
                              <p className="text-xs text-neutral-500 font-medium">
                                Visualização aproximada do embed.
                              </p>
                            </div>
                            <Sparkles className="w-5 h-5 text-[#bc224d]" />
                          </div>
                          <div className="p-5 rounded-xl border border-white/10 bg-[#0e0e0e] shadow-2xl">
                            <div className="flex gap-4">
                              <div className="w-12 h-12 rounded-full bg-[#bc224d]/10 flex items-center justify-center shrink-0 border border-white/5">
                                <img
                                  src={
                                    serverStats?.bot?.avatar ||
                                    "https://i.imgur.com/rIDrnAG.png"
                                  }
                                  className="w-full h-full object-cover rounded-full"
                                  alt="bot"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-base font-bold text-white">
                                    {serverStats?.bot?.username || "Wyz"}
                                  </span>
                                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#5865f2]/20 text-[#5865f2] font-bold uppercase tracking-widest">
                                    Bot
                                  </span>
                                  <span className="text-xs text-neutral-600">
                                    Agora
                                  </span>
                                </div>

                                {/* Embed Visual */}
                                <div
                                  className="mt-3 rounded-lg bg-[#111] overflow-hidden border-l-[6px] shadow-2xl"
                                  style={{
                                    borderLeftColor: webhookData.embed.color,
                                  }}
                                >
                                  <div className="p-5">
                                    {webhookData.embed.author.name && (
                                      <div className="flex items-center gap-3 mb-3">
                                        {webhookData.embed.author.icon_url && (
                                          <img
                                            src={
                                              webhookData.embed.author.icon_url
                                            }
                                            className="w-7 h-7 rounded-full"
                                          />
                                        )}
                                        <span className="text-sm font-bold text-white">
                                          {webhookData.embed.author.name}
                                        </span>
                                      </div>
                                    )}
                                    {webhookData.embed.title && (
                                      <h4 className="text-base font-bold text-white mb-2 leading-relaxed">
                                        {webhookData.embed.title}
                                      </h4>
                                    )}
                                    {webhookData.embed.description && (
                                      <p className="text-sm md:text-[15px] text-neutral-300 leading-relaxed font-medium break-words whitespace-pre-wrap">
                                        {webhookData.embed.description}
                                      </p>
                                    )}
                                    {webhookData.embed.fields &&
                                      webhookData.embed.fields.length > 0 && (
                                        <div className="grid grid-cols-1 gap-4 mt-4">
                                          {webhookData.embed.fields.map(
                                            (field: any, idx: number) => (
                                              <div
                                                key={idx}
                                                className="bg-white/[0.02] p-3 rounded-lg border border-white/5"
                                              >
                                                <p className="text-sm font-bold text-white mb-1">
                                                  {field.name}
                                                </p>
                                                <p className="text-sm text-neutral-400 leading-normal">
                                                  {field.value}
                                                </p>
                                              </div>
                                            ),
                                          )}
                                        </div>
                                      )}
                                    {webhookData.embed.image.url && (
                                      <img
                                        src={webhookData.embed.image.url}
                                        className="mt-5 rounded-lg w-full max-h-[400px] object-cover shadow-xl"
                                      />
                                    )}
                                    {webhookData.embed.footer.text && (
                                      <div className="flex items-center gap-2.5 mt-5 pt-4 border-t border-white/5">
                                        {webhookData.embed.footer.icon_url && (
                                          <img
                                            src={
                                              webhookData.embed.footer.icon_url
                                            }
                                            className="w-6 h-6 rounded-full"
                                          />
                                        )}
                                        <span className="text-xs text-neutral-500 font-medium">
                                          {webhookData.embed.footer.text}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                                {!webhookData.embed.title &&
                                  !webhookData.embed.description && (
                                    <div className="mt-4 rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-8 text-sm text-neutral-500 text-center italic">
                                      Preencha o embed para ver a preview.
                                    </div>
                                  )}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Templates */}
                        <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6 space-y-5">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-base font-bold text-white">
                                Salvar e compartilhar
                              </p>
                              <p className="text-xs text-neutral-500 font-medium">
                                Crie um template local para reutilizar depois.
                              </p>
                            </div>
                            <Save className="w-5 h-5 text-neutral-600" />
                          </div>
                          <div className="flex flex-col gap-3">
                            <input
                              placeholder="Nome do template (ex: Aviso de regras)"
                              value={templateName}
                              onChange={(e) => setTemplateName(e.target.value)}
                              className="w-full h-12 bg-white/[0.03] border border-white/5 rounded-xl px-4 text-sm text-white focus:ring-[#bc224d]/40 transition-all shadow-sm"
                            />
                            <button
                              onClick={handleSaveTemplate}
                              className="h-12 w-full rounded-xl bg-[#bc224d] text-sm font-bold text-white hover:bg-[#d42b5a] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#bc224d]/10"
                            >
                              <ClipboardList className="w-4 h-4" />
                              Salvar template
                            </button>
                          </div>
                          <div className="p-4 bg-white/[0.02] rounded-xl border border-white/5 space-y-3">
                            <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-3">
                              Templates salvos
                            </p>
                            <ScrollArea className="h-[250px] w-full">
                              <div className="space-y-3 pr-3">
                                {webhookTemplates.map((t: any) => (
                                  <div
                                    key={t.id}
                                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/5 group transition-all hover:bg-white/[0.06] hover:border-white/10"
                                  >
                                    <div className="min-w-0 pr-4">
                                      <p className="text-sm font-bold text-white truncate">
                                        {t.name}
                                      </p>
                                      <p className="text-[11px] text-neutral-500 mt-0.5">
                                        Criado em{" "}
                                        {new Date(
                                          parseInt(t.id),
                                        ).toLocaleDateString()}
                                      </p>
                                    </div>
                                    <div className="flex gap-2">
                                      <button
                                        onClick={() => handleLoadTemplate(t)}
                                        className="h-8 px-4 rounded-lg bg-green-500/10 text-green-500 text-xs font-bold hover:bg-green-500/20 transition-all"
                                      >
                                        Carregar
                                      </button>
                                      <button
                                        onClick={() =>
                                          handleDeleteTemplate(t.id)
                                        }
                                        className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500/20 transition-all opacity-0 group-hover:opacity-100"
                                      >
                                        <X className="w-4 h-4" />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                                {webhookTemplates.length === 0 && (
                                  <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <ClipboardList className="w-8 h-8 text-neutral-700 mb-2" />
                                    <p className="text-xs text-neutral-600 italic">
                                      Nenhum webhook salvo ainda.
                                    </p>
                                  </div>
                                )}
                              </div>
                            </ScrollArea>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === "movchat" ? (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="rounded-2xl bg-discord-dark/80 border border-[#1e1f22] p-6">
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-xs text-discord-text-muted">
                              Modulo Comunidade
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                              <div className="w-9 h-9 rounded-xl bg-discord-sidebar/60 border border-[#1e1f22]/80 flex items-center justify-center">
                                <Users className="w-4 h-4 text-discord-text-secondary" />
                              </div>
                              <div>
                                <h2 className="text-lg font-semibold text-discord-text-primary">
                                  Mov Chat
                                </h2>
                                <p className="text-[11px] text-discord-text-muted">
                                  Configure as regras e canais do sistema.
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 px-4 py-3">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                              <div className="min-w-0">
                                <p className="text-[11px] text-discord-text-muted">
                                  Status do modulo
                                </p>
                                <p className="text-sm font-semibold text-discord-text-primary">
                                  Mov Chat
                                </p>
                                <p className="text-[11px] text-discord-text-muted">
                                  {config?.MovChat?.ativado
                                    ? "Modulo ativo e liberado para uso."
                                    : "Modulo desativado e oculto com blur."}
                                </p>
                              </div>
                              <div className="flex items-center gap-3">
                                <span
                                  className={`text-[11px] font-semibold ${config?.MovChat?.ativado ? "text-discord-green" : "text-discord-text-muted"}`}
                                >
                                  {config?.MovChat?.ativado
                                    ? "Ativo"
                                    : "Inativo"}
                                </span>
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={
                                    config?.MovChat?.ativado || false
                                  }
                                  onClick={() =>
                                    handleNestedChange(
                                      "MovChat",
                                      "ativado",
                                      !config?.MovChat?.ativado,
                                    )
                                  }
                                  className={`relative inline-flex h-7 w-12 items-center rounded-full border transition-colors ${config?.MovChat?.ativado ? "bg-discord-green/80 border-discord-green/60" : "bg-discord-dark/60 border-[#1e1f22]/80"}`}
                                >
                                  <span
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white/90 shadow transition-transform ${config?.MovChat?.ativado ? "translate-x-6" : "translate-x-1"}`}
                                  ></span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="relative">
                          {!config?.MovChat?.ativado && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl border border-[#1e1f22]/80 bg-discord-dark/70 text-xs text-discord-text-muted">
                              Ative o modulo para configurar.
                            </div>
                          )}
                          <div
                            className={`space-y-4 ${!config?.MovChat?.ativado ? "blur-sm pointer-events-none select-none" : ""}`}
                          >
                            <div className="space-y-4">
                              <div className="flex flex-wrap items-center justify-end gap-3">
                                <div className="flex items-center gap-1 rounded-full border border-[#1e1f22]/80 bg-discord-dark/70 p-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setMovChatSubTab("configuracao")
                                    }
                                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${movChatSubTab === "configuracao" ? "bg-discord-blurple/20 text-discord-blurple" : "text-discord-text-muted hover:text-discord-text-secondary"}`}
                                  >
                                    Configuracao
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setMovChatSubTab("ranking")}
                                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${movChatSubTab === "ranking" ? "bg-discord-green/20 text-discord-green" : "text-discord-text-muted hover:text-discord-text-secondary"}`}
                                  >
                                    Ranking
                                  </button>
                                </div>
                              </div>

                              {movChatSubTab === "configuracao" ? (
                                <>
                                  <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 p-5 space-y-4">
                                    <p className="text-[11px] text-discord-text-muted">
                                      Cargos autorizados a consultar o Mov Chat
                                      e ranking.
                                    </p>
                                    <div className="space-y-2">
                                      <p className="text-[11px] text-discord-text-muted">
                                        Cargos autorizados
                                      </p>
                                      <div className="flex flex-wrap gap-2">
                                        {(
                                          config?.MovChat?.cargosRepositorio ??
                                          []
                                        ).length > 0 ? (
                                          config.MovChat.cargosRepositorio.map(
                                            (roleId: string) => {
                                              const role = serverRoles.find(
                                                (r) => r.id === roleId,
                                              );
                                              return (
                                                <button
                                                  key={roleId}
                                                  type="button"
                                                  onClick={() => {
                                                    const current =
                                                      config?.MovChat
                                                        ?.cargosRepositorio ||
                                                      [];
                                                    handleNestedChange(
                                                      "MovChat",
                                                      "cargosRepositorio",
                                                      current.filter(
                                                        (id: string) =>
                                                          id !== roleId,
                                                      ),
                                                    );
                                                  }}
                                                  className="inline-flex items-center gap-2 rounded-xl border border-[#1e1f22]/80 bg-discord-sidebar/60 px-3 py-1.5 text-[11px] text-discord-text-secondary hover:text-discord-text-primary transition-colors"
                                                >
                                                  @
                                                  {role?.name ||
                                                    "Cargo excluído"}
                                                  <span className="text-discord-text-muted">
                                                    ×
                                                  </span>
                                                </button>
                                              );
                                            },
                                          )
                                        ) : (
                                          <span className="text-[11px] text-discord-text-muted">
                                            Nenhum selecionado.
                                          </span>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <div className="relative w-64">
                                          <Select
                                            value={selectedMovChatRole}
                                            onValueChange={
                                              setSelectedMovChatRole
                                            }
                                            disabled={!config?.MovChat?.ativado}
                                          >
                                            <SelectTrigger className="h-10 w-full inline-flex items-center justify-between gap-2 rounded-xl border border-[#1e1f22]/80 bg-discord-input px-3 text-sm text-discord-text-primary transition-colors hover:bg-discord-sidebar/40 hover:border-[#2b2d31] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed">
                                              <SelectValue placeholder="Selecionar" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-[#141414] border border-white/[0.06] text-white shadow-2xl rounded-xl max-h-[300px]">
                                              <ScrollArea className="w-full pr-3 max-h-[250px]">
                                                {serverRoles
                                                  .filter(
                                                    (role) =>
                                                      !(
                                                        config?.MovChat
                                                          ?.cargosRepositorio ||
                                                        []
                                                      ).includes(role.id),
                                                  )
                                                  .map((role) => (
                                                    <SelectItem
                                                      key={role.id}
                                                      value={role.id}
                                                      className="focus:bg-white/[0.06] rounded-lg cursor-pointer"
                                                    >
                                                      <div className="flex items-center gap-2">
                                                        <div
                                                          className="w-3 h-3 rounded-full shrink-0"
                                                          style={{
                                                            backgroundColor:
                                                              role.color
                                                                ? `#${role.color.toString(16).padStart(6, "0")}`
                                                                : "#99aab5",
                                                          }}
                                                        />
                                                        <span className="truncate max-w-[150px]">
                                                          {role.name}
                                                        </span>
                                                      </div>
                                                    </SelectItem>
                                                  ))}
                                              </ScrollArea>
                                            </SelectContent>
                                          </Select>
                                        </div>
                                        <button
                                          type="button"
                                          disabled={
                                            !config?.MovChat?.ativado ||
                                            !selectedMovChatRole
                                          }
                                          onClick={() => {
                                            if (!selectedMovChatRole) return;
                                            const current =
                                              config?.MovChat
                                                ?.cargosRepositorio ?? [];
                                            handleNestedChange(
                                              "MovChat",
                                              "cargosRepositorio",
                                              [...current, selectedMovChatRole],
                                            );
                                            setSelectedMovChatRole("");
                                          }}
                                          className="h-10 px-3 rounded-xl bg-discord-sidebar/60 border border-[#1e1f22] text-xs text-discord-text-secondary hover:text-discord-text-primary hover:bg-discord-sidebar/80 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                          Adicionar
                                        </button>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 p-5 space-y-4">
                                    <p className="text-[11px] text-discord-text-muted">
                                      So mensagens nesses canais entram no
                                      contador.
                                    </p>
                                    <div className="space-y-2">
                                      <p className="text-[11px] text-discord-text-muted">
                                        Canais monitorados
                                      </p>
                                      <div className="flex flex-wrap gap-2">
                                        {(
                                          config?.MovChat?.canaisMonitorados ??
                                          []
                                        ).length > 0 ? (
                                          config.MovChat.canaisMonitorados.map(
                                            (channelId: string) => {
                                              const channel =
                                                guildChannels.find(
                                                  (c) => c.id === channelId,
                                                );
                                              return (
                                                <button
                                                  key={channelId}
                                                  type="button"
                                                  onClick={() => {
                                                    const current =
                                                      config?.MovChat
                                                        ?.canaisMonitorados ||
                                                      [];
                                                    handleNestedChange(
                                                      "MovChat",
                                                      "canaisMonitorados",
                                                      current.filter(
                                                        (id: string) =>
                                                          id !== channelId,
                                                      ),
                                                    );
                                                  }}
                                                  className="inline-flex items-center gap-2 rounded-xl border border-[#1e1f22]/80 bg-discord-sidebar/60 px-3 py-1.5 text-[11px] text-discord-text-secondary hover:text-discord-text-primary transition-colors"
                                                >
                                                  <Hash className="w-3 h-3 text-discord-text-muted" />
                                                  {channel?.name ||
                                                    "Canal excluído"}
                                                  <span className="text-discord-text-muted">
                                                    ×
                                                  </span>
                                                </button>
                                              );
                                            },
                                          )
                                        ) : (
                                          <span className="text-[11px] text-discord-text-muted">
                                            Nenhum selecionado.
                                          </span>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <div className="relative w-64">
                                          <Select
                                            value={selectedMovChatChannel}
                                            onValueChange={
                                              setSelectedMovChatChannel
                                            }
                                            disabled={!config?.MovChat?.ativado}
                                          >
                                            <SelectTrigger className="h-10 w-full inline-flex items-center justify-between gap-2 rounded-xl border border-[#1e1f22]/80 bg-discord-input px-3 text-sm text-discord-text-primary transition-colors hover:bg-discord-sidebar/40 hover:border-[#2b2d31] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed">
                                              <SelectValue placeholder="Selecionar canal" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-[#141414] border border-white/[0.06] text-white shadow-2xl rounded-xl">
                                              <ScrollArea className="max-h-[300px] w-full pr-3">
                                                {guildChannels
                                                  .filter(
                                                    (ch) =>
                                                      !(
                                                        config?.MovChat
                                                          ?.canaisMonitorados ||
                                                        []
                                                      ).includes(ch.id),
                                                  )
                                                  .map((ch) => (
                                                    <SelectItem
                                                      key={ch.id}
                                                      value={ch.id}
                                                      className="focus:bg-white/[0.06] rounded-lg cursor-pointer py-2.5"
                                                    >
                                                      <div className="flex items-center gap-3">
                                                        <Hash className="w-4 h-4 text-neutral-500" />
                                                        <span className="text-sm">
                                                          {ch.name}
                                                        </span>
                                                      </div>
                                                    </SelectItem>
                                                  ))}
                                              </ScrollArea>
                                            </SelectContent>
                                          </Select>
                                        </div>
                                        <button
                                          type="button"
                                          disabled={
                                            !config?.MovChat?.ativado ||
                                            !selectedMovChatChannel
                                          }
                                          onClick={() => {
                                            if (!selectedMovChatChannel) return;
                                            const current =
                                              config?.MovChat
                                                ?.canaisMonitorados ?? [];
                                            handleNestedChange(
                                              "MovChat",
                                              "canaisMonitorados",
                                              [
                                                ...current,
                                                selectedMovChatChannel,
                                              ],
                                            );
                                            setSelectedMovChatChannel("");
                                          }}
                                          className="h-10 px-3 rounded-xl bg-discord-sidebar/60 border border-[#1e1f22] text-xs text-discord-text-secondary hover:text-discord-text-primary hover:bg-discord-sidebar/80 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                          Adicionar
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </>
                              ) : (
                                <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 p-5 space-y-3">
                                  <div className="flex items-center justify-between">
                                    <h4 className="text-sm font-semibold text-discord-text-primary">
                                      Ranking MovChat
                                    </h4>
                                    <div className="flex items-center gap-2">
                                      <p className="text-[11px] text-discord-text-muted">
                                        Top 0
                                      </p>
                                      <button
                                        type="button"
                                        className="inline-flex items-center gap-1 rounded-full border border-[#1e1f22]/70 px-2 py-1 text-[10px] text-discord-red hover:bg-discord-red/10 transition-colors disabled:opacity-60"
                                      >
                                        <Trash2 className="h-3 w-3" />
                                        Resetar
                                      </button>
                                      <button
                                        type="button"
                                        className="inline-flex items-center gap-1 rounded-full border border-[#1e1f22]/70 px-2 py-1 text-[10px] text-discord-text-secondary hover:text-discord-text-primary transition-colors disabled:opacity-60"
                                      >
                                        <Link2 className="h-3 w-3" />
                                        Link 1h
                                      </button>
                                    </div>
                                  </div>
                                  <p className="text-[11px] text-discord-text-muted">
                                    Ranking baseado no total de mensagens
                                    salvas.
                                  </p>
                                  <p className="text-[11px] text-discord-text-muted">
                                    Sem dados de ranking no momento.
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === "twitter" ? (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="rounded-2xl bg-discord-dark/80 border border-[#1e1f22] p-6">
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-xs text-discord-text-muted">
                              Modulo Comunidade
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                              <div className="w-9 h-9 rounded-xl bg-discord-sidebar/60 border border-[#1e1f22]/80 flex items-center justify-center">
                                <Twitter className="w-4 h-4 text-discord-text-secondary" />
                              </div>
                              <div>
                                <h2 className="text-lg font-semibold text-discord-text-primary">
                                  Twitter
                                </h2>
                                <p className="text-[11px] text-discord-text-muted">
                                  Configure as regras e canais do sistema.
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 px-4 py-3">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                              <div className="min-w-0">
                                <p className="text-[11px] text-discord-text-muted">
                                  Status do modulo
                                </p>
                                <p className="text-sm font-semibold text-discord-text-primary">
                                  Twitter
                                </p>
                                <p className="text-[11px] text-discord-text-muted">
                                  {config?.Twitter?.ativado
                                    ? "Modulo ativo e liberado para uso."
                                    : "Modulo desativado e oculto com blur."}
                                </p>
                              </div>
                              <div className="flex items-center gap-3">
                                <span
                                  className={`text-[11px] font-semibold ${config?.Twitter?.ativado ? "text-discord-green" : "text-discord-text-muted"}`}
                                >
                                  {config?.Twitter?.ativado
                                    ? "Ativo"
                                    : "Inativo"}
                                </span>
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={
                                    config?.Twitter?.ativado || false
                                  }
                                  onClick={() =>
                                    handleNestedChange(
                                      "Twitter",
                                      "ativado",
                                      !config?.Twitter?.ativado,
                                    )
                                  }
                                  className={`relative inline-flex h-7 w-12 items-center rounded-full border transition-colors ${config?.Twitter?.ativado ? "bg-discord-green/80 border-discord-green/60" : "bg-discord-dark/60 border-[#1e1f22]/80"}`}
                                >
                                  <span
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white/90 shadow transition-transform ${config?.Twitter?.ativado ? "translate-x-6" : "translate-x-1"}`}
                                  ></span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="relative">
                          {!config?.Twitter?.ativado && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl border border-[#1e1f22]/80 bg-discord-dark/70 text-xs text-discord-text-muted">
                              Ative o modulo para configurar.
                            </div>
                          )}
                          <div
                            className={`space-y-4 ${!config?.Twitter?.ativado ? "blur-sm pointer-events-none select-none" : ""}`}
                          >
                            <div className="space-y-4">
                              <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 p-5 space-y-3">
                                <p className="text-[11px] text-discord-text-muted">
                                  Define o canal principal do post estilo
                                  Twitter/X.
                                </p>
                                <div className="space-y-2">
                                  <div className="flex flex-wrap gap-2">
                                    {config?.Twitter?.canalPrincipal ? (
                                      (() => {
                                        const channel = guildChannels.find(
                                          (c) =>
                                            c.id ===
                                            config.Twitter.canalPrincipal,
                                        );
                                        return (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              handleNestedChange(
                                                "Twitter",
                                                "canalPrincipal",
                                                "",
                                              )
                                            }
                                            className="inline-flex items-center gap-2 rounded-xl border border-[#1e1f22]/80 bg-discord-sidebar/60 px-3 py-1.5 text-[11px] text-discord-text-secondary hover:text-discord-text-primary transition-colors"
                                          >
                                            <Hash className="w-3 h-3 text-discord-text-muted" />
                                            {channel?.name || "Canal excluído"}
                                            <span className="text-discord-text-muted">
                                              ×
                                            </span>
                                          </button>
                                        );
                                      })()
                                    ) : (
                                      <span className="text-[11px] text-discord-text-muted">
                                        Nenhum selecionado.
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="relative w-64">
                                      <Select
                                        value={selectedTwitterChannel}
                                        onValueChange={
                                          setSelectedTwitterChannel
                                        }
                                        disabled={!config?.Twitter?.ativado}
                                      >
                                        <SelectTrigger className="h-10 w-full inline-flex items-center justify-between gap-2 rounded-xl border border-[#1e1f22]/80 bg-discord-input px-3 text-sm text-discord-text-primary transition-colors hover:bg-discord-sidebar/40 hover:border-[#2b2d31] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed">
                                          <SelectValue placeholder="Canal do Twitter" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-[#141414] border border-white/[0.06] text-white shadow-2xl rounded-xl">
                                          <ScrollArea className="max-h-[300px] w-full pr-3">
                                            {guildChannels
                                              .filter(
                                                (ch) =>
                                                  config?.Twitter
                                                    ?.canalPrincipal !== ch.id,
                                              )
                                              .map((ch) => (
                                                <SelectItem
                                                  key={ch.id}
                                                  value={ch.id}
                                                  className="focus:bg-white/[0.06] rounded-lg cursor-pointer py-2.5"
                                                >
                                                  <div className="flex items-center gap-3">
                                                    <Hash className="w-4 h-4 text-neutral-500" />
                                                    <span className="text-sm">
                                                      {ch.name}
                                                    </span>
                                                  </div>
                                                </SelectItem>
                                              ))}
                                          </ScrollArea>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <button
                                      type="button"
                                      disabled={
                                        !config?.Twitter?.ativado ||
                                        !selectedTwitterChannel
                                      }
                                      onClick={() => {
                                        if (!selectedTwitterChannel) return;
                                        handleNestedChange(
                                          "Twitter",
                                          "canalPrincipal",
                                          selectedTwitterChannel,
                                        );
                                        setSelectedTwitterChannel("");
                                      }}
                                      className="h-10 px-3 rounded-xl bg-discord-sidebar/60 border border-[#1e1f22] text-xs text-discord-text-secondary hover:text-discord-text-primary hover:bg-discord-sidebar/80 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                      Adicionar
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === "contadorcall" ? (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-center">
                            <Headphones className="w-4 h-4 text-[#bc224d]" />
                          </div>
                          <h2 className="text-xl font-bold text-white tracking-tight">
                            Contador de Call
                          </h2>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1 font-medium">
                          Selecione um canal de voz para exibir a quantidade de
                          usuários presentes.
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_350px]">
                      <div className="space-y-6">
                        <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6 shadow-sm">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2 mb-1 text-sm font-bold text-white">
                                <Settings className="w-4 h-4 text-emerald-400" />{" "}
                                Configurações Gerais
                              </div>
                              <p className="text-xs text-neutral-500 font-medium leading-relaxed max-w-xl">
                                Ative o módulo e configure como o canal deve ser
                                nomeado.
                              </p>
                            </div>
                            <Switch
                              className="data-[state=checked]:bg-[#bc224d] data-[state=unchecked]:bg-white/[0.12] scale-90 sm:scale-100"
                              checked={config?.ContadorCall?.ativado || false}
                              onCheckedChange={(checked) =>
                                handleNestedChange(
                                  "ContadorCall",
                                  "ativado",
                                  checked,
                                )
                              }
                            />
                          </div>

                          <div
                            className={`mt-6 pt-6 border-t border-white/5 grid gap-5 transition-all duration-300 ${!config?.ContadorCall?.ativado ? "opacity-40 blur-[2px] pointer-events-none" : ""}`}
                          >
                            <div className="grid sm:grid-cols-2 gap-5">
                              <div className="space-y-2">
                                <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wide flex items-center gap-1.5">
                                  <Hash className="w-3.5 h-3.5" /> Canal Alvo
                                </label>
                                <Select
                                  value={config?.ContadorCall?.canal || ""}
                                  onValueChange={(val) =>
                                    handleNestedChange(
                                      "ContadorCall",
                                      "canal",
                                      val,
                                    )
                                  }
                                >
                                  <SelectTrigger className="w-full h-11 bg-white/[0.03] border border-white/5 rounded-xl px-4 text-sm text-white focus:ring-1 focus:ring-[#bc224d]/40 shadow-sm transition-all hover:bg-white/[0.05]">
                                    <SelectValue placeholder="Selecione um canal..." />
                                  </SelectTrigger>
                                  <SelectContent className="bg-[#141414] border border-white/[0.06] shadow-2xl rounded-xl">
                                    {guildChannels.map((ch) => (
                                      <SelectItem
                                        key={ch.id}
                                        value={ch.id}
                                        className="text-white hover:bg-white/5 focus:bg-white/5 rounded-lg"
                                      >
                                        {ch.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <p className="text-[10px] text-neutral-500 px-1">
                                  Onde o nome será alterado.
                                </p>
                              </div>

                              <div className="space-y-2">
                                <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wide flex items-center gap-1.5">
                                  <Type className="w-3.5 h-3.5" /> Formato do
                                  Título
                                </label>
                                <input
                                  type="text"
                                  className="w-full h-11 bg-white/[0.03] border border-white/5 rounded-xl px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#bc224d]/40 placeholder:text-neutral-600 shadow-sm transition-all hover:bg-white/[0.05] font-mono"
                                  disabled={!config?.ContadorCall?.ativado}
                                  placeholder="@count em call"
                                  value={
                                    config?.ContadorCall?.mensagem === undefined
                                      ? "@count em call"
                                      : config.ContadorCall.mensagem
                                  }
                                  onChange={(e) =>
                                    handleNestedChange(
                                      "ContadorCall",
                                      "mensagem",
                                      e.target.value,
                                    )
                                  }
                                />
                                <p className="text-[10px] text-neutral-500 px-1">
                                  Use{" "}
                                  <span className="bg-white/10 px-1 rounded font-mono text-neutral-300">
                                    @count
                                  </span>{" "}
                                  para a quantidade.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* PREVIEW COLUNA DIREITA */}
                      <div className="space-y-6">
                        <div className="rounded-2xl bg-discord-dark/80 border border-[#1e1f22] p-6 shadow-xl sticky top-24">
                          <div className="space-y-6">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <p className="text-xs text-discord-text-muted">
                                  Módulo Servidor
                                </p>
                                <div className="mt-2 flex items-center gap-2">
                                  <div className="w-9 h-9 rounded-xl bg-discord-sidebar/60 border border-[#1e1f22]/80 flex items-center justify-center">
                                    <ClipboardList className="w-4 h-4 text-discord-text-secondary" />
                                  </div>
                                  <div>
                                    <h2 className="text-lg font-semibold text-discord-text-primary tracking-tight">
                                      Contador de Call
                                    </h2>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                      <span
                                        className={`flex h-2 w-2 rounded-full ${config?.ContadorCall?.ativado ? "bg-discord-green shadow-[0_0_8px_rgba(35,165,89,0.5)]" : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"}`}
                                      ></span>
                                      <span className="text-[11px] font-medium text-discord-text-muted uppercase tracking-wide">
                                        {config?.ContadorCall?.ativado
                                          ? "Online & Operante"
                                          : "Módulo Inativo"}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="px-3 py-1.5 rounded-lg bg-discord-blurple/10 border border-discord-blurple/20 text-discord-blurple text-[11px] font-bold uppercase tracking-wider">
                                Preview
                              </div>
                            </div>

                            {/* PREVIEW EMULAR DISCORD CANAL */}
                            <div
                              className={`rounded-xl bg-discord-darker p-4 border border-white/5 shadow-inner transition-all duration-300 ${!config?.ContadorCall?.ativado ? "opacity-40 grayscale blur-[1px]" : ""}`}
                            >
                              <p className="text-xs font-bold text-discord-text-muted uppercase tracking-wider mb-3 px-1">
                                Canais de Voz
                              </p>

                              {/* Item de Canal Simulação */}
                              <div className="group flex items-center justify-between px-2 py-2 rounded bg-discord-hover/50 border border-transparent hover:border-discord-hover transition-colors cursor-pointer">
                                <div className="flex items-center gap-2 min-w-0">
                                  <Hash className="w-5 h-5 text-discord-text-muted shrink-0" />
                                  <span className="text-discord-text-primary text-[15px] font-medium truncate">
                                    {(() => {
                                      const msg =
                                        config?.ContadorCall?.mensagem ||
                                        "@count em call";
                                      return msg.replace("@count", "0");
                                    })()}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0 ml-3">
                                  <span className="text-xs font-medium text-discord-text-muted group-hover:text-discord-text-primary transition-colors">
                                    0
                                  </span>
                                  <div className="flex -space-x-1.5 opacity-50 overflow-hidden">
                                    <div className="w-4 h-4 rounded-full bg-discord-sidebar border border-discord-darker"></div>
                                    <div className="w-4 h-4 rounded-full bg-discord-sidebar border border-discord-darker"></div>
                                  </div>
                                </div>
                              </div>

                              <div className="mt-3 text-[10px] text-discord-text-muted text-center italic">
                                Neste momento há 0 usuários conectados.
                              </div>
                            </div>

                            {config?.ContadorCall?.ativado && (
                              <div className="rounded-lg bg-discord-blurple/10 border border-discord-blurple/20 p-3 flex items-start gap-3">
                                <Sparkles className="w-4 h-4 text-discord-blurple shrink-0 mt-0.5" />
                                <p className="text-[11px] text-discord-text-secondary leading-relaxed font-medium">
                                  Toda vez que alguém{" "}
                                  <strong className="text-discord-text-primary">
                                    entrar ou sair
                                  </strong>{" "}
                                  de uma call, o nome do canal será{" "}
                                  <strong className="text-discord-text-primary">
                                    atualizado automaticamente
                                  </strong>{" "}
                                  para refletir o total de pessoas em voz no
                                  servidor.
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === "logs" ? (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="rounded-2xl bg-discord-dark/80 border border-[#1e1f22] p-6">
                      <div className="space-y-6">
                        <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-dark/70 p-6 shadow-discord">
                          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 text-discord-text-primary">
                                <ScrollText className="h-4 w-4 text-discord-blurple" />
                                <h3 className="text-base font-semibold">
                                  Central de Logs
                                </h3>
                              </div>
                              <p className="text-[11px] text-discord-text-muted">
                                Configure onde cada sistema envia seus
                                registros. Apenas sistemas habilitados aparecem
                                na lista.
                              </p>
                            </div>
                            <div className="lg:min-w-[260px]">
                              <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 px-4 py-3">
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                  <div className="min-w-0">
                                    <p className="text-[11px] text-discord-text-muted">
                                      Status do modulo
                                    </p>
                                    <p className="text-sm font-semibold text-discord-text-primary">
                                      Logs do servidor
                                    </p>
                                    <p className="text-[11px] text-discord-text-muted">
                                      {config?.Logs?.ativado
                                        ? "Modulo ativo e liberado para uso."
                                        : "Modulo desativado e oculto com blur."}
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <span
                                      className={`text-[11px] font-semibold ${config?.Logs?.ativado ? "text-discord-green" : "text-discord-text-muted"}`}
                                    >
                                      {config?.Logs?.ativado
                                        ? "Ativo"
                                        : "Inativo"}
                                    </span>
                                    <button
                                      type="button"
                                      role="switch"
                                      aria-checked={
                                        config?.Logs?.ativado || false
                                      }
                                      onClick={() =>
                                        handleNestedChange(
                                          "Logs",
                                          "ativado",
                                          !config?.Logs?.ativado,
                                        )
                                      }
                                      className={`relative inline-flex h-7 w-12 items-center rounded-full border transition-colors ${config?.Logs?.ativado ? "bg-discord-green/80 border-discord-green/60" : "bg-discord-dark/60 border-[#1e1f22]/80"}`}
                                    >
                                      <span
                                        className={`inline-block h-5 w-5 transform rounded-full bg-white/90 shadow transition-transform ${config?.Logs?.ativado ? "translate-x-6" : "translate-x-1"}`}
                                      ></span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mt-5 grid gap-3 sm:grid-cols-3">
                            <div className="rounded-xl border border-[#1e1f22]/70 bg-discord-sidebar/50 p-3">
                              <p className="text-[10px] uppercase tracking-[0.2em] text-discord-text-muted">
                                Sistemas ativos
                              </p>
                              <p className="mt-2 text-lg font-semibold text-discord-text-primary">
                                {
                                  Object.values(
                                    config?.Logs?.canais || {},
                                  ).filter((v) => !!v).length
                                }
                              </p>
                            </div>
                            <div className="rounded-xl border border-[#1e1f22]/70 bg-discord-sidebar/50 p-3">
                              <p className="text-[10px] uppercase tracking-[0.2em] text-discord-text-muted">
                                Logs configurados
                              </p>
                              <p className="mt-2 text-lg font-semibold text-discord-text-primary">
                                {Object.keys(config?.Logs?.canais || {}).length}
                              </p>
                            </div>
                            <div className="rounded-xl border border-[#1e1f22]/70 bg-discord-sidebar/50 p-3">
                              <p className="text-[10px] uppercase tracking-[0.2em] text-discord-text-muted">
                                Total exibido
                              </p>
                              <p className="mt-2 text-lg font-semibold text-discord-text-primary">
                                {LOG_CATEGORIES.find(
                                  (c) => c.id === logsCategoryTab,
                                )?.items.length || 0}
                              </p>
                            </div>
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {Object.values(config?.Logs?.canais || {}).filter(
                              (v) => !!v,
                            ).length === 0 && (
                              <span className="text-[11px] text-discord-text-muted">
                                Nenhum sistema habilitado ainda.
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="relative">
                          {!config?.Logs?.ativado && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl border border-[#1e1f22]/80 bg-discord-dark/70 text-xs text-discord-text-muted">
                              Ative os logs para configurar.
                            </div>
                          )}
                          <div
                            className={`${!config?.Logs?.ativado ? "blur-sm pointer-events-none select-none" : ""}`}
                          >
                            <div className="rounded-2xl border border-[#1e1f22]/70 bg-discord-sidebar/40 p-4">
                              <p className="text-[11px] uppercase tracking-[0.2em] text-discord-text-muted">
                                Categorias de logs
                              </p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {LOG_CATEGORIES.map((category) => (
                                  <button
                                    key={category.id}
                                    type="button"
                                    onClick={() =>
                                      setLogsCategoryTab(category.id)
                                    }
                                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${logsCategoryTab === category.id ? "border-discord-blurple/60 bg-discord-blurple/20 text-discord-blurple" : "border-[#1e1f22]/70 bg-discord-dark/60 text-discord-text-muted hover:text-discord-text-primary"}`}
                                  >
                                    {category.label} ({category.items.length})
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-3 mt-4">
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-semibold text-discord-text-primary">
                                  {
                                    LOG_CATEGORIES.find(
                                      (c) => c.id === logsCategoryTab,
                                    )?.label
                                  }
                                </h4>
                                <span className="text-[10px] text-discord-text-muted">
                                  {
                                    LOG_CATEGORIES.find(
                                      (c) => c.id === logsCategoryTab,
                                    )?.items.length
                                  }{" "}
                                  itens
                                </span>
                              </div>
                              <div className="grid gap-3 md:grid-cols-2">
                                {LOG_CATEGORIES.find(
                                  (c) => c.id === logsCategoryTab,
                                )?.items.map((item) => {
                                  const channelId =
                                    config?.Logs?.canais?.[item.id];
                                  const channel = guildChannels.find(
                                    (c) => c.id === channelId,
                                  );

                                  return (
                                    <div
                                      key={item.id}
                                      className="rounded-2xl border border-[#1e1f22]/80 bg-discord-dark/70 p-4 shadow-discord transition-colors"
                                    >
                                      <div className="flex items-start justify-between gap-3">
                                        <div>
                                          <p className="text-sm font-semibold text-discord-text-primary">
                                            {item.label}
                                          </p>
                                          <p className="text-[11px] text-discord-text-muted">
                                            {item.description}
                                          </p>
                                        </div>
                                        {channelId ? (
                                          <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] border-discord-green/30 bg-discord-green/10 text-discord-green">
                                            Canal definido
                                          </span>
                                        ) : (
                                          <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] border-discord-red/30 bg-discord-red/10 text-discord-red">
                                            <AlertTriangle className="h-3 w-3" />
                                            Sem canal
                                          </span>
                                        )}
                                      </div>
                                      <div className="mt-3">
                                        <div className="relative">
                                          <Select
                                            value={channelId || ""}
                                            onValueChange={(val) => {
                                              const currentCanais =
                                                config?.Logs?.canais || {};
                                              handleNestedChange(
                                                "Logs",
                                                "canais",
                                                {
                                                  ...currentCanais,
                                                  [item.id]:
                                                    val === "none" ? "" : val,
                                                },
                                              );
                                            }}
                                            disabled={!config?.Logs?.ativado}
                                          >
                                            <SelectTrigger className="h-10 w-full inline-flex items-center justify-between gap-2 rounded-xl border border-[#1e1f22]/80 bg-discord-input px-3 text-sm text-discord-text-primary transition-colors hover:bg-discord-sidebar/40 hover:border-[#2b2d31] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed">
                                              <SelectValue placeholder="Sem canal" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-[#141414] border border-white/[0.06] text-white shadow-2xl rounded-xl">
                                              <ScrollArea className="max-h-[300px] w-full pr-3">
                                                <SelectItem
                                                  value="none"
                                                  className="focus:bg-white/[0.06] rounded-lg cursor-pointer py-2.5 text-discord-red"
                                                >
                                                  Sem canal
                                                </SelectItem>
                                                {guildChannels.map((ch) => (
                                                  <SelectItem
                                                    key={ch.id}
                                                    value={ch.id}
                                                    className="focus:bg-white/[0.06] rounded-lg cursor-pointer py-2.5"
                                                  >
                                                    <div className="flex items-center gap-3">
                                                      <Hash className="w-4 h-4 text-neutral-500" />
                                                      <span className="text-sm">
                                                        {ch.name}
                                                      </span>
                                                    </div>
                                                  </SelectItem>
                                                ))}
                                              </ScrollArea>
                                            </SelectContent>
                                          </Select>
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === "protecaogeral" ? (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="rounded-2xl bg-discord-dark/80 border border-[#1e1f22] p-6">
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-xs text-discord-text-muted">
                              Modulo Protecao
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                              <div className="w-9 h-9 rounded-xl bg-discord-sidebar/60 border border-[#1e1f22]/80 flex items-center justify-center">
                                <ShieldCheck className="w-4 h-4 text-discord-text-secondary" />
                              </div>
                              <div>
                                <h2 className="text-lg font-semibold text-discord-text-primary">
                                  Protecao Geral
                                </h2>
                                <p className="text-[11px] text-discord-text-muted">
                                  Configure as regras de protecao.
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 px-4 py-3">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                              <div className="min-w-0">
                                <p className="text-[11px] text-discord-text-muted">
                                  Status do modulo
                                </p>
                                <p className="text-sm font-semibold text-discord-text-primary">
                                  Protecao Geral
                                </p>
                                <p className="text-[11px] text-discord-text-muted">
                                  {config?.ProtecaoGeral?.ativado
                                    ? "Modulo ativo e liberado para uso."
                                    : "Modulo desativado e oculto com blur."}
                                </p>
                              </div>
                              <div className="flex items-center gap-3">
                                <span
                                  className={`text-[11px] font-semibold ${config?.ProtecaoGeral?.ativado ? "text-discord-green" : "text-discord-text-muted"}`}
                                >
                                  {config?.ProtecaoGeral?.ativado
                                    ? "Ativo"
                                    : "Inativo"}
                                </span>
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={
                                    config?.ProtecaoGeral?.ativado || false
                                  }
                                  onClick={() =>
                                    handleNestedChange(
                                      "ProtecaoGeral",
                                      "ativado",
                                      !config?.ProtecaoGeral?.ativado,
                                    )
                                  }
                                  className={`relative inline-flex h-7 w-12 items-center rounded-full border transition-colors ${config?.ProtecaoGeral?.ativado ? "bg-discord-green/80 border-discord-green/60" : "bg-discord-dark/60 border-[#1e1f22]/80"}`}
                                >
                                  <span
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white/90 shadow transition-transform ${config?.ProtecaoGeral?.ativado ? "translate-x-6" : "translate-x-1"}`}
                                  ></span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="relative">
                          {!config?.ProtecaoGeral?.ativado && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl border border-[#1e1f22]/80 bg-discord-dark/70 text-xs text-discord-text-muted">
                              Ative a protecao geral para configurar.
                            </div>
                          )}
                          <div
                            className={`space-y-4 ${!config?.ProtecaoGeral?.ativado ? "blur-sm pointer-events-none select-none" : ""}`}
                          >
                            <div className="space-y-4">
                              <div className="rounded-2xl border border-[#1e1f22]/80 bg-discord-sidebar/40 p-5 space-y-4">
                                <div>
                                  <h3 className="text-sm font-semibold text-discord-text-primary">
                                    Protecoes ativas
                                  </h3>
                                  <p className="text-[11px] text-discord-text-muted">
                                    Ative os escudos principais do servidor.
                                  </p>
                                </div>
                                <div className="space-y-3">
                                  {[
                                    {
                                      id: "antibot",
                                      label: "Anti-bot",
                                      desc: "Expulsa bots adicionados sem permissao.",
                                    },
                                    {
                                      id: "antifake",
                                      label: "Anti-fake",
                                      desc: "Bloqueia contas novas no servidor.",
                                    },
                                    {
                                      id: "antilinks",
                                      label: "Anti-links",
                                      desc: "Remove links e convites de outros servidores.",
                                    },
                                    {
                                      id: "antiwebhook",
                                      label: "Anti-webhook",
                                      desc: "Apaga webhooks criados por usuarios.",
                                    },
                                    {
                                      id: "antieveryone",
                                      label: "Anti-everyone",
                                      desc: "Recria canais que recebem @everyone.",
                                    },
                                    {
                                      id: "freezeserver",
                                      label: "Freeze server",
                                      desc: "Remove permissoes em massa quando canais ou cargos forem apagados.",
                                    },
                                    {
                                      id: "antiflood",
                                      label: "Anti-flood",
                                      desc: "Detecta spam de mensagens repetidas.",
                                    },
                                  ].map((shield) => (
                                    <div key={shield.id} className="space-y-3">
                                      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#1e1f22]/80 bg-discord-dark/60 px-3 py-2">
                                        <div>
                                          <p className="text-xs font-semibold text-discord-text-primary">
                                            {shield.label}
                                          </p>
                                          <p className="text-[11px] text-discord-text-muted">
                                            {shield.desc}
                                          </p>
                                        </div>
                                        <button
                                          type="button"
                                          role="switch"
                                          aria-checked={
                                            config?.ProtecaoGeral?.[
                                              shield.id
                                            ] || false
                                          }
                                          onClick={() =>
                                            handleNestedChange(
                                              "ProtecaoGeral",
                                              shield.id,
                                              !config?.ProtecaoGeral?.[
                                                shield.id
                                              ],
                                            )
                                          }
                                          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition-colors ${config?.ProtecaoGeral?.[shield.id] ? "bg-discord-green/80 border-discord-green/60" : "bg-discord-dark/60 border-[#1e1f22]/80"}`}
                                        >
                                          <span
                                            className={`inline-block h-4 w-4 transform rounded-full bg-white/90 shadow transition-transform ${config?.ProtecaoGeral?.[shield.id] ? "translate-x-5" : "translate-x-1"}`}
                                          ></span>
                                        </button>
                                      </div>

                                      {config?.ProtecaoGeral?.[shield.id] && (
                                        <div className="pl-4 border-l border-[#1e1f22]/80 animate-in slide-in-from-left-2 duration-300">
                                          {shield.id === "antifake" && (
                                            <label className="text-xs text-discord-text-muted block">
                                              Conta minima (dias)
                                              <input
                                                type="number"
                                                min="1"
                                                max="365"
                                                value={
                                                  config?.ProtecaoGeral
                                                    ?.antifake_days || 7
                                                }
                                                onChange={(e) =>
                                                  handleNestedChange(
                                                    "ProtecaoGeral",
                                                    "antifake_days",
                                                    parseInt(e.target.value),
                                                  )
                                                }
                                                className="mt-2 h-10 w-full rounded-xl bg-discord-input border border-[#1e1f22] px-3 text-sm text-discord-text-primary focus:outline-none focus:border-discord-blurple/50 transition-colors"
                                                placeholder="Dias"
                                                onWheel={(e) =>
                                                  (
                                                    e.target as HTMLInputElement
                                                  ).blur()
                                                }
                                              />
                                            </label>
                                          )}

                                          {[
                                            "antilinks",
                                            "antiwebhook",
                                            "antieveryone",
                                            "freezeserver",
                                          ].includes(shield.id) && (
                                            <div className="space-y-2">
                                              <p className="text-[11px] text-discord-text-muted">
                                                Cargos permitidos
                                              </p>
                                              <div className="flex flex-wrap gap-2 mb-2">
                                                {(
                                                  config?.ProtecaoGeral?.[
                                                    `${shield.id}_roles`
                                                  ] || []
                                                ).length === 0 ? (
                                                  <span className="text-[11px] text-discord-text-muted italic">
                                                    Nenhum selecionado.
                                                  </span>
                                                ) : (
                                                  (
                                                    config?.ProtecaoGeral?.[
                                                      `${shield.id}_roles`
                                                    ] || []
                                                  ).map((roleId: string) => {
                                                    const role =
                                                      serverRoles.find(
                                                        (r) => r.id === roleId,
                                                      );
                                                    return (
                                                      <button
                                                        key={roleId}
                                                        onClick={() =>
                                                          removeProtecaoRole(
                                                            shield.id,
                                                            roleId,
                                                          )
                                                        }
                                                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/5 px-2 py-1 text-[10px] text-neutral-300 hover:text-white transition-colors group"
                                                      >
                                                        <span
                                                          className="w-1.5 h-1.5 rounded-full"
                                                          style={{
                                                            backgroundColor:
                                                              role?.color
                                                                ? `#${role.color.toString(16).padStart(6, "0")}`
                                                                : "#7289da",
                                                          }}
                                                        />
                                                        {role?.name ||
                                                          "Cargo removido"}
                                                        <X className="w-2.5 h-2.5 text-neutral-500 group-hover:text-red-400" />
                                                      </button>
                                                    );
                                                  })
                                                )}
                                              </div>
                                              <div className="flex items-center gap-2">
                                                <Select
                                                  value={
                                                    selectedProtecaoRole[
                                                      shield.id
                                                    ] || ""
                                                  }
                                                  onValueChange={(val) =>
                                                    setSelectedProtecaoRole(
                                                      (prev) => ({
                                                        ...prev,
                                                        [shield.id]: val,
                                                      }),
                                                    )
                                                  }
                                                >
                                                  <SelectTrigger className="h-10 flex-1 bg-discord-input border border-[#1e1f22] rounded-xl text-neutral-400 text-xs">
                                                    <SelectValue placeholder="Selecionar cargo" />
                                                  </SelectTrigger>
                                                  <SelectContent className="bg-discord-dark border border-white/10 rounded-xl">
                                                    <ScrollArea className="max-h-[200px]">
                                                      {serverRoles.map(
                                                        (role) => (
                                                          <SelectItem
                                                            key={role.id}
                                                            value={role.id}
                                                            className="text-xs"
                                                          >
                                                            <div className="flex items-center gap-2">
                                                              <div
                                                                className="w-2 h-2 rounded-full"
                                                                style={{
                                                                  backgroundColor:
                                                                    role.color
                                                                      ? `#${role.color.toString(16).padStart(6, "0")}`
                                                                      : "#7289da",
                                                                }}
                                                              />
                                                              {role.name}
                                                            </div>
                                                          </SelectItem>
                                                        ),
                                                      )}
                                                    </ScrollArea>
                                                  </SelectContent>
                                                </Select>
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    addProtecaoRole(shield.id)
                                                  }
                                                  disabled={
                                                    !selectedProtecaoRole[
                                                      shield.id
                                                    ]
                                                  }
                                                  className="h-10 px-4 rounded-xl bg-discord-sidebar/60 border border-[#1e1f22] text-xs font-semibold text-discord-text-secondary hover:text-white hover:bg-discord-sidebar transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                  Adicionar
                                                </button>
                                              </div>
                                            </div>
                                          )}

                                          {shield.id === "antiflood" && (
                                            <div className="space-y-3">
                                              <div className="grid gap-3 sm:grid-cols-3">
                                                <label className="text-xs text-discord-text-muted">
                                                  Limite de mensagens
                                                  <input
                                                    type="number"
                                                    min="2"
                                                    max="20"
                                                    value={
                                                      config?.ProtecaoGeral
                                                        ?.antiflood_limit || 5
                                                    }
                                                    onChange={(e) =>
                                                      handleNestedChange(
                                                        "ProtecaoGeral",
                                                        "antiflood_limit",
                                                        parseInt(
                                                          e.target.value,
                                                        ),
                                                      )
                                                    }
                                                    className="mt-2 h-10 w-full rounded-xl bg-discord-input border border-[#1e1f22] px-3 text-sm text-discord-text-primary focus:outline-none focus:border-discord-blurple/50 transition-colors"
                                                    onWheel={(e) =>
                                                      (
                                                        e.target as HTMLInputElement
                                                      ).blur()
                                                    }
                                                  />
                                                </label>
                                                <label className="text-xs text-discord-text-muted">
                                                  Janela (segundos)
                                                  <input
                                                    type="number"
                                                    min="2"
                                                    max="60"
                                                    value={
                                                      config?.ProtecaoGeral
                                                        ?.antiflood_window || 5
                                                    }
                                                    onChange={(e) =>
                                                      handleNestedChange(
                                                        "ProtecaoGeral",
                                                        "antiflood_window",
                                                        parseInt(
                                                          e.target.value,
                                                        ),
                                                      )
                                                    }
                                                    className="mt-2 h-10 w-full rounded-xl bg-discord-input border border-[#1e1f22] px-3 text-sm text-discord-text-primary focus:outline-none focus:border-discord-blurple/50 transition-colors"
                                                    onWheel={(e) =>
                                                      (
                                                        e.target as HTMLInputElement
                                                      ).blur()
                                                    }
                                                  />
                                                </label>
                                                <label className="text-xs text-discord-text-muted">
                                                  Acao
                                                  <div className="mt-2">
                                                    <Select
                                                      value={
                                                        config?.ProtecaoGeral
                                                          ?.antiflood_action ||
                                                        "timeout_10"
                                                      }
                                                      onValueChange={(val) =>
                                                        handleNestedChange(
                                                          "ProtecaoGeral",
                                                          "antiflood_action",
                                                          val,
                                                        )
                                                      }
                                                    >
                                                      <SelectTrigger className="h-10 w-full bg-discord-input border border-[#1e1f22] rounded-xl text-neutral-400 text-xs">
                                                        <SelectValue />
                                                      </SelectTrigger>
                                                      <SelectContent className="bg-discord-dark border border-white/10 rounded-xl">
                                                        <SelectItem
                                                          value="timeout_1"
                                                          className="text-xs"
                                                        >
                                                          Timeout (1m)
                                                        </SelectItem>
                                                        <SelectItem
                                                          value="timeout_5"
                                                          className="text-xs"
                                                        >
                                                          Timeout (5m)
                                                        </SelectItem>
                                                        <SelectItem
                                                          value="timeout_10"
                                                          className="text-xs"
                                                        >
                                                          Timeout (10m)
                                                        </SelectItem>
                                                        <SelectItem
                                                          value="kick"
                                                          className="text-xs"
                                                        >
                                                          Kick
                                                        </SelectItem>
                                                        <SelectItem
                                                          value="ban"
                                                          className="text-xs"
                                                        >
                                                          Ban
                                                        </SelectItem>
                                                      </SelectContent>
                                                    </Select>
                                                  </div>
                                                </label>
                                              </div>
                                              <div className="space-y-2">
                                                <p className="text-[11px] text-discord-text-muted">
                                                  Cargos com bypass
                                                </p>
                                                <div className="flex flex-wrap gap-2 mb-2">
                                                  {(
                                                    config?.ProtecaoGeral
                                                      ?.antiflood_roles || []
                                                  ).length === 0 ? (
                                                    <span className="text-[11px] text-discord-text-muted italic">
                                                      Nenhum selecionado.
                                                    </span>
                                                  ) : (
                                                    (
                                                      config?.ProtecaoGeral
                                                        ?.antiflood_roles || []
                                                    ).map((roleId: string) => {
                                                      const role =
                                                        serverRoles.find(
                                                          (r) =>
                                                            r.id === roleId,
                                                        );
                                                      return (
                                                        <button
                                                          key={roleId}
                                                          onClick={() =>
                                                            removeProtecaoRole(
                                                              "antiflood",
                                                              roleId,
                                                            )
                                                          }
                                                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/5 px-2 py-1 text-[10px] text-neutral-300 hover:text-white transition-colors group"
                                                        >
                                                          <span
                                                            className="w-1.5 h-1.5 rounded-full"
                                                            style={{
                                                              backgroundColor:
                                                                role?.color
                                                                  ? `#${role.color.toString(16).padStart(6, "0")}`
                                                                  : "#7289da",
                                                            }}
                                                          />
                                                          {role?.name ||
                                                            "Cargo removido"}
                                                          <X className="w-2.5 h-2.5 text-neutral-500 group-hover:text-red-400" />
                                                        </button>
                                                      );
                                                    })
                                                  )}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                  <Select
                                                    value={
                                                      selectedProtecaoRole[
                                                        "antiflood"
                                                      ] || ""
                                                    }
                                                    onValueChange={(val) =>
                                                      setSelectedProtecaoRole(
                                                        (prev) => ({
                                                          ...prev,
                                                          antiflood: val,
                                                        }),
                                                      )
                                                    }
                                                  >
                                                    <SelectTrigger className="h-10 flex-1 bg-discord-input border border-[#1e1f22] rounded-xl text-neutral-400 text-xs">
                                                      <SelectValue placeholder="Selecionar cargo" />
                                                    </SelectTrigger>
                                                    <SelectContent className="bg-discord-dark border border-white/10 rounded-xl">
                                                      <ScrollArea className="max-h-[200px]">
                                                        {serverRoles.map(
                                                          (role) => (
                                                            <SelectItem
                                                              key={role.id}
                                                              value={role.id}
                                                              className="text-xs"
                                                            >
                                                              <div className="flex items-center gap-2">
                                                                <div
                                                                  className="w-2 h-2 rounded-full"
                                                                  style={{
                                                                    backgroundColor:
                                                                      role.color
                                                                        ? `#${role.color.toString(16).padStart(6, "0")}`
                                                                        : "#7289da",
                                                                  }}
                                                                />
                                                                {role.name}
                                                              </div>
                                                            </SelectItem>
                                                          ),
                                                        )}
                                                      </ScrollArea>
                                                    </SelectContent>
                                                  </Select>
                                                  <button
                                                    type="button"
                                                    onClick={() =>
                                                      addProtecaoRole(
                                                        "antiflood",
                                                      )
                                                    }
                                                    disabled={
                                                      !selectedProtecaoRole[
                                                        "antiflood"
                                                      ]
                                                    }
                                                    className="h-10 px-4 rounded-xl bg-discord-sidebar/60 border border-[#1e1f22] text-xs font-semibold text-discord-text-secondary hover:text-white hover:bg-discord-sidebar transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                                  >
                                                    Adicionar
                                                  </button>
                                                </div>
                                              </div>
                                            </div>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  ))}

                                  {[
                                    {
                                      id: "antiedicao",
                                      label: "Anti-edicao de permissoes",
                                      desc: "Reverte permissoes perigosas adicionadas em cargos.",
                                    },
                                    {
                                      id: "antidesconexao",
                                      label: "Anti-desconexao em massa",
                                      desc: "Detecta desconexao simultanea em canais de voz.",
                                    },
                                  ].map((shield) => (
                                    <div
                                      key={shield.id}
                                      className="flex items-center justify-between gap-3 rounded-xl border border-[#1e1f22]/80 bg-discord-dark/60 px-3 py-2 opacity-60"
                                    >
                                      <div>
                                        <div className="flex items-center gap-2">
                                          <p className="text-xs font-semibold text-discord-text-primary">
                                            {shield.label}
                                          </p>
                                          <span className="rounded-full bg-discord-blurple/20 px-2 py-0.5 text-[10px] font-semibold text-discord-blurple">
                                            Premium
                                          </span>
                                        </div>
                                        <p className="text-[11px] text-discord-text-muted">
                                          {shield.desc}
                                        </p>
                                      </div>
                                      <button
                                        type="button"
                                        role="switch"
                                        aria-checked={false}
                                        disabled
                                        className="relative inline-flex h-6 w-11 items-center rounded-full border transition-colors bg-discord-dark/60 border-[#1e1f22]/80 cursor-not-allowed opacity-50"
                                      >
                                        <span className="inline-block h-4 w-4 transform rounded-full bg-white/90 shadow transition-transform translate-x-1"></span>
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.03] flex items-center justify-center mb-4">
                      <Settings className="w-5 h-5 text-neutral-600" />
                    </div>
                    <h3 className="text-sm font-medium text-neutral-400 mb-1">
                      {activeCategory.label}
                    </h3>
                    <p className="text-xs text-neutral-600">
                      Em desenvolvimento
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Save Bar Flutuante Global */}
            {isDirty && (
              <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-2xl z-[100] px-4 animate-in fade-in slide-in-from-bottom-8 duration-300">
                <div className="rounded-2xl border bg-[#0a0a0a]/95 backdrop-blur-xl shadow-2xl px-4 py-3 border-white/10 ring-1 ring-black/50">
                  <div className="flex flex-col gap-3 text-center sm:text-left sm:flex-row sm:items-center sm:justify-between">
                    <div className="sm:pr-4">
                      <p className="text-sm font-bold text-white tracking-tight">
                        Alterações não salvas
                      </p>
                      <p className="text-[11px] text-neutral-400 font-medium">
                        Módulo: {activeCategory.label}
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-2 sm:justify-end">
                      <button
                        type="button"
                        onClick={handleDiscard}
                        className="h-9 px-4 rounded-xl border border-white/10 bg-white/5 text-xs text-neutral-300 hover:text-white hover:bg-white/10 transition-all font-medium active:scale-95"
                      >
                        Descartar
                      </button>
                      <button
                        type="button"
                        onClick={saveToServer}
                        disabled={saveStatus === "saving"}
                        className="h-9 px-4 rounded-xl bg-[#5865F2] hover:bg-[#4752C4] text-xs font-bold text-white transition-all shadow-lg shadow-[#5865F2]/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        {saveStatus === "saving" ? (
                          <>
                            <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Salvando...
                          </>
                        ) : (
                          "Salvar alterações"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notificação de Sucesso (Toast Premium) */}
            {saveStatus === "saved" && (
              <div className="fixed top-24 left-4 right-4 sm:left-auto sm:right-8 z-[110] flex flex-col gap-2 animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="w-full sm:w-80 rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden ring-1 ring-black/50">
                  <div className="h-1 bg-[#57f287]"></div>
                  <div className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="mt-1 w-2 h-2 rounded-full bg-[#57f287] shadow-[0_0_10px_rgba(87,242,135,0.5)]"></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white tracking-tight">
                          Alterações salvas
                        </p>
                        <p className="text-[11px] text-neutral-400 mt-1 font-medium leading-relaxed">
                          {activeCategory.label} atualizada com sucesso.
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <span className="text-[10px] text-neutral-500 font-medium">
                            agora
                          </span>
                          <div className="w-1 h-1 rounded-full bg-neutral-800"></div>
                          <span className="text-[10px] text-[#57f287] font-bold uppercase tracking-wider">
                            salvo
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
