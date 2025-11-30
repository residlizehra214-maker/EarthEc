import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRewards } from "@/context/RewardsContext";

const APPLIANCES = [
  { az: "Işıq", en: "Light", icon: "💡", savings: 10 },
  { az: "Kondisioner", en: "AC", icon: "❄️", savings: 20 },
  { az: "Kompüter", en: "Computer", icon: "💻", savings: 15 },
  { az: "Televizor", en: "TV", icon: "📺", savings: 12 },
  { az: "Soba", en: "Oven", icon: "🔥", savings: 25 },
  { az: "Çaydanlıq", en: "Kettle", icon: "☕", savings: 8 },
];

export function EnergySaver({ language = "az" }: { language?: "az" | "en" }) {
  const { addPoints } = useRewards();
  const [gameActive, setGameActive] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [energy, setEnergy] = useState(100);
  const [saved, setSaved] = useState(0);
  const [pointsEarned, setPointsEarned] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);

  const isEn = language === "en";

  const startGame = () => {
    setGameActive(true);
    setGameFinished(false);
    setEnergy(100);
    setSaved(0);
    setTimeLeft(20);
  };

  useEffect(() => {
    if (!gameActive) return;

    const energyInterval = setInterval(() => {
      setEnergy((prev) => Math.max(0, prev - Math.random() * 5));
    }, 1000);

    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(energyInterval);
          clearInterval(timerInterval);
          const points = Math.round(saved * 10);
          setPointsEarned(points);
          addPoints(points);
          setGameFinished(true);
          setGameActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(energyInterval);
      clearInterval(timerInterval);
    };
  }, [gameActive, saved]);

  const turnOff = (savings: number) => {
    setSaved(saved + savings);
    setEnergy(Math.min(100, energy + savings / 2));
  };

  if (!gameActive && !gameFinished) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">⚡</div>
        <h3 className="text-2xl font-bold text-white mb-4">{isEn ? "Energy Saver" : "Enerji Qənaətçi"}</h3>
        <p className="text-gray-400 mb-6">{isEn ? "Turn off appliances to save energy!" : "Enerji qənaət etmək üçün cihazları söndür!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Start" : "Başla"}
        </Button>
      </div>
    );
  }

  if (gameFinished) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-6xl mb-4">✨</div>
        <h3 className="text-3xl font-bold text-white mb-4">{isEn ? "Great Job!" : "Yaxşı İş!"}</h3>
        <p className="text-xl text-gray-300 mb-4">
          {isEn ? `You saved ${saved} energy units!` : `${saved} enerji vahidi qənaət etdin!`}
        </p>
        <p className="text-2xl font-bold text-primary mb-6">+{pointsEarned} {isEn ? "points!" : "xal!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Play Again" : "Yenidən Oyna"}
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="py-8">
      <div className="flex justify-between items-center mb-8 text-white text-lg font-bold">
        <span>{isEn ? "Energy Level" : "Enerji Səviyyəsi"}: {energy.toFixed(0)}%</span>
        <span className={`text-3xl ${timeLeft <= 5 ? "text-red-500 animate-pulse" : "text-primary"}`}>{timeLeft}s</span>
      </div>

      <div className="w-full h-4 bg-gray-700 rounded-full overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-primary to-green-400 h-full transition-all" style={{ width: `${energy}%` }} />
      </div>

      <p className="text-center text-primary font-bold mb-6 text-lg">{isEn ? "Saved" : "Qənaət Edilmiş"}: {saved}</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {APPLIANCES.map((app, idx) => (
          <motion.button
            key={idx}
            onClick={() => turnOff(app.savings)}
            whileHover={{ scale: 1.05 }}
            className="p-4 rounded-lg bg-primary/20 hover:bg-primary/40 border-2 border-primary/50 hover:border-primary text-white font-bold transition-all text-center"
            data-testid={`appliance-${idx}`}
          >
            <div className="text-4xl mb-2">{app.icon}</div>
            <div className="text-xs">{isEn ? app.en : app.az}</div>
            <div className="text-xs text-primary">+{app.savings}</div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
