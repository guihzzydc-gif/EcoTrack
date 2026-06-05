import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Crown, MapPin, Quote, Github, Twitter, Globe, Info } from "lucide-react";

interface Badge {
  id: string;
  description: string;
  icon: string;
  link?: string;
}

interface TeamMember {
  id: string;
  username: string;
  global_name: string | null;
  avatar: string;
  badges: Badge[];
}

// Fallback de avatar do Discord baseado no ID (sem hash = usa padrão por índice)
const discordDefaultAvatar = (id: string) =>
  `https://cdn.discordapp.com/embed/avatars/${Number(BigInt(id) >> BigInt(22)) % 6}.png`;

// Membros hardcoded como fallback
const FALLBACK_MEMBERS: TeamMember[] = [
  {
    id: "607700740097441803",
    username: "ythauan",
    global_name: "thauan",
    avatar: discordDefaultAvatar("607700740097441803"),
    badges: []
  },
  {
    id: "408002057522380801",
    username: "guihzzy",
    global_name: "Guih",
    avatar: discordDefaultAvatar("408002057522380801"),
    badges: []
  },
  {
    id: "611560225551679508",
    username: "xwrq",
    global_name: "wrq",
    avatar: discordDefaultAvatar("611560225551679508"),
    badges: []
  }
];

