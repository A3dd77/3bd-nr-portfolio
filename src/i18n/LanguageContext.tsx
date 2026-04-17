"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import en from "./dictionaries/en.json";
import ar from "./dictionaries/ar.json";
import tr from "./dictionaries/tr.json";

type Language = "en" | "ar" | "tr";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRtl: boolean;
}

const dictionaries = { en, ar, tr };

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("portfolio_lang") as Language;
    if (savedLang && ["en", "ar", "tr"].includes(savedLang)) {
      setLanguage(savedLang);
    }
    setMounted(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("portfolio_lang", lang);
    const isRtl = lang === "ar";
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  };

  const t = (key: string): string => {
    const keys = key.split(".");
    let value: any = dictionaries[language];
    for (const k of keys) {
      if (value[k] === undefined) {
        // Fallback to english if missing
        let fallbackValue: any = dictionaries["en"];
        for (const fk of keys) {
             if(fallbackValue[fk] === undefined) return key;
             fallbackValue = fallbackValue[fk];
        }
        return fallbackValue;
      }
      value = value[k];
    }
    return value;
  };

  const isRtl = language === "ar";

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
     return <div className="min-h-screen bg-[#0A0A0A]" /> // Base loading state
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
