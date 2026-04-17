"use client";

import { motion } from "framer-motion";
import { Wallet, Split, BarChart3, Clock } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function FeaturedProject() {
  const { t, isRtl } = useLanguage();

  const features = [
    { icon: <Wallet size={24} className="text-blue-400" />, title: t("juzdanak.feat1_title"), desc: t("juzdanak.feat1_desc") },
    { icon: <Split size={24} className="text-purple-400" />, title: t("juzdanak.feat2_title"), desc: t("juzdanak.feat2_desc") },
    { icon: <Clock size={24} className="text-emerald-400" />, title: t("juzdanak.feat3_title"), desc: t("juzdanak.feat3_desc") },
    { icon: <BarChart3 size={24} className="text-orange-400" />, title: t("juzdanak.feat4_title"), desc: t("juzdanak.feat4_desc") },
  ];

  return (
    <section className="py-24 px-6 relative" id="featured">
      {/* Background soft glow */}
      <div className={`absolute top-1/2 ${isRtl ? 'left-0' : 'right-0'} w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10`} />

      <div className={`max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 ${isRtl ? "rtl" : "ltr"}`}>
        <motion.div 
          initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 w-full relative"
        >
          {/* Main Mockup container */}
          <div className="relative aspect-[9/16] md:aspect-[4/5] max-w-sm mx-auto glass-panel rounded-[3rem] p-4 border border-white/20 shadow-2xl overflow-hidden group">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20 opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
             <div className="w-full h-full bg-[#050B14] rounded-[2.5rem] relative z-10 flex flex-col hide-scrollbar">
               
               {/* Faux mobile UI - Header */}
               <div className="h-12 w-full flex justify-center items-center">
                 <div className="w-1/3 h-6 bg-black rounded-full shadow-inner" />
               </div>

               <div className="flex-1 p-6 flex flex-col gap-6 overflow-y-auto overflow-x-hidden">
                 
                 <div className="flex justify-between items-center">
                    <div>
                      <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{t("juzdanak.mockup_balance")}</p>
                      <h4 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mt-1">$12,450.00</h4>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                      <Wallet size={24} className="text-primary" />
                    </div>
                 </div>

                 {/* Mockup Chart */}
                 <div className="h-40 rounded-2xl bg-gradient-to-tr from-white/5 to-white/10 border border-white/5 p-5 flex flex-col justify-end gap-3 relative overflow-hidden">
                   <div className="absolute top-4 left-4 right-4 flex justify-between text-xs text-slate-500">
                     <span>{t("juzdanak.mockup_income")}</span>
                     <span className="text-green-400">+$2,400</span>
                   </div>
                   <div className="flex items-end gap-2 h-20">
                     {[40, 70, 45, 90, 60, 30, 80].map((h, i) => (
                       <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-primary/80 to-primary/20" style={{ height: `${h}%` }} />
                     ))}
                   </div>
                 </div>

                 <p className="text-sm font-bold text-white mb-[-8px]">{t("juzdanak.mockup_recent")}</p>
                 
                 {/* Mockup List */}
                 <div className="flex flex-col gap-3">
                   {[1,2,3].map(i => (
                     <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                       <div className="flex items-center gap-3">
                         <div className={`w-10 h-10 rounded-full flex items-center justify-center ${i === 1 ? 'bg-purple-500/20 text-purple-400' : 'bg-orange-500/20 text-orange-400'}`}>
                           {i === 1 ? <Split size={18} /> : <BarChart3 size={18} />}
                         </div>
                         <div>
                           <p className="text-sm font-bold text-white mb-0.5">{i === 1 ? t("juzdanak.feat2_title") : t("juzdanak.mockup_expense")}</p>
                           <p className="text-xs text-slate-500">Today</p>
                         </div>
                       </div>
                       <span className={`font-bold text-sm ${i === 1 ? 'text-green-400' : 'text-slate-300'}`}>
                         {i === 1 ? '+$120.00' : '-$45.00'}
                       </span>
                     </div>
                   ))}
                 </div>

               </div>
             </div>
             
             {/* Floating badge */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className={`absolute ${isRtl ? '-left-8' : '-right-8'} top-1/4 glass-panel px-6 py-3 rounded-xl border border-white/20 z-20 hidden md:block`}
             >
               <p className="font-bold text-accent">{t("juzdanak.badge_title")}</p>
               <p className="text-xs text-slate-400">{t("juzdanak.badge_desc")}</p>
             </motion.div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: isRtl ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 space-y-8"
        >
          <div>
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">{t("juzdanak.tagline")}</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">{t("juzdanak.title")}</h3>
            <p className="text-lg text-slate-400 leading-relaxed">
              {t("juzdanak.desc")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, i) => (
               <div key={i} className="flex gap-4 items-start">
                 <div className="mt-1">{feature.icon}</div>
                 <div>
                   <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                   <p className="text-sm text-slate-400">{feature.desc}</p>
                 </div>
               </div>
            ))}
          </div>

          <div className="pt-4">
            <a href="/juzdanak" className="inline-flex items-center gap-2 font-bold text-primary hover:text-primary/80 transition-colors">
              {t("juzdanak.cta")} <span className="text-xl">{isRtl ? '←' : '→'}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
