import { FadeIn } from "./FadeIn";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, CheckCircle2, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CHALLENGES = [
  "Bu gün plastik torba istifadə etmə.",
  "Diş fırçalayarkən suyu bağla.",
  "Bu gün avtomobil əvəzinə piyada gəz.",
  "Bir ağac və ya gül ək.",
  "Otaqdan çıxanda işığı söndür.",
  "Köhnə paltarını təkrar emala ver.",
  "Bu gün ət yemə (Vegetarian gün).",
  "Yaxın məsafəyə velosipedlə get."
];

export function ChallengeSection({ language = "az" }: { language?: "az" | "en" }) {
  const [challenge, setChallenge] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    // Get random challenge based on date to make it "Daily"
    const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    setChallenge(CHALLENGES[dayOfYear % CHALLENGES.length]);
  }, []);

  const handleNewChallenge = () => {
    const random = CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)];
    setChallenge(random);
    setCompleted(false);
  };

  return (
    <section className="py-24 bg-[#050505] border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <FadeIn>
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm">
                <Calendar className="w-4 h-4" /> Günün Çağırışı
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white font-display">
                Kiçik Addımlar, <br/><span className="text-primary">Böyük Dəyişikliklər</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Hər gün bir kiçik ekoloji vərdiş qazanaraq planetimizə böyük töhfə verə bilərsiniz. 
                Bu günün tapşırığını yerinə yetirin!
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <Card className="bg-[#111] border-white/10 overflow-hidden relative min-h-[250px] flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
              
              <CardContent className="p-8 text-center relative z-10">
                <AnimatePresence mode="wait">
                  {completed ? (
                    <motion.div
                      key="completed"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-6"
                    >
                      <div className="w-20 h-20 mx-auto bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Təbriklər! 🌍</h3>
                      <p className="text-gray-400">Siz bu gün planet üçün faydalı bir iş gördünüz.</p>
                      <Button onClick={handleNewChallenge} variant="outline" className="mt-4 border-white/20 hover:bg-white/10">
                        Yeni Çağırış Al <RefreshCcw className="w-4 h-4 ml-2" />
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="challenge"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-8"
                    >
                      <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug">
                        "{challenge}"
                      </h3>
                      <Button 
                        onClick={() => setCompleted(true)}
                        className="bg-primary text-black hover:bg-primary/90 font-bold px-8 py-6 text-lg rounded-full w-full md:w-auto transition-all hover:scale-105 active:scale-95"
                      >
                        Tapşırığı Tamamladım
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
