"use client";

import Hero from "@/components/juzdanak/Hero";
import ProblemSolution from "@/components/juzdanak/ProblemSolution";
import Features from "@/components/juzdanak/Features";
import AppShowcase from "@/components/juzdanak/AppShowcase";
import WhyJuzdanak from "@/components/juzdanak/WhyJuzdanak";
import DemoSection from "@/components/juzdanak/DemoSection";
import CTASection from "@/components/juzdanak/CTASection";
import Footer from "@/components/juzdanak/Footer";
import { useLanguage } from "@/i18n/LanguageContext";

export default function JuzdanakLanding() {
  const { isRtl } = useLanguage();

  return (
    <main className={`min-h-screen bg-black selection:bg-blue-500/30 ${isRtl ? "rtl" : "ltr"}`}>
      {/* 1. Hero Section */}
      <Hero />
      
      {/* 2. Problem/Solution Section */}
      <div id="featured">
        <ProblemSolution />
      </div>
      
      {/* 3. Features Section */}
      <Features />
      
      {/* 4. App Showcase Section */}
      <AppShowcase />
      
      {/* 5. Why Juzdanak Section */}
      <WhyJuzdanak />
      
      {/* 6. Demo Section */}
      <DemoSection />
      
      {/* 7. CTA Section */}
      <div id="contact">
        <CTASection />
      </div>
      
      {/* 8. Footer Section */}
      <Footer />
    </main>
  );
}
