import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const languages = [
    {
        id: "pt",
        label: "Português",
        code: "PT-BR",
        flag: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="22" viewBox="0 0 32 32">
                <rect x="1" y="4" width="30" height="24" rx="4" ry="4" fill="#459a45"></rect>
                <path d="M27,4H5c-2.209,0-4,1.791-4,4V24c0,2.209,1.791,4,4,4H27c2.209,0,4-1.791,4-4V8c0-2.209-1.791-4-4-4Zm3,20c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3V8c0-1.654,1.346-3,3-3H27c1.654,0,3,1.346,3,3V24Z" opacity=".15"></path>
                <path d="M3.472,16l12.528,8,12.528-8-12.528-8L3.472,16Z" fill="#fedf00"></path>
                <circle cx="16" cy="16" r="5" fill="#0a2172"></circle>
                <path d="M14,14.5c-.997,0-1.958,.149-2.873,.409-.078,.35-.126,.71-.127,1.083,.944-.315,1.951-.493,2.999-.493,2.524,0,4.816,.996,6.519,2.608,.152-.326,.276-.666,.356-1.026-1.844-1.604-4.245-2.583-6.875-2.583Z" fill="#fff"></path>
                <path d="M27,5H5c-1.657,0-3,1.343-3,3v1c0-1.657,1.343-3,3-3H27c1.657,0,3,1.343,3,3v-1c0-1.657-1.343-3-3-3Z" fill="#fff" opacity=".2"></path>
            </svg>
        )
    },
    {
        id: "en",
        label: "English",
        code: "EN-US",
        flag: (
            <svg width="20" height="14" viewBox="0 0 20 14">
                <rect width="20" height="14" fill="#00247d"></rect>
                <path d="M0 0l20 14M20 0L0 14" stroke="#fff" stroke-width="2"></path>
                <path d="M0 0l20 14M20 0L0 14" stroke="#cf142b" stroke-width="1"></path>
                <rect x="8" width="4" height="14" fill="#fff"></rect>
                <rect y="5" width="20" height="4" fill="#fff"></rect>
                <rect x="8.75" width="2.5" height="14" fill="#cf142b"></rect>
                <rect y="6.25" width="20" height="1.5" fill="#cf142b"></rect>
            </svg>
        )
    },
    {
        id: "es",
        label: "Español",
        code: "ES-ES",
        flag: (
            <svg width="20" height="14" viewBox="0 0 20 14">
                <rect width="20" height="14" fill="#AA151B"></rect>
                <rect y="3" width="20" height="8" fill="#F1BF00"></rect>
            </svg>
        )
    },
    {
        id: "fr",
        label: "Français",
        code: "FR-FR",
        flag: (
            <svg width="20" height="14" viewBox="0 0 20 14">
                <rect width="20" height="14" fill="#fff"></rect>
                <rect width="6.67" height="14" fill="#002654"></rect>
                <rect x="13.33" width="6.67" height="14" fill="#ce1126"></rect>
            </svg>
        )
    },
    {
        id: "zh",
        label: "中文",
        code: "ZH-CN",
        flag: (
            <svg width="20" height="14" viewBox="0 0 20 14">
                <rect width="20" height="14" fill="#de2910"></rect>
                <polygon points="4,2 5.2,4.8 2.4,3.2 5.6,3.2 2.8,4.8" fill="#ffde00"></polygon>
            </svg>
        )
    },
    {
        id: "ko",
        label: "한국어",
        code: "KO-KR",
        flag: (
            <svg width="20" height="14" viewBox="0 0 20 14">
                <rect width="20" height="14" fill="#fff"></rect>
                <circle cx="10" cy="7" r="3" fill="#c60c30" fill-opacity="0.5"></circle>
                <circle cx="10" cy="7" r="3" fill="#003478" fill-opacity="0.5"></circle>
            </svg>
        )
    },
    {
        id: "ru",
        label: "Русский",
        code: "RU-RU",
        flag: (
            <svg width="20" height="14" viewBox="0 0 20 14">
                <rect width="20" height="14" fill="#0039a6"></rect>
                <rect y="4.67" width="20" height="4.67" fill="#fff"></rect>
                <rect y="9.33" width="20" height="4.67" fill="#d52b1e"></rect>
            </svg>
        )
    }
];

const LanguageSelector = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentLang, setCurrentLang] = useState(languages[0]);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 hover:bg-muted/80 transition-all duration-200 border border-muted/30"
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <div className="w-5 h-5 overflow-hidden rounded-sm flex items-center justify-center">
                    {currentLang.flag}
                </div>
                <span className="text-xs font-medium">{currentLang.code}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-40 bg-background border border-border/50 rounded-xl shadow-2xl z-[60] overflow-hidden"
                    >
                        <ul className="py-2">
                            {languages.map((lang) => (
                                <li key={lang.id}>
                                    <button
                                        onClick={() => {
                                            setCurrentLang(lang);
                                            setIsOpen(false);
                                        }}
                                        className="flex items-center gap-3 w-full px-4 py-2 text-left hover:bg-accent/50 transition-colors duration-200"
                                    >
                                        <div className="w-5 h-5 overflow-hidden rounded-sm flex items-center justify-center">
                                            {lang.flag}
                                        </div>
                                        <span className="text-sm font-medium">{lang.label}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LanguageSelector;
