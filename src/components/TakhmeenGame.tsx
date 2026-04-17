"use client";

import { motion } from "framer-motion";
import { Gamepad2, ShieldAlert, Server, Users, Search, HelpCircle, Target } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function TakhmeenGame() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="py-24 px-6 relative" id="takhmeen">
      <div className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${isRtl ? "rtl" : "ltr"}`}>
        
        <motion.div 
          initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-xs font-bold tracking-widest text-accent uppercase mb-4">
              {t("takhmeen.status")}
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              {t("takhmeen.title")} <br/><span className="text-slate-500 text-3xl">{t("takhmeen.subtitle")}</span>
            </h3>
            <p className="text-lg text-slate-400 leading-relaxed">
              {t("takhmeen.desc")}
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 p-4 rounded-2xl glass-panel border border-white/5">
              <Server className="text-primary shrink-0 mt-1" size={28} />
              <div>
                <h4 className="font-bold text-white mb-1">{t("takhmeen.feat1_title")}</h4>
                <p className="text-sm text-slate-400">{t("takhmeen.feat1_desc")}</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 rounded-2xl glass-panel border border-white/5">
              <ShieldAlert className="text-accent shrink-0 mt-1" size={28} />
              <div>
                <h4 className="font-bold text-white mb-1">{t("takhmeen.feat2_title")}</h4>
                <p className="text-sm text-slate-400">{t("takhmeen.feat2_desc")}</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 rounded-2xl glass-panel border border-white/5">
              <Users className="text-secondary shrink-0 mt-1" size={28} />
              <div>
                <h4 className="font-bold text-white mb-1">{t("takhmeen.feat3_title")}</h4>
                <p className="text-sm text-slate-400">{t("takhmeen.feat3_desc")}</p>
              </div>
            </div>
          </div>

        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-square lg:aspect-[4/3] w-full max-w-lg mx-auto"
        >
          {/* Game Visual Placeholder / Mockup */}
          <div className="absolute inset-0 bg-[#0A0A0A] rounded-3xl border border-white/10 overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.05)] flex flex-col">
            
            {/* Header: PvP Status */}
            <div className="h-16 border-b border-white/5 flex justify-between items-center px-4 md:px-6 bg-white/[0.02]">
               <div className="flex items-center gap-2 md:gap-3">
                 <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/20 flex items-center justify-center">
                   <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-primary/40 animate-pulse" />
                 </div>
                 <div className="flex flex-col">
                   <span className="font-bold text-sm md:text-base">{t("takhmeen.you")}</span>
                   <span className="text-[10px] text-green-400 leading-none">Online</span>
                 </div>
               </div>
               
               <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10">
                 <span className="font-mono text-accent font-bold text-sm">VS</span>
               </div>
               
               <div className="flex items-center gap-2 md:gap-3">
                 <div className="flex flex-col items-end">
                    <span className="font-bold text-sm md:text-base">{t("takhmeen.opponent")}</span>
                    <span className="text-[10px] text-slate-500 leading-none">Searching...</span>
                 </div>
                 <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-[0_0_15px_rgba(236,72,153,0.3)]">
                    <Search size={16} className="text-secondary animate-pulse" />
                 </div>
               </div>
            </div>
            
            {/* Play Area: 48 Character Grid Mockup */}
            <div className="flex-1 p-4 relative flex flex-col pt-6">
              {/* Opponent's question prompt bubble */}
              <div className="self-center bg-white/10 border border-white/20 px-4 py-2 rounded-2xl rounded-tr-sm mb-6 text-sm font-medium shadow-lg backdrop-blur-sm">
                "{t("takhmeen.mock_question")}"
              </div>

              {/* Character Grid */}
              <div className="flex-1 grid grid-cols-4 md:grid-cols-6 gap-2 md:gap-3 px-2">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`rounded-xl border ${i % 7 === 0 && i !== 0 ? 'bg-red-500/10 border-red-500/20 opacity-30 scale-95' : 'bg-white/5 border-white/10'} flex items-center justify-center transition-all duration-300`}
                  >
                    <div className="w-8 h-8 rounded-full bg-white/10" />
                  </div>
                ))}
              </div>

              {/* Action Bar */}
              <div className="mt-4 grid grid-cols-2 gap-3 h-14">
                <button className="rounded-xl flex items-center justify-center gap-2 font-bold text-sm bg-white/10 text-white hover:bg-white/20 transition-colors border border-white/5">
                  <HelpCircle size={18} /> {t("takhmeen.ask_btn")}
                </button>
                <div className="rounded-xl flex items-center justify-center gap-2 font-bold text-sm bg-accent/20 text-accent border border-accent/40 shadow-[0_0_20px_rgba(0,112,243,0.2)] animate-pulse">
                  <Target size={18} /> {t("takhmeen.guess_btn")}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
