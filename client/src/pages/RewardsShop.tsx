import { Navbar } from "@/components/Navbar";
import { RewardShop } from "@/components/RewardShop";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { ImprovedChatBot } from "@/components/ImprovedChatBot";
import { Preloader } from "@/components/Preloader";
import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";

export default function RewardsShopPage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const content = (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Preloader />
      <CustomCursor />
      <ImprovedChatBot language="az" />
      <Navbar language="az" />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <RewardShop language="az" />
        </div>
      </section>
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

export function RewardsShopEnglish() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const content = (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Preloader />
      <CustomCursor />
      <ImprovedChatBot language="en" />
      <Navbar language="en" />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <RewardShop language="en" />
        </div>
      </section>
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
