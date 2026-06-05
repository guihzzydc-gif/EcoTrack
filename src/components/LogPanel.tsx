import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf } from "lucide-react";

const events = [
    { title: "Lixeira Escaneada", description: "Código B-101 (Biblioteca) lido com sucesso." },
    { title: "Descarte Correto", description: "Garrafa PET descartada no Bloco A: +10 pts." },
    { title: "Alerta de Coleta", description: "Lixeira do Ginásio atingiu 88% de lotação." },
    { title: "Recompensa Resgatada", description: "Cupom de Cantina trocado por 500 pts." },
    { title: "Triagem por IA", description: "Casca de banana identificada como Orgânico." },
    { title: "Coleta Realizada", description: "Equipe limpou a lixeira B-202 (Biblioteca)." },
    { title: "Desafio Concluído", description: "Aluno atingiu a meta diária de descarte: +50 pts." },
    { title: "Novo Usuário", description: "Estudante de ADS se cadastrou na plataforma." }
];

const LogPanel = () => {
    // Inicializa com mais notificações para o efeito de "pilha"
    const [notifications, setNotifications] = useState([
        { ...events[0], time: "agora", id: Date.now(), xOffset: 0, rotate: 0 },
        { ...events[1], time: "2s", id: Date.now() - 2000, xOffset: 40, rotate: 2 },
        { ...events[2], time: "5s", id: Date.now() - 5000, xOffset: -30, rotate: -1 },
        { ...events[3], time: "8s", id: Date.now() - 8000, xOffset: 20, rotate: 1 },
        { ...events[4], time: "12s", id: Date.now() - 12000, xOffset: -50, rotate: -2 }
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            const randomEvent = events[Math.floor(Math.random() * events.length)];
            // Valores mais extremos para o efeito "quebrado"
            const randomOffset = Math.floor(Math.random() * 100) - 50; // -50 a 50
            const randomRotate = Math.floor(Math.random() * 6) - 3; // -3 a 3 graus

            setNotifications((prev) => {
                const newNotifications = [
                    { ...randomEvent, time: "agora", id: Date.now(), xOffset: randomOffset, rotate: randomRotate },
                    ...prev
                ].slice(0, 6); // Aumentado para 6 notificações visíveis

                return newNotifications.map((notif, index) => {
                    if (index === 0) return notif;
                    if (index === 1) return { ...notif, time: "2s" };
                    if (index === 2) return { ...notif, time: "5s" };
                    return { ...notif, time: "antigo" };
                });
            });
        }, 2200); // Mais rápido ainda

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full max-w-[400px] flex flex-col gap-3 p-6 overflow-visible">
            <AnimatePresence mode="popLayout" initial={false}>
                {notifications.map((notification) => (
                    <motion.div
                        layout
                        key={notification.id}
                        initial={{ opacity: 0, y: -80, x: notification.xOffset, scale: 0.9, rotate: notification.rotate, filter: "blur(8px)" }}
                        animate={{ opacity: 1, y: 0, x: notification.xOffset, scale: 1, rotate: notification.rotate, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.8, filter: "blur(4px)", transition: { duration: 0.3 } }}
                        transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 25,
                            mass: 1
                        }}
                        className="group relative overflow-hidden rounded-[20px] bg-neutral-900/60 dark:bg-black/40 backdrop-blur-xl border border-white/10 shadow-lg"
                        style={{
                            marginLeft: notification.xOffset > 0 ? `${notification.xOffset}px` : 0,
                            marginRight: notification.xOffset < 0 ? `${Math.abs(notification.xOffset)}px` : 0
                        }}
                    >
                        <div className="p-3.5">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-1.5 opacity-80">
                                    <div className="flex h-5 w-5 items-center justify-center rounded-[5px] bg-[#8cc63f]/20 shadow-inner border border-[#8cc63f]/30 overflow-hidden">
                                        <Leaf className="w-3.5 h-3.5 text-[#8cc63f]" />
                                    </div>
                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8cc63f]">ECOTRACK UNI</span>
                                </div>
                                <span className="text-[10px] text-white/50 font-medium">{notification.time}</span>
                            </div>

                            <div className="space-y-0.5">
                                <h4 className="text-[13px] font-semibold text-white/95 leading-tight">
                                    {notification.title}
                                </h4>
                                <p className="text-[13px] text-white/80 leading-snug font-normal">
                                    {notification.description}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default LogPanel;

