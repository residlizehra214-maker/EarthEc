import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { CalculatorSection } from "@/components/CalculatorSection";

export default function Calculator() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black cursor-default md:cursor-none">
      <CustomCursor />
      <Navbar language="az" />
      <div className="pt-24">
        <CalculatorSection language="az" />
      </div>
      <Footer />
    </main>
  );
}
