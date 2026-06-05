import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import LanguageSelector from "./LanguageSelector";

const navLinks = [
    { label: "Início", href: "/" },
    { label: "Mapa", href: "/map" },
    { label: "Scanner", href: "/scanner" },
    { label: "Ranking", href: "/ranking" },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleNavClick = (e: React.MouseEvent, href: string) => {
        if (location.pathname === "/") {
            if (href === "/" || href === "/#inicio") {
                e.preventDefault();
                scrollToTop();
            } else if (href.startsWith("/#")) {
                e.preventDefault();
                const id = href.split("#")[1];
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                }
            }
        }
    };

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -80, x: "-50%", opacity: 0, width: "98%" }}
            animate={{
                y: 0,
                x: "-50%",
                opacity: 1,
                width: scrolled ? "95%" : "98%",
            }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className={`fixed top-4 left-1/2 z-50 rounded-2xl transition-all duration-500 ${scrolled ? "glass shadow-lg shadow-background/50" : "glass-subtle"
                }`}
        >
            <div className={`flex items-center justify-between px-6 transition-all duration-500 ${scrolled ? "py-2.5" : "py-3.5"}`}>
                <Link 
                    to="/" 
                    onClick={(e) => handleNavClick(e, "/")}
                    className="flex items-center gap-2.5 group"
                >
                    <div className="w-8 h-8 rounded-lg bg-[#8cc63f]/20 flex items-center justify-center transition-colors group-hover:bg-[#8cc63f]/30 overflow-hidden">
                        <Leaf className="w-5 h-5 text-[#8cc63f]" />
                    </div>
                    <span className="text-base font-bold text-foreground font-display tracking-tight">
                        EcoTrack Uni
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className="relative px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                        >
                            {link.label}
                            <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-px bg-foreground transition-all duration-300 hover:w-2/3" />
                        </Link>
                    ))}
                    
                    <div className="ml-2 mr-2">
                        <LanguageSelector />
                    </div>

                    <Link
                        to="/scanner"
                        className="ml-4 px-5 py-2 text-sm font-medium rounded-lg bg-[#8cc63f] text-white hover:bg-[#5a8f29] transition-all duration-200 shadow-[0_0_15px_rgba(140,198,63,0.2)]"
                    >
                        Escanear
                    </Link>
                </div>

                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden text-foreground p-2"
                >
                    {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden overflow-hidden border-t border-border/30"
                    >
                        <div className="flex flex-col gap-1 px-6 py-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    to={link.href}
                                    onClick={(e) => {
                                        handleNavClick(e, link.href);
                                        setMobileOpen(false);
                                    }}
                                    className="px-4 py-3 text-sm text-muted-foreground hover:text-foreground rounded-lg transition-colors flex items-center justify-between"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            
                            <div className="px-4 py-2 mt-2">
                                <LanguageSelector />
                            </div>

                            <Link
                                to="/scanner"
                                onClick={() => setMobileOpen(false)}
                                className="mt-2 px-5 py-3 text-sm font-medium rounded-lg bg-[#8cc63f] text-white text-center shadow-[0_0_15px_rgba(140,198,63,0.2)]"
                            >
                                Escanear Lixeira
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
