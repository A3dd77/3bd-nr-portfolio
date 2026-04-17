"use client";

import { motion } from "framer-motion";
import { Wallet, Split, BarChart3, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Features() {
  const { t, isRtl } = useLanguage();

  const featuresList = [
    {
      title: t("landing.feat_expense"),
      desc: t("juzdanak.feat1_desc"), // Reusing existing descriptions where possible
      icon: <Wallet size={32} className="text-blue-400" />,
      color: "blue"
    },
    {
      title: t("landing.feat_split"),
      desc: t("juzdanak.feat2_desc"),
      icon: <Split size={32} className="text-purple-400" />,
      color: "purple"
    },
    {
      title: t("landing.feat_reports"),
      desc: t("juzdanak.feat4_desc"),
      icon: <BarChart3 size={32} className="text-emerald-400" />,
      color: "emerald"
    },
    {
      title: t("landing.feat_privacy"),
      desc: t("juzdanak.badge_desc") + " - " + t("juzdanak.feat3_desc"),
      icon: <ShieldCheck size={32} className="text-amber-400" />,
      color: "amber"
    }
  ];

  return (
    <section className="py-24 px-6 relative" id="features">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Everything you need for <span className="gradient-text">Financial Freedom</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresList.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2rem] glass-panel hover:bg-white/[0.05] transition-all duration-500 group border h-full flex flex-col items-start"
            >
              <div className={`mb-6 p-4 rounded-2xl bg-${feature.color}-500/10 text-${feature.color}-400 group-hover:scale-110 transition-transform duration-500`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                {feature.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
