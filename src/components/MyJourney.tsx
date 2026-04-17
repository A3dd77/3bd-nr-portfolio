"use client";

import { motion } from "framer-motion";
import { Code2, Smartphone, Zap } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function MyJourney() {
  const { t, isRtl } = useLanguage();

  const milestones = [
    {
      icon: <Smartphone className="text-primary" size={32} />,
      title: t("journey.m1_title"),
      desc: t("journey.m1_desc"),
    },
    {
      icon: <Zap className="text-accent" size={32} />,
      title: t("journey.m2_title"),
      desc: t("journey.m2_desc"),
    },
    {
      icon: <Code2 className="text-secondary" size={32} />,
      title: t("journey.m3_title"),
      desc: t("journey.m3_desc"),
    },
  ];

  return (
    <section className="py-24 px-6" id="journey">
      <div className={`max-w-6xl mx-auto ${isRtl ? "rtl" : "ltr"}`}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">{t("journey.tagline")}</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">
            {t("journey.title")} <span className="text-slate-500">{t("journey.title_sub")}</span>
          </h3>
          <p className="text-lg text-slate-400">
            {t("journey.desc")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {milestones.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.2 }}
              className="glass-panel p-8 rounded-3xl hover:bg-white/10 transition-colors border-white/5"
            >
              <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h4 className="text-2xl font-bold mb-3">{item.title}</h4>
              <p className="text-slate-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
