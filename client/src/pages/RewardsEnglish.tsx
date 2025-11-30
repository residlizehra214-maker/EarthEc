import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { RewardsSection } from "@/components/RewardsSection";

export default function RewardsEnglish() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black cursor-default md:cursor-none">
      <CustomCursor />
      <Navbar language="en" />
      <div className="pt-24">
        <RewardsSection language="en" />
      </div>
      <Footer />
    </main>
  );
}
