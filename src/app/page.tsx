import Hero from "@/components/Hero";
import MyJourney from "@/components/MyJourney";
import FeaturedProject from "@/components/FeaturedProject";
import BuiltJuzdanak from "@/components/BuiltJuzdanak";
import TakhmeenGame from "@/components/TakhmeenGame";
import MiniGame from "@/components/MiniGame";
import NextBuild from "@/components/NextBuild";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-primary/30">
      {/* 1. Hero Landing */}
      <Hero />
      
      {/* 2. Storytelling / Journey */}
      <MyJourney />
      
      {/* 3. Featured Product: Juzdanak */}
      <FeaturedProject />
      <BuiltJuzdanak />
      
      {/* 4. Upcoming Multiplayer Game Concept */}
      <TakhmeenGame />
      
      {/* 5. Playable Micro-Product Game */}
      <MiniGame />
      
      {/* 6. What's Next & Footer */}
      <NextBuild />
      <Contact />
    </main>
  );
}
