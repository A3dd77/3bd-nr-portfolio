"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

export default function AppShowcase() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="py-24 px-6 bg-[#050505] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            A Experience Built for <span className="text-blue-400">You</span>
          </motion.h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Clean, fast, and secure. Every screen is meticulously designed for clarity.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-24">
          
          {/* Mockup 1: Dashboard */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-[280px] aspect-[9/19.5] relative"
          >
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-[3rem] -z-10" />
            <div className="w-full h-full rounded-[3rem] border-8 border-[#1A1A1A] bg-[#0A0A0A] overflow-hidden shadow-2xl relative">
              <div className="absolute top-0 inset-x-0 h-8 flex items-center justify-center z-20">
                <div className="w-20 h-4 bg-black rounded-b-2xl" />
              </div>
              
              {/* Local Mockup UI */}
              <div className="p-6 pt-12 h-full flex flex-col gap-6">
                 <div className="h-10 w-24 bg-white/5 rounded-lg" />
                 <div className="space-y-2">
                    <div className="h-4 w-1/2 bg-white/5 rounded" />
                    <div className="h-10 w-full bg-blue-500/20 rounded-xl" />
                 </div>
                 <div className="flex-1 rounded-2xl bg-white/[0.02] border border-white/[0.05] p-4 flex flex-col gap-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="h-12 w-full bg-white/5 rounded-xl animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
                    ))}
                 </div>
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Mockup 2: Center Feature (Floating) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full max-w-[320px] aspect-[9/19.5] relative -mt-8 md:-mt-16 z-20"
          >
             <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-[3rem] -z-10" />
             <div className="w-full h-full rounded-[3.5rem] border-[10px] border-[#1A1A1A] bg-[#000] overflow-hidden shadow-[0_0_100px_rgba(59,130,246,0.2)] relative">
                <div className="absolute top-0 inset-x-0 h-10 flex items-center justify-center z-20">
                  <div className="w-24 h-5 bg-black rounded-b-2xl" />
                </div>
                
                {/* Visual Representation of Smart Hub */}
                <div className="p-8 pt-16 h-full flex flex-col items-center text-center">
                   <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 mb-8 flex items-center justify-center shadow-lg shadow-blue-500/20">
                      <div className="w-12 h-12 bg-white/20 rounded-full backdrop-blur-md" />
                   </div>
                   <div className="h-8 w-40 bg-white/10 rounded-full mb-4" />
                   <div className="h-4 w-3/4 bg-white/5 rounded-full mb-12" />
                   
                   <div className="w-full space-y-4">
                      <div className="h-16 w-full rounded-2xl bg-white/5 border border-white/5 flex items-center px-4 gap-4">
                         <div className="w-10 h-10 rounded-full bg-purple-500/20" />
                         <div className="flex-1 space-y-2">
                           <div className="h-2 w-1/2 bg-white/10 rounded" />
                           <div className="h-2 w-1/3 bg-white/5 rounded" />
                         </div>
                      </div>
                      <div className="h-16 w-full rounded-2xl bg-white/5 border border-white/5 flex items-center px-4 gap-4">
                         <div className="w-10 h-10 rounded-full bg-blue-500/20" />
                         <div className="flex-1 space-y-2">
                           <div className="h-2 w-1/2 bg-white/10 rounded" />
                           <div className="h-2 w-1/3 bg-white/5 rounded" />
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </motion.div>

          {/* Mockup 3: Reports */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="w-full max-w-[280px] aspect-[9/19.5] relative"
          >
            <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-[3rem] -z-10" />
            <div className="w-full h-full rounded-[3rem] border-8 border-[#1A1A1A] bg-[#0A0A0A] overflow-hidden shadow-2xl relative">
              <div className="absolute top-0 inset-x-0 h-8 flex items-center justify-center z-20">
                <div className="w-20 h-4 bg-black rounded-b-2xl" />
              </div>
              
              <div className="p-6 pt-12 h-full flex flex-col gap-6">
                 <div className="h-32 w-full bg-white/5 rounded-2xl relative overflow-hidden">
                    <div className="absolute bottom-0 inset-x-0 h-full flex items-end px-2 gap-1">
                       {[60, 40, 80, 50, 90, 30].map((h, i) => (
                         <div key={i} className="flex-1 bg-emerald-500/40 rounded-t-sm" style={{ height: `${h}%` }} />
                       ))}
                    </div>
                 </div>
                 <div className="space-y-4">
                    {[1,2,3].map(i => (
                      <div key={i} className="flex justify-between items-center">
                         <div className="h-3 w-20 bg-white/10 rounded" />
                         <div className="h-3 w-12 bg-white/5 rounded" />
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
