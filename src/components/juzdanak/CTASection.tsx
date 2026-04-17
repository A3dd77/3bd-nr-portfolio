"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function CTASection() {
  const { t } = useLanguage();

  const handleDownload = () => {
    const apkUrl = "https://example.com/juzdanak.apk";
    const link = document.createElement("a");
    link.href = apkUrl;
    link.download = "juzdanak.apk";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-blue-600/5 -z-10" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-panel p-16 md:p-24 rounded-[3rem] border-blue-500/20 shadow-[0_40px_100px_rgba(59,130,246,0.1)] relative"
        >
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 rounded-3xl bg-blue-500 flex items-center justify-center shadow-2xl shadow-blue-500/40 rotate-12">
             <Download size={40} className="text-white" />
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 mt-4 leading-tight">
            {t("landing.cta_title")}
          </h2>
          
          <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto">
            Join thousands of users who have simplified their financial life with Juzdanak. 
            Free, secure, and offline.
          </p>

          <button 
            onClick={handleDownload}
            className="px-12 py-5 rounded-2xl bg-white text-black font-black text-xl hover:bg-blue-50 transition-all hover:scale-105 active:scale-95 shadow-xl"
          >
            {t("landing.download_now")}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