const Equipe = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        setLoading(true);
        const response = await axios.get("/api/equipe/amigos");
        if (response.data && response.data.success && Array.isArray(response.data.data) && response.data.data.length > 0) {
          setMembers(response.data.data);
        } else {
          setMembers(FALLBACK_MEMBERS);
        }
      } catch (err) {
        setMembers(FALLBACK_MEMBERS);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);

  const getMemberDetails = (id: string) => {
    const detailsMap: Record<string, any> = {
      "607700740097441803": {
        role: "Criador & Desenvolvedor",
        location: "Rio Grande do Sul, BR",
        quote: "Apaixonado por tecnologia e sustentabilidade, focado em criar soluções ecológicas inovadoras.",
        tags: ["Full-Stack Development", "React", "Node.js", "Design System"],
        status: "online",
        socials: { github: "https://github.com/ythauan", website: "https://thauan.pw/" }
      },
      "408002057522380801": {
        role: "Co-Criador & Desenvolvedor",
        location: "Rio Grande do Sul, BR",
        quote: "Construindo o futuro da reciclagem e gamificação com foco no impacto ambiental.",
        tags: ["Full-Stack Development", "React", "Node.js", "Database Eng."],
        status: "online",
        socials: { github: "https://github.com/guihzzy", website: "https://www.guihzzy.pw/" }
      },
      "611560225551679508": {
        role: "Especialista Frontend",
        location: "São Paulo, BR",
        quote: "Criando interfaces que não são apenas bonitas, mas essenciais para o usuário final.",
        tags: ["JavaScript", "React", "CSS Specialist"],
        status: "online",
        socials: { github: "https://github.com/xwrq" }
      }
    };

    return detailsMap[id] || {
      role: "Membro da Equipe",
      location: "Brasil",
      quote: "Dedicado a tornar o EcoTrack Uni a ferramenta definitiva para o seu campus.",
      tags: ["Developer", "Support"],
      banner: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",
      status: "online",
      socials: {}
    };
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-[#8cc63f]/30 selection:text-white antialiased">
      <Navbar />

      <main className="container mx-auto px-4 pt-40 pb-24 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-[#8cc63f]/10 border border-[#8cc63f]/20 text-[#8cc63f] text-[10px] font-bold uppercase tracking-widest"
          >
            <Info size={12} /> Equipe Oficial
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-6 font-display tracking-tight"
          >
            Nossa <span className="text-[#8cc63f] neon-text">Equipe</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Conheça os talentos por trás do EcoTrack Uni. Uma equipe unida pelo propósito de criar a melhor plataforma de sustentabilidade.
          </motion.p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-40">
            <div className="w-12 h-12 border-4 border-[#8cc63f]/10 border-t-[#8cc63f] rounded-full animate-spin"></div>
            <p className="mt-4 text-muted-foreground animate-pulse font-medium">Sincronizando equipe...</p>
          </div>
        ) : (
          <div className="flex flex-row flex-wrap justify-center gap-8 max-w-7xl mx-auto">
            {members.map((member, index) => {
              const details = getMemberDetails(member.id);
              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="w-[400px] flex flex-col rounded-[2.5rem] border bg-card/20 backdrop-blur-xl border-white/5 hover:border-[#8cc63f]/40 transition-all duration-500 group overflow-hidden shadow-2xl relative"
                >
                  {/* Glass Glow effect */}
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#8cc63f]/5 blur-[80px] rounded-full group-hover:bg-[#8cc63f]/10 transition-colors" />

                  {/* Header/Banner */}
                  <div className="h-36 relative overflow-hidden bg-gradient-to-br from-[#8cc63f]/10 via-transparent to-[#8cc63f]/5">
                    {details.banner && (
                      <img
                        src={details.banner}
                        alt="banner"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-60"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/80"></div>
                  </div>

                  {/* Body */}
                  <div className="px-8 pb-10 flex flex-col items-center -mt-16 relative z-10">
                    {/* Avatar */}
                    <div className="relative mb-6">
                      <div className="p-1.5 bg-background rounded-full ring-[6px] ring-background shadow-2xl group-hover:shadow-[#8cc63f]/10 transition-all duration-500">
                        <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-[#8cc63f]/20 group-hover:border-[#8cc63f]/60 transition-colors duration-500">
                          <img
                            src={member.avatar}
                            alt={member.username}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </div>
                      {/* Status Dot */}
                      <div className="absolute bottom-2 right-2 w-7 h-7 bg-background rounded-full p-1 shadow-lg">
                        <div className={`w-full h-full rounded-full ${
                          details.status === 'online' ? 'bg-green-500' : 
                          details.status === 'idle' ? 'bg-yellow-500' : 'bg-red-500'
                        } shadow-inner animate-pulse`} />
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="text-center mb-5">
                      <h3 className="text-2xl font-black tracking-tight group-hover:text-[#8cc63f] transition-colors">{member.global_name || member.username}</h3>
                      <p className="text-xs text-muted-foreground font-mono opacity-50 uppercase tracking-widest mt-1">@{member.username}</p>
                    </div>

                    {/* Role Tag */}
                    <div className="inline-flex items-center gap-2 mb-4 bg-[#8cc63f]/10 px-5 py-2 rounded-2xl border border-[#8cc63f]/20 shadow-sm">
                      <Crown size={14} className="text-[#8cc63f]" />
                      <span className="text-[11px] font-black text-[#8cc63f] uppercase tracking-wider">{details.role}</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6 opacity-70">
                      <MapPin size={14} />
                      <span className="font-semibold">{details.location}</span>
                    </div>

                    {/* Quote */}
                    <div className="relative px-4 mb-8 text-center min-h-[60px] flex items-center">
                      <Quote className="absolute -top-2 -left-0 w-6 h-6 text-[#8cc63f]/5" />
                      <p className="text-[14px] text-muted-foreground italic font-medium leading-relaxed relative z-10">
                        "{details.quote}"
                      </p>
                      <Quote className="absolute -bottom-2 -right-0 w-6 h-6 text-[#8cc63f]/5 rotate-180" />
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap justify-center gap-1.5 mb-4 items-center min-h-[32px]">
                      {details.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="inline-flex items-center justify-center rounded-md border font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 overflow-hidden text-foreground text-[10px] px-2 py-0.5 bg-background/50 border-[#8cc63f]/20 hover:border-[#8cc63f]/40 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Socials */}
                    <div className="flex gap-2 pt-3 border-t border-border/30 w-full justify-center">
                      {details.socials.twitter && (
                        <a href={details.socials.twitter} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-muted/30 hover:bg-[#8cc63f]/10 text-muted-foreground hover:text-[#8cc63f] transition-all hover:scale-110" title="Twitter">
                          <Twitter size={14} />
                        </a>
                      )}
                      {details.socials.github && (
                        <a href={details.socials.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-muted/30 hover:bg-[#8cc63f]/10 text-muted-foreground hover:text-[#8cc63f] transition-all hover:scale-110" title="GitHub">
                          <Github size={14} />
                        </a>
                      )}
                      {details.socials.website && (
                        <a href={details.socials.website} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-muted/30 hover:bg-[#8cc63f]/10 text-muted-foreground hover:text-[#8cc63f] transition-all hover:scale-110" title="Website">
                          <Globe size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Equipe;
