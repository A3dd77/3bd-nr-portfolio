"use client";

import { motion } from "framer-motion";
import { Play, Pause, Maximize2 } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function DemoSection() {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-24 px-6 relative overflow-hidden" id="demo">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            {t("landing.watch_demo")}
          </motion.h2>
          <p className="text-slate-400">See the speed and simplicity of Juzdanak in action.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 glass-panel shadow-[0_0_100px_rgba(59,130,246,0.15)] group cursor-pointer"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {/* Faux Video Player Interface */}
          <div className="absolute inset-0 bg-[#0A0A0A] flex items-center justify-center">
            {/* Animated UI Preview (Simulated Video) */}
            <div className={`w-full h-full p-12 transition-all duration-1000 ${isPlaying ? 'scale-110 opacity-50 blur-sm' : 'scale-100 opacity-100'}`}>
                <div className="w-full h-full border border-white/5 rounded-2xl bg-white/[0.02] flex flex-col p-6 gap-4">
                   <div className="h-8 w-1/3 bg-white/10 rounded-full" />
                   <div className="h-24 w-full bg-blue-500/10 rounded-2xl" />
                   <div className="flex-1 space-y-4">
                      {[1,2,3].map(i => (
                        <div key={i} className={`h-16 w-full bg-white/5 rounded-xl transition-all duration-700 ${isPlaying ? 'translate-y-[-100px]' : ''}`} />
                      ))}
                   </div>
                </div>
            </div>

            {/* Play Button Overlay */}
            {!isPlaying && (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute z-20 w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-2xl shadow-blue-500/40 group-hover:scale-110 transition-transform"
              >
                <Play size={40} fill="currentColor" />
              </motion.div>
            )}

            {isPlaying && (
              <div className="absolute inset-x-0 bottom-0 p-8 flex items-center justify-between text-white z-20 bg-gradient-to-t from-black/80 to-transparent">
                 <div className="flex items-center gap-6">
                    <Pause size={24} className="cursor-pointer hover:text-blue-400 transition-colors" />
                    <div className="h-1 w-64 bg-white/20 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: "0%" }}
                         animate={{ width: "100%" }}
                         transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                         className="h-full bg-blue-500" 
                       />
                    </div>
                    <span className="text-sm font-mono">02:14 / 05:00</span>
                 </div>
                 <Maximize2 size={24} className="cursor-pointer hover:text-blue-400 transition-colors" />
              </div>
            )}
          </div>
          
          <div className="absolute top-6 left-6 px-4 py-2 rounded-full bg-red-600/20 text-red-500 text-xs font-bold border border-red-500/20 flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
             REC: DEMO MODE
          </div>
        </motion.div>
      </div>
    </section>
  );
}
