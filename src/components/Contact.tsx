"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Contact() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="py-24 px-6" id="contact">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-10 md:p-16 rounded-[2.5rem] text-center border-t-2 border-primary/20 shadow-[0_0_50px_rgba(59,130,246,0.1)] relative overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("contact.title")} <span className="text-primary italic">{t("contact.title_italic")}</span>
          </h2>
          <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto">
            {t("contact.desc")}
          </p>

          <div className="flex justify-center flex-wrap gap-4 mb-12">
            <a href="https://instagram.com/3bd_nr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pink-400 group-hover:text-pink-300 transition-colors">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
              </svg>
              <span className={`font-medium text-slate-300 group-hover:text-white ${isRtl ? "rtl" : "ltr"}`}>{t("contact.insta")}</span>
            </a>
            <a href="/juzdanak" className="flex items-center gap-3 px-6 py-4 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors group">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary group-hover:text-white transition-colors">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" x2="12" y1="15" y2="3"></line>
              </svg>
              <span className={`font-medium text-slate-300 group-hover:text-white ${isRtl ? "rtl" : "ltr"}`}>{t("contact.download")}</span>
            </a>
          </div>

          <p className="text-sm text-slate-500 font-medium tracking-wide">
            © 2026 3bd_nr. {t("contact.rights")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
