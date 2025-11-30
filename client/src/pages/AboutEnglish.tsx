import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { Leaf } from "lucide-react";

export default function AboutEnglish() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black cursor-default md:cursor-none">
      <CustomCursor />
      <Navbar language="en" />
      
      <section className="pt-32 pb-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Leaf className="w-8 h-8 text-primary" />
              <h1 className="text-5xl md:text-6xl font-bold text-white font-display">About Us</h1>
            </div>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              EarthEc is a platform dedicated to increasing ecological awareness and promoting a sustainable lifestyle culture. We believe that creating change in a better world starts with each individual.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-primary/10 p-8 rounded-2xl border border-primary/20">
                <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
                <p className="text-gray-300 leading-relaxed">
                  To educate society about ecological problems and motivate each individual to reduce their carbon footprint and make sustainable choices.
                </p>
              </div>

              <div className="bg-primary/10 p-8 rounded-2xl border border-primary/20">
                <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
                <p className="text-gray-300 leading-relaxed">
                  To create a sustainable and ecologically responsible future where technology, education, and intellectual work come together.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-primary/5 p-8 rounded-2xl border border-primary/20">
              <h3 className="text-2xl font-bold text-white mb-6">Our Values</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span><strong>Awareness:</strong> Understanding the complex nature of ecological problems</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span><strong>Action:</strong> Taking practical steps based on knowledge</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span><strong>Unity:</strong> Addressing global challenges through local action</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span><strong>Innovation:</strong> Using technology for sustainability</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
