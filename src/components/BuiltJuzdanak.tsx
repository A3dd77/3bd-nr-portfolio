"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

export default function BuiltJuzdanak() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="py-24 px-6 bg-white/[0.02] border-y border-white/5">
      <div className={`max-w-4xl mx-auto ${isRtl ? "rtl" : "ltr"}`}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-panel p-10 md:p-16 rounded-[2.5rem] relative overflow-hidden"
        >
          {/* Subtle decoration */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
          
          <h2 className="text-3xl md:text-5xl font-bold mb-8 relative z-10">
            {t("built_juz.title1")} <span className="gradient-text">{t("built_juz.title2")}</span> {t("built_juz.title3")}
          </h2>
          
          <div className="space-y-6 text-slate-300 text-lg leading-relaxed relative z-10">
            <p>{t("built_juz.p1")}</p>
            <p dangerouslySetInnerHTML={{ __html: t("built_juz.p2") }} />
            <p>{t("built_juz.p3")}</p>
            <p className="pt-4 font-medium text-white italic">
              "{t("built_juz.quote")}"
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
