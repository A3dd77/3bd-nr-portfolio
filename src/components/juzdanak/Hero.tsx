"use client";

import { motion } from "framer-motion";
import { Download, PlayCircle } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Hero() {
  const { t, isRtl } = useLanguage();

  const handleDownload = () => {
    // Placeholder APK link
    const apkUrl = "https://example.com/juzdanak.apk";
    const link = document.createElement("a");
    link.href = apkUrl;
    link.download = "juzdanak.apk";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="max-w-6xl w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-medium text-blue-400 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
          {t("landing.why_flutter")}
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-[1.05]"
        >
          {t("landing.hero_title").split(',').map((part, i) => (
             <span key={i} className={i === 1 ? "gradient-text block mt-2" : "text-white"}>
               {part}{i === 0 ? ',' : ''}
             </span>
          ))}
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {t("landing.hero_subtitle")}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          <button 
            onClick={handleDownload}
            className="group relative flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-black font-bold text-lg hover:bg-blue-50 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-blue-500/20 hover:scale-105 active:scale-95"
          >
            <Download size={24} className="group-hover:bounce" />
            {t("landing.download_app")}
          </button>
          
          <a 
            href="#demo"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl text-white font-bold text-lg hover:bg-white/10 transition-all duration-300 active:scale-95"
          >
            <PlayCircle size={24} className="text-blue-400" />
            {t("landing.watch_demo")}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
