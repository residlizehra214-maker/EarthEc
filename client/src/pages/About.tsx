import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { Leaf } from "lucide-react";

export default function About() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black cursor-default md:cursor-none">
      <CustomCursor />
      <Navbar language="az" />
      
      <section className="pt-32 pb-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Leaf className="w-8 h-8 text-primary" />
              <h1 className="text-5xl md:text-6xl font-bold text-white font-display">Haqqımızda</h1>
            </div>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              EarthEc, ekoloji fərkındalığı artırmaq və davamlı yaşayış mədəniyyətini yaymaq üçün yaradılmış bir platformadır. Biz inanırıq ki, əmələ gəlmiş dünyada dəyişiklik hər bir insandan başlayır.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-primary/10 p-8 rounded-2xl border border-primary/20">
                <h3 className="text-2xl font-bold text-primary mb-4">Missiyamız</h3>
                <p className="text-gray-300 leading-relaxed">
                  Cəmiyyəti ekoloji problemlərin barəsində təhsil vermək və hər bir fərdin öz karbonajını azaltmağa səbəb olmaq.
                </p>
              </div>

              <div className="bg-primary/10 p-8 rounded-2xl border border-primary/20">
                <h3 className="text-2xl font-bold text-primary mb-4">Vizyonumuz</h3>
                <p className="text-gray-300 leading-relaxed">
                  Davamlı və ekoloji cəhətdən məsul bir gələcək yaratmaq, burada teknologiya, təhsil və fəkri işçilik bir araya gəlir.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-primary/5 p-8 rounded-2xl border border-primary/20">
              <h3 className="text-2xl font-bold text-white mb-6">Dəyərlərimiz</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span><strong>Fərkındalıq:</strong> Ekoloji problemlərin kompleks təbiətini anlamaq</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span><strong>Hərəkət:</strong> Bilik əsasında praktiki addımlar atmaq</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span><strong>Birlik:</strong> Qlobal çətinlikləri yerli hərəkətlə həll etmək</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span><strong>İnnovasiya:</strong> Davamlılıq üçün texnologiyadan istifadə</span>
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
