"use client";

import { motion } from "framer-motion";
import { Cpu, Layout, WifiOff, Zap } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function WhyJuzdanak() {
  const { t, isRtl } = useLanguage();

  const reasons = [
    {
      title: t("landing.why_flutter"),
      desc: "Built with the world's most versatile cross-platform framework for a consistent feel.",
      icon: <Cpu size={28} />,
    },
    {
      title: t("landing.why_ui"),
      desc: "Pixel-perfect design that doesn't just look good, but works naturally.",
      icon: <Layout size={28} />,
    },
    {
      title: t("landing.why_offline"),
      desc: "Full functionality without internet. Your data stays on your device.",
      icon: <WifiOff size={28} />,
    },
    {
      title: t("landing.why_real"),
      desc: "Born from real financial needs. Not just another app, but a used daily tool.",
      icon: <Zap size={28} />,
    }
  ];

  return (
    <section className="py-24 px-6 border-y border-white/[0.05]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold"
          >
            Why <span className="text-blue-500">Juzdanak</span>?
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6 items-start p-6 rounded-3xl hover:bg-white/[0.02] transition-colors"
            >
              <div className="mt-1 p-3 rounded-2xl bg-blue-500/10 text-blue-400">
                {reason.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{reason.title}</h3>
                <p className="text-slate-400 leading-relaxed">{reason.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
