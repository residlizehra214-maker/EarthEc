import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { CalculatorSection } from "@/components/CalculatorSection";

export default function CalculatorEnglish() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black cursor-default md:cursor-none">
      <CustomCursor />
      <Navbar language="en" />
      <div className="pt-24">
        <CalculatorSection language="en" />
      </div>
      <Footer />
    </main>
  );
}
