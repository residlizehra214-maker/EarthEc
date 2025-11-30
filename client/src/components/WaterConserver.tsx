import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRewards } from "@/context/RewardsContext";

export function WaterConserver({ language = "az" }: { language?: "az" | "en" }) {
  const { addPoints } = useRewards();
  const [gameActive, setGameActive] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [waterUsed, setWaterUsed] = useState(0);
  const [actions, setActions] = useState(0);
  const [pointsEarned, setPointsEarned] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);

  const isEn = language === "en";

  const startGame = () => {
    setGameActive(true);
    setGameFinished(false);
    setWaterUsed(0);
    setActions(0);
    setTimeLeft(25);
  };

  useEffect(() => {
    if (!gameActive) return;

    const wasteInterval = setInterval(() => {
      setWaterUsed((prev) => prev + Math.random() * 2);
    }, 500);

    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(wasteInterval);
          clearInterval(timerInterval);
          const efficiency = Math.max(0, 100 - waterUsed);
          const points = Math.round((efficiency / 100) * 50 + actions * 5);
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
      clearInterval(wasteInterval);
      clearInterval(timerInterval);
    };
  }, [gameActive, waterUsed, actions]);

  const saveWater = (amount: number) => {
    setWaterUsed((prev) => Math.max(0, prev - amount));
    setActions(actions + 1);
  };

  if (!gameActive && !gameFinished) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">💧</div>
        <h3 className="text-2xl font-bold text-white mb-4">{isEn ? "Water Conserver" : "Su Qənaətçi"}</h3>
        <p className="text-gray-400 mb-6">{isEn ? "Take conservation actions to save water!" : "Su qənaət etmək üçün hərəkətlər at!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Start" : "Başla"}
        </Button>
      </div>
    );
  }

  if (gameFinished) {
    const efficiency = Math.max(0, 100 - waterUsed);
    return (
      <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-6xl mb-4">🌊</div>
        <h3 className="text-3xl font-bold text-white mb-4">{isEn ? "Game Over!" : "Oyun Bitti!"}</h3>
        <p className="text-xl text-gray-300 mb-2">
          {isEn ? `Water Efficiency: ${efficiency.toFixed(0)}%` : `Su Səmərəliliyi: ${efficiency.toFixed(0)}%`}
        </p>
        <p className="text-xl text-gray-300 mb-4">
          {isEn ? `Conservation Actions: ${actions}` : `Qənaət Hərəkətləri: ${actions}`}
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
        <span>{isEn ? "Water Wasted" : "Su İsrafı"}: {waterUsed.toFixed(1)} L</span>
        <span className={`text-3xl ${timeLeft <= 5 ? "text-red-500 animate-pulse" : "text-primary"}`}>{timeLeft}s</span>
      </div>

      <div className="w-full h-4 bg-red-900 rounded-full overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-red-600 to-red-500 h-full transition-all" style={{ width: `${Math.min(100, waterUsed * 2)}%` }} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <motion.button
          onClick={() => saveWater(5)}
          whileHover={{ scale: 1.05 }}
          className="p-4 rounded-lg bg-primary/20 hover:bg-primary/40 border-2 border-primary/50 hover:border-primary text-white font-bold transition-all"
          data-testid="shower-short"
        >
          <div className="text-4xl mb-2">🚿</div>
          <div className="text-sm">{isEn ? "Short Shower" : "Qısa Duş"}</div>
          <div className="text-xs text-primary">-5 L</div>
        </motion.button>

        <motion.button
          onClick={() => saveWater(8)}
          whileHover={{ scale: 1.05 }}
          className="p-4 rounded-lg bg-primary/20 hover:bg-primary/40 border-2 border-primary/50 hover:border-primary text-white font-bold transition-all"
          data-testid="fix-leak"
        >
          <div className="text-4xl mb-2">🔧</div>
          <div className="text-sm">{isEn ? "Fix Leak" : "Sızıntı Düzəlt"}</div>
          <div className="text-xs text-primary">-8 L</div>
        </motion.button>

        <motion.button
          onClick={() => saveWater(6)}
          whileHover={{ scale: 1.05 }}
          className="p-4 rounded-lg bg-primary/20 hover:bg-primary/40 border-2 border-primary/50 hover:border-primary text-white font-bold transition-all"
          data-testid="brush-teeth"
        >
          <div className="text-4xl mb-2">🪥</div>
          <div className="text-sm">{isEn ? "Turn Off Tap" : "Kranı Söndür"}</div>
          <div className="text-xs text-primary">-6 L</div>
        </motion.button>

        <motion.button
          onClick={() => saveWater(10)}
          whileHover={{ scale: 1.05 }}
          className="p-4 rounded-lg bg-primary/20 hover:bg-primary/40 border-2 border-primary/50 hover:border-primary text-white font-bold transition-all"
          data-testid="rain-harvest"
        >
          <div className="text-4xl mb-2">🌧️</div>
          <div className="text-sm">{isEn ? "Rainwater" : "Yağış Suyu"}</div>
          <div className="text-xs text-primary">-10 L</div>
        </motion.button>

        <motion.button
          onClick={() => saveWater(7)}
          whileHover={{ scale: 1.05 }}
          className="p-4 rounded-lg bg-primary/20 hover:bg-primary/40 border-2 border-primary/50 hover:border-primary text-white font-bold transition-all"
          data-testid="wash-veg"
        >
          <div className="text-4xl mb-2">🥬</div>
          <div className="text-sm">{isEn ? "Reuse Water" : "Suyu İstifadə Et"}</div>
          <div className="text-xs text-primary">-7 L</div>
        </motion.button>

        <motion.button
          onClick={() => saveWater(9)}
          whileHover={{ scale: 1.05 }}
          className="p-4 rounded-lg bg-primary/20 hover:bg-primary/40 border-2 border-primary/50 hover:border-primary text-white font-bold transition-all"
          data-testid="toilet-flush"
        >
          <div className="text-4xl mb-2">🚽</div>
          <div className="text-sm">{isEn ? "Dual Flush" : "Cüt Təxliyə"}</div>
          <div className="text-xs text-primary">-9 L</div>
        </motion.button>
      </div>

      <p className="text-center text-primary font-bold mt-6 text-lg">{isEn ? "Actions Taken" : "Atılan Hərəkətlər"}: {actions}</p>
    </div>
  );
}
