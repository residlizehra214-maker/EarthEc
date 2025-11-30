import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRewards } from "@/context/RewardsContext";

export function EcoClicker({ language = "az" }: { language?: "az" | "en" }) {
  const { addPoints } = useRewards();
  const [gameActive, setGameActive] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [pointsEarned, setPointsEarned] = useState(0);

  const isEn = language === "en";

  const startGame = () => {
    setGameActive(true);
    setGameFinished(false);
    setClicks(0);
    setTimeLeft(30);

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          const points = Math.round(clicks / 2);
          setPointsEarned(points);
          addPoints(points);
          setGameFinished(true);
          setGameActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  if (!gameActive && !gameFinished) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🌱</div>
        <h3 className="text-2xl font-bold text-white mb-4">{isEn ? "Plant Clicker" : "Bitki Tıqlaması"}</h3>
        <p className="text-gray-400 mb-6">{isEn ? "Click as fast as you can in 30 seconds!" : "30 saniyə içində tez tıqla!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Start" : "Başla"}
        </Button>
      </div>
    );
  }

  if (gameFinished) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-6xl mb-4">🏆</div>
        <h3 className="text-3xl font-bold text-white mb-4">{isEn ? "Game Over!" : "Oyun Bitti!"}</h3>
        <p className="text-xl text-gray-300 mb-4">
          {isEn ? `You made ${clicks} clicks!` : `${clicks} tıqlamalar yaptın!`}
        </p>
        <p className="text-2xl font-bold text-primary mb-6">+{pointsEarned} {isEn ? "points!" : "xal!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Play Again" : "Yenidən Oyna"}
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="py-8 text-center">
      <div className="flex justify-between items-center mb-8 text-white text-xl font-bold">
        <span>{isEn ? "Clicks" : "Tıqlamalar"}: {clicks}</span>
        <span className={`text-3xl ${timeLeft <= 10 ? "text-red-500 animate-pulse" : "text-primary"}`}>{timeLeft}s</span>
      </div>

      <motion.button
        onClick={() => setClicks(clicks + 1)}
        whileTap={{ scale: 0.95 }}
        className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary to-green-400 text-white text-5xl font-bold shadow-[0_0_40px_rgba(0,255,127,0.6)] hover:shadow-[0_0_60px_rgba(0,255,127,0.8)] transition-all"
        data-testid="clicker-button"
      >
        🌱
      </motion.button>

      <div className="text-gray-400">
        <p>{isEn ? "Click the plant!" : "Bitkiyə tıqla!"}</p>
      </div>
    </div>
  );
}
