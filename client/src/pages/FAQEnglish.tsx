import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What is a carbon footprint?",
    answer: "A carbon footprint is the total amount of greenhouse gases (primarily carbon dioxide) produced by human activities, measured in carbon dioxide equivalent that contributes to climate change."
  },
  {
    question: "How can I reduce my carbon footprint?",
    answer: "You can reduce your carbon footprint by using less energy, eating less meat, using public transportation or cycling, buying local products, and recycling. Small actions add up to significant impact."
  },
  {
    question: "Why are ecological games important?",
    answer: "Games make learning fun and interactive. This is an effective way to engage young people on ecological issues and help them retain information."
  },
  {
    question: "How can the quiz help me?",
    answer: "The quiz tests your ecological knowledge and helps you learn new information. Each question includes detailed explanations to deepen your understanding."
  },
  {
    question: "How can I learn more about EarthEc?",
    answer: "You can contact us through the contact section on our website. Feel free to reach out with any questions or suggestions about our platform."
  }
];

export default function FAQEnglish() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black cursor-default md:cursor-none">
      <CustomCursor />
      <Navbar language="en" />
      
      <section className="pt-32 pb-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white font-display mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-400 mb-12">Find answers to common questions about EarthEc</p>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-primary/10 border border-primary/20 rounded-xl overflow-hidden hover:border-primary/40 transition-colors">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full p-6 flex items-center justify-between hover:bg-primary/5 transition-colors text-left"
                  >
                    <h3 className="text-lg font-bold text-white">{faq.question}</h3>
                    <ChevronDown className={`w-6 h-6 text-primary transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {openIndex === index && (
                    <div className="px-6 pb-6 text-gray-300 border-t border-primary/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
