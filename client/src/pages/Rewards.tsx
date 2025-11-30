import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { RewardsSection } from "@/components/RewardsSection";

export default function Rewards() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black cursor-default md:cursor-none">
      <CustomCursor />
      <Navbar language="az" />
      <div className="pt-24">
        <RewardsSection language="az" />
      </div>
      <Footer />
    </main>
  );
}
