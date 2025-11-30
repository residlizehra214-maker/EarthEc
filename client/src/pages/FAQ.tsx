import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Karbon ayığı nədir?",
    answer: "Karbon ayığı, bir insanın, təşkilatın və ya məhsulun atmosferin qazlaşmasına səbəb olan karbon dioksid (CO2) ekvivalentində buraxdığı sera qazının ümumi miqdarıdır."
  },
  {
    question: "Mən öz karbon ayığımı necə azalda biləm?",
    answer: "Energiya istifadəsini azaltmaq, daha az ət yemək, daha çox piyada və velosiped ilə gəzmək, yerli məhsullar almaq və əşyaları təkrar emal etmək kimi addımları atıb öz karbon ayığınızı azalda biləsiniz."
  },
  {
    question: "Ekoloji oyunlar nə üçün vacibdir?",
    answer: "Oyunlar məlumatı əyləncəli və interaktiv şəkildə verir. Bu, xüsusilə gənc insanları ekoloji məsələlərə cəlb etməyin effektiv yoludur."
  },
  {
    question: "Quiz məni necə kömək edə bilər?",
    answer: "Quiz sizin ekoloji biliklərinizi sınayır və yeni məlumatlar öyrənməyə kömək edir. Hər soruda ətraflı cavablar verilir."
  },
  {
    question: "EarthEc haqqında daha çox məlumat haradan ala biləm?",
    answer: "Əlaqə bölməsində bizimlə əlaqə saxlaya biləsiniz. Sosial media kanallarımızı da follow edə biləsiniz."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black cursor-default md:cursor-none">
      <CustomCursor />
      <Navbar language="az" />
      
      <section className="pt-32 pb-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white font-display mb-4">Tez-tez Soruşulan Suallar</h1>
            <p className="text-xl text-gray-400 mb-12">EarthEc haqqında ən çox soruşulan sualların cavabları</p>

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
