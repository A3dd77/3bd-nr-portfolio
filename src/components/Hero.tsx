"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Hero() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-32 px-6 overflow-hidden">
      {/* SaaS Background glow (very subtle) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 flex justify-center pointer-events-none opacity-30">
        <div className="w-[800px] h-[500px] bg-accent/20 rounded-full blur-[120px] -mt-32" />
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 text-center lg:text-start"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-surface text-xs font-medium text-[#A0A0A0] bg-surface/50 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            {t("hero.role")}
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
            <span className="text-white/60 font-medium">{t("hero.greeting")}</span> <br />
            <span className="text-white">{t("hero.name")}</span> <br />
            <span className="text-[#888888]">{t("hero.headline")}</span>
          </h1>

          <p className="text-lg text-[#888888] max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {t("hero.description")}
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4 justify-center lg:justify-start">
            <a href="#featured" className="px-6 py-3.5 rounded-lg bg-white text-black hover:bg-[#EAEAEA] font-medium transition-colors">
              {t("hero.explore")}
            </a>
            <a href="#contact" className="px-6 py-3.5 rounded-lg border border-surface hover:bg-surface text-white font-medium transition-colors">
              {t("hero.contact")}
            </a>
          </div>
        </motion.div>

        {/* Hero visual / Abstract Mockup */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className={`relative mx-auto w-full max-w-md lg:max-w-lg hidden md:block ${isRtl ? 'lg:mr-auto lg:ml-0' : 'lg:ml-auto lg:mr-0'}`}
        >
           <div className="aspect-[4/3] rounded-3xl glass-panel p-2 flex flex-col relative group transition-transform duration-700 hover:-translate-y-2 bg-[#0A0A0A]/90 overflow-hidden">
             <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl" />
             
             {/* Abstract macOS Header */}
             <div className="h-10 border-b border-white/[0.05] flex items-center px-4 gap-2 bg-white/[0.02]">
               <div className="w-3 h-3 rounded-full bg-red-500/50"/>
               <div className="w-3 h-3 rounded-full bg-amber-500/50"/>
               <div className="w-3 h-3 rounded-full bg-green-500/50"/>
             </div>

             {/* Code / Tech visual */}
             <div className="flex-1 p-6 flex flex-col gap-4 relative z-10 font-mono text-sm">
                <div className="flex items-center gap-2 text-slate-500">
                  <span className="text-primary">import</span> &#123; <span className="text-white">DesignSystem</span> &#125; <span className="text-primary">from</span> <span className="text-emerald-400">"@/core"</span>;
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <span className="text-primary">import</span> &#123; <span className="text-white">RobustArch</span> &#125; <span className="text-primary">from</span> <span className="text-emerald-400">"@/backend"</span>;
                </div>
                <br/>
                <div className="text-slate-500">
                  <span className="text-purple-400">const</span> <span className="text-blue-300">buildProduct</span> = () <span className="text-purple-400">=&gt;</span> &#123;
                </div>
                <div className="pl-6 space-y-2">
                   <div className="h-3 w-3/4 bg-white/10 rounded" />
                   <div className="h-3 w-1/2 bg-white/10 rounded" />
                   <div className="h-3 w-5/6 bg-primary/20 rounded" />
                </div>
                <div className="text-slate-500">&#125;;</div>
             </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
