"use client";

import { useLanguage } from "@/i18n/LanguageContext";

export default function Footer() {
  const { t, isRtl } = useLanguage();

  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className={`flex flex-col md:flex-row justify-between items-center gap-6 ${isRtl ? "rtl" : "ltr"}`}>
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/20">
                <span className="text-blue-400 font-bold text-xs">J</span>
             </div>
             <span className="font-bold text-white tracking-tight">Juzdanak</span>
          </div>

          <p className="text-slate-500 text-sm">
            Built with ❤️ by <span className="text-white font-medium">3bd_nr</span>
          </p>

          <div className="flex items-center gap-6 text-slate-500 text-sm">
             <a href="#" className="hover:text-white transition-colors">Privacy</a>
             <a href="#" className="hover:text-white transition-colors">Terms</a>
             <a href="https://instagram.com/3bd_nr" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
        
        <div className="mt-8 text-center">
           <p className="text-[10px] text-slate-600 uppercase tracking-widest leading-relaxed">
             © 2026. All Rights Reserved. Not just an app, a life partner.
           </p>
        </div>
      </div>
    </footer>
  );
}
