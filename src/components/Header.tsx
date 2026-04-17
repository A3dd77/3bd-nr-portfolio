"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { motion } from "framer-motion";

export default function Header() {
  const { language, setLanguage, t } = useLanguage();

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as "en" | "ar" | "tr");
  };

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 left-0 right-0 z-50 flex items-center justify-center pointer-events-none px-4"
    >
      <div className="glass-panel px-6 py-3 rounded-full flex items-center gap-8 pointer-events-auto">
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#888888]">
          <a href="#featured" className="hover:text-white transition-colors">{t("nav.projects")}</a>
          <a href="#takhmeen" className="hover:text-white transition-colors">{t("nav.experience")}</a>
          <a href="#contact" className="hover:text-white transition-colors">{t("nav.contact")}</a>
        </nav>
        
        <div className="w-px h-4 bg-white/10 hidden md:block" />
        
        <div className="relative flex items-center">
          <select 
            value={language}
            onChange={handleLangChange}
            className="bg-transparent text-sm font-medium text-white outline-none cursor-pointer appearance-none pe-2"
          >
            <option value="en" className="bg-[#0A0A0A]">EN</option>
            <option value="ar" className="bg-[#0A0A0A]">AR</option>
            <option value="tr" className="bg-[#0A0A0A]">TR</option>
          </select>
          <svg className="w-3 h-3 text-white/50 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>
    </motion.header>
  );
}
