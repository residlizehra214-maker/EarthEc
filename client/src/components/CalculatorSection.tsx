import { useState } from "react";
import { FadeIn } from "./FadeIn";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Car, Lightbulb, Plane, ShoppingBag, Leaf, AlertTriangle, Zap, Lightbulb as Solar } from "lucide-react";
import { motion } from "framer-motion";

interface Tip {
  text: string;
  impact: string;
}

const tips: Record<string, { az: Tip; en: Tip }> = {
  transport: {
    az: { text: "Velosiped və ya ictimai nəqliyyat istifadə edin", impact: "Avtomobil işlətməyən hər gün 10 xal qazanırsınız" },
    en: { text: "Use bicycles or public transport", impact: "Earn 10 points for each day without car use" }
  },
  energy: {
    az: { text: "LED lampaları istifadə edin və cihazları söndürün", impact: "Enerji istifadəsini 30% azaltmaq = +40 xal" },
    en: { text: "Use LED lights and turn off devices", impact: "Reducing energy by 30% = +40 points" }
  },
  consumption: {
    az: { text: "Lokal məhsullar alın və plastik çantalardan çəkinə in", impact: "Alış-verişi 50% azaltmaq = +60 xal" },
    en: { text: "Buy local products and avoid plastic bags", impact: "Reducing shopping by 50% = +60 points" }
  },
  flying: {
    az: { text: "Uçuşları minimuma endirin - qatarla və avtobusla səyahət edin", impact: "Hər qurtarılan uçuş = +100 xal" },
    en: { text: "Minimize flights - travel by train and bus", impact: "Each flight avoided = +100 points" }
  }
};

export function CalculatorSection({ language = "az" }: { language?: "az" | "en" }) {
  const [transport, setTransport] = useState([20]);
  const [energy, setEnergy] = useState([50]);
  const [consumption, setConsumption] = useState([30]);
  const [flying, setFlying] = useState([1]);
  const [expandedTip, setExpandedTip] = useState<string | null>(null);

  const calculateTotal = () => {
    return (transport[0] * 1.5 + energy[0] * 0.8 + consumption[0] * 1.2 + flying[0] * 50).toFixed(0);
  };

  // Calculate points: lower eco score (better environmental impact) = higher rewards
  const ecoScore = parseInt(calculateTotal());
  const maxScore = 800;
  const earnedPoints = Math.max(0, Math.round(((maxScore - ecoScore) / maxScore) * 1000));
  
  const getFeedback = () => {
    if (ecoScore < 100) return { text: language === "az" ? "Əla! Siz təbiət dostusunuz 🌿" : "Amazing! You're an eco-warrior 🌿", color: "text-green-500" };
    if (ecoScore < 300) return { text: language === "az" ? "Yaxşı, amma daha yaxşı ola bilər 🌤️" : "Good, but can be better 🌤️", color: "text-yellow-500" };
    return { text: language === "az" ? "Diqqət! Ekoloji iziniz çoxdur ⚠️" : "Warning! Your eco footprint is large ⚠️", color: "text-red-500" };
  };

  const feedback = getFeedback();

  return (
    <section id="calculator" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
              {language === "en" ? "Carbon " : "Karbon "}<span className="text-primary">{language === "en" ? "Calculator" : "Kalkulyatoru"}</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              {language === "en" ? "Calculate your daily environmental impact and earn rewards." : "Gündəlik vərdişlərinizin təbiətə təsirini hesablayın."}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <FadeIn delay={0.2}>
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between text-white">
                  <span className="flex items-center gap-2"><Car className="text-primary" /> {language === "en" ? "Weekly Car Travel (km)" : "Həftəlik Avtomobil (km)"}</span>
                  <span className="font-mono text-primary">{transport} km</span>
                </div>
                <Slider value={transport} onValueChange={setTransport} max={500} step={10} className="py-4" />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-white">
                  <span className="flex items-center gap-2"><Lightbulb className="text-yellow-500" /> {language === "en" ? "Monthly Electricity (kWh)" : "Aylıq Elektrik (kVt)"}</span>
                  <span className="font-mono text-primary">{energy} kWh</span>
                </div>
                <Slider value={energy} onValueChange={setEnergy} max={1000} step={10} className="py-4" />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-white">
                  <span className="flex items-center gap-2"><ShoppingBag className="text-blue-500" /> {language === "en" ? "Weekly Shopping (kg)" : "Həftəlik Alış-veriş (kq)"}</span>
                  <span className="font-mono text-primary">{consumption} kg</span>
                </div>
                <Slider value={consumption} onValueChange={setConsumption} max={100} step={5} className="py-4" />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-white">
                  <span className="flex items-center gap-2"><Plane className="text-purple-500" /> {language === "en" ? "Annual Flights" : "İllik Uçuşlar (say)"}</span>
                  <span className="font-mono text-primary">{flying}</span>
                </div>
                <Slider value={flying} onValueChange={setFlying} max={20} step={1} className="py-4" />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <Card className="bg-[#111] border-white/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
              <CardContent className="p-8 text-center space-y-6 relative z-10">
                <h3 className="text-2xl font-bold text-white">{language === "en" ? "Your Eco Footprint" : "Sizin Ekoloji İziniz"}</h3>
                
                <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="96" cy="96" r="88" className="stroke-white/10 fill-none" strokeWidth="12" />
                    <motion.circle 
                      cx="96" cy="96" r="88" 
                      className="stroke-primary fill-none" 
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="553"
                      strokeDashoffset={553 - (Math.min(ecoScore, 500) / 500) * 553}
                      initial={{ strokeDashoffset: 553 }}
                      animate={{ strokeDashoffset: 553 - (Math.min(ecoScore, 500) / 500) * 553 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold text-white font-display">{ecoScore}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider mt-1">{language === "en" ? "Score" : "Xal"}</span>
                  </div>
                </div>

                <div>
                  <p className={`text-xl font-bold ${feedback.color} mb-2`}>{feedback.text}</p>
                  <p className="text-gray-400 text-sm">{language === "en" ? "Lower score = Better impact = More points earned!" : "Aşağı xal = Daha yaxşı impact = Daha çox xal!"}</p>
                </div>

                <motion.div 
                  className="bg-primary/20 border-2 border-primary/50 rounded-xl p-4"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-primary font-bold text-sm mb-2">💎 {language === "en" ? "Points Earned" : "Qazanılan Xallar"}</p>
                  <p className="text-4xl font-bold text-primary font-display">{earnedPoints}</p>
                  <p className="text-xs text-gray-400 mt-1">{language === "en" ? "Better eco habits = More points!" : "Daha yaxşı vərdişlər = Daha çox xal!"}</p>
                </motion.div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
