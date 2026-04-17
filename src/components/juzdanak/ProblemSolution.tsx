"use client";

import { motion } from "framer-motion";
import { XCircle, CheckCircle2, TrendingDown, TrendingUp } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function ProblemSolution() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isRtl ? "rtl" : "ltr"}`}>
          
          {/* Problem Side */}
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-[2.5rem] bg-red-500/5 border border-red-500/10 relative group overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-500/10 rounded-full blur-[60px]" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center mb-6">
                <XCircle size={32} className="text-red-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-6">
                {t("landing.problem_title")}
              </h2>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center gap-3">
                  <TrendingDown size={18} className="text-red-500/50" />
                  <span>Lost receipts and forgotten debts</span>
                </li>
                <li className="flex items-center gap-3">
                  <TrendingDown size={18} className="text-red-500/50" />
                  <span>Confusing spreadsheets and paper notes</span>
                </li>
                <li className="flex items-center gap-3">
                  <TrendingDown size={18} className="text-red-500/50" />
                  <span>Stressful bill splitting with friends</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Solution Side */}
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-[2.5rem] bg-blue-500/5 border border-blue-500/10 relative group overflow-hidden shadow-[0_20px_50px_rgba(59,130,246,0.1)]"
          >
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-[60px]" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-6">
                <CheckCircle2 size={32} className="text-blue-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-6">
                {t("landing.solution_title")}
              </h2>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center gap-3">
                  <TrendingUp size={18} className="text-blue-400" />
                  <span className="text-blue-100 font-medium">Automatic tracking, zero stress</span>
                </li>
                <li className="flex items-center gap-3">
                  <TrendingUp size={18} className="text-blue-400" />
                  <span className="text-blue-100 font-medium">Clear, beautiful visual reports</span>
                </li>
                <li className="flex items-center gap-3">
                  <TrendingUp size={18} className="text-blue-400" />
                  <span className="text-blue-100 font-medium">Smart splitting with a single tap</span>
                </li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
