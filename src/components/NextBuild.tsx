"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function NextBuild() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="py-24 px-6 bg-primary/5 border-y border-primary/10 relative overflow-hidden">
      {/* Decorative effect */}
      <div className={`absolute top-0 ${isRtl ? 'left-0 -translate-x-1/2' : 'right-0 translate-x-1/2'} w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2`} />
      
      <div className={`max-w-4xl mx-auto text-center relative z-10 ${isRtl ? "rtl" : "ltr"}`}>
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <div className="inline-flex items-center justify-center p-3 glass-panel rounded-2xl mb-6">
            <Sparkles className="text-secondary" size={28} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("nextbuild.title1")} <span className="gradient-text">{t("nextbuild.title2")}</span>
          </h2>
          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t("nextbuild.desc")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
