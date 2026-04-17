"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, RefreshCcw, Volume2, VolumeX, Sparkles, Terminal } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function MiniGame() {
  const { t, isRtl } = useLanguage();
  const [target, setTarget] = useState<number>(0);
  const [guess, setGuess] = useState<string>("");
  const [feedback, setFeedback] = useState<string>("");
  const [attempts, setAttempts] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [hasWon, setHasWon] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  useEffect(() => {
    startNewGame();
    const stored = localStorage.getItem("takhmeen_best");
    if (stored) setBestScore(parseInt(stored));
  }, []);

  const playSound = (type: "beep" | "win" | "error") => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const actx = new AudioCtx();
      const osc = actx.createOscillator();
      const gainNode = actx.createGain();
      osc.connect(gainNode);
      gainNode.connect(actx.destination);

      if (type === "beep") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, actx.currentTime);
        gainNode.gain.setValueAtTime(0.1, actx.currentTime);
        osc.start();
        osc.stop(actx.currentTime + 0.1);
      } else if (type === "error") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(150, actx.currentTime);
        gainNode.gain.setValueAtTime(0.1, actx.currentTime);
        osc.start();
        osc.stop(actx.currentTime + 0.2);
      } else if (type === "win") {
        osc.type = "square";
        osc.frequency.setValueAtTime(600, actx.currentTime);
        osc.frequency.setValueAtTime(800, actx.currentTime + 0.1);
        osc.frequency.setValueAtTime(1200, actx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.1, actx.currentTime);
        osc.start();
        osc.stop(actx.currentTime + 0.4);
      }
    } catch(e) {}
  };

  const startNewGame = () => {
    setTarget(Math.floor(Math.random() * 1000) + 1);
    setGuess("");
    setFeedback(t("minigame.awaiting"));
    setAttempts(0);
    setHasWon(false);
  };

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasWon) return;

    const num = parseInt(guess);
    if (isNaN(num) || num < 1 || num > 1000) {
      playSound("error");
      setFeedback(t("minigame.invalid"));
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (num === target) {
      playSound("win");
      setHasWon(true);
      setFeedback(t("minigame.win_part1") + newAttempts + t("minigame.win_part2"));
      if (!bestScore || newAttempts < bestScore) {
        setBestScore(newAttempts);
        localStorage.setItem("takhmeen_best", newAttempts.toString());
      }
    } else if (num < target) {
      playSound("beep");
      setFeedback(t("minigame.low"));
    } else {
      playSound("beep");
      setFeedback(t("minigame.high"));
    }
    setGuess("");
  };

  return (
    <section className="py-24 px-6 relative flex justify-center" id="minigame">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full max-w-lg glass-panel rounded-2xl overflow-hidden border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.4)]"
      >
        {/* macOS style Window Header */}
        <div className="bg-white/[0.03] border-b border-white/[0.05] px-4 py-3 flex items-center justify-between">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-white/50 tracking-wideset uppercase">
            <Terminal size={12} />
            <span>{t("minigame.title")}</span>
          </div>
          <button onClick={() => setSoundEnabled(!soundEnabled)} className="text-white/40 hover:text-white/80 transition-colors">
            {soundEnabled ? <Volume2 size={14}/> : <VolumeX size={14}/>}
          </button>
        </div>

        <div className="p-6 relative">
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
            <Sparkles size={80} />
          </div>

          <div className="text-sm text-slate-400 mb-6 relative z-10 leading-relaxed">
            {t("minigame.description")}
          </div>

          <div className="flex items-center justify-between text-xs font-medium mb-6 relative z-10">
            <span className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-slate-300">
              <RefreshCcw size={14} className="text-secondary"/> {t("minigame.attempts")}: {attempts}
            </span>
            {bestScore && (
              <span className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-accent">
                <Trophy size={14} /> {t("minigame.best")}: {bestScore}
              </span>
            )}
          </div>

          <div className="h-8 mb-4 relative z-10 flex items-center">
             <AnimatePresence mode="wait">
              <motion.p 
                key={feedback}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className={`text-sm font-semibold ${hasWon ? "text-accent drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "text-white"}`}
              >
                {feedback}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="relative z-10">
            {!hasWon ? (
              <form onSubmit={handleGuess} className="flex gap-3">
                <input 
                  type="number" 
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  className={`flex-1 bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/20 outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-sm font-mono ${isRtl ? "text-right" : "text-left"}`}
                  placeholder="1-1000"
                />
                <button type="submit" className="bg-white text-black hover:bg-slate-200 transition-colors px-6 py-2.5 rounded-lg text-sm font-bold shadow-[0_0_15px_rgba(255,255,255,0.1)] active:scale-95">
                  {t("minigame.guess")}
                </button>
              </form>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center">
                <button onClick={startNewGame} className="bg-accent/10 hover:bg-accent/20 border border-accent/30 text-accent transition-all px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 active:scale-95">
                  <RefreshCcw size={16} /> {t("minigame.play_again")}
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
