import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { ChallengeSection } from "@/components/ChallengeSection";

export default function Challenge() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black cursor-default md:cursor-none">
      <CustomCursor />
      <Navbar language="az" />
      <div className="pt-24">
        <ChallengeSection />
      </div>
      <Footer />
    </main>
  );
}
