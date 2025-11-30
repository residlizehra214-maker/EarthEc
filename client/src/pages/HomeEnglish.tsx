import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { InfoSection } from "@/components/InfoSection";
import { CalculatorSection } from "@/components/CalculatorSection";
import { ChallengeSection } from "@/components/ChallengeSection";
import { QuizSection } from "@/components/QuizSection";
import { GamesSection } from "@/components/GamesSection";
import { MapSection } from "@/components/MapSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { Marquee } from "@/components/Marquee";
import { Preloader } from "@/components/Preloader";
import { GamificationShowcase } from "@/components/GamificationShowcase";
import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";

export default function HomeEnglish() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const content = (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black cursor-default md:cursor-none">
      <Preloader />
      <CustomCursor />
      <Navbar language="en" />
      <Hero language="en" />
      <Marquee />
      <InfoSection language="en" />
      <GamificationShowcase language="en" />
      <ChallengeSection language="en" />
      <CalculatorSection language="en" />
      <QuizSection language="en" />
      <GamesSection language="en" />
      <MapSection language="en" />
      <ContactSection language="en" />
      <Footer />
    </main>
  );

  if (isMobile) {
    return content;
  }

  return (
    <ReactLenis root options={{ duration: 1.2, smoothWheel: true }}>
      {content}
    </ReactLenis>
  );
}
