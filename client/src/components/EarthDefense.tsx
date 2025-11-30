import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRewards } from "@/context/RewardsContext";

const THREATS = ["🔥", "☢️", "🏭", "🚗", "⚡"];

export function EarthDefense({ language = "az" }: { language?: "az" | "en" }) {
  const { addPoints } = useRewards();
  const [gameActive, setGameActive] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [threats, setThreats] = useState<{ id: number; emoji: string; x: number; y: number }[]>([]);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [pointsEarned, setPointsEarned] = useState(0);
  const [threatCounter, setThreatCounter] = useState(0);

  const isEn = language === "en";

  const startGame = () => {
    setGameActive(true);
    setGameFinished(false);
    setScore(0);
    setRound(1);
    setThreats([]);
    setThreatCounter(0);
    spawnThreats(1);
  };

  const spawnThreats = (threatRound: number) => {
    const count = Math.min(2 + threatRound, 6);
    const newThreats = Array.from({ length: count }, (_, i) => ({
      id: i + Date.now(),
      emoji: THREATS[Math.floor(Math.random() * THREATS.length)],
      x: Math.random() * 80,
      y: Math.random() * 80,
    }));
    setThreats(newThreats);
  };

  useEffect(() => {
    if (!gameActive) return;

    const timer = setTimeout(() => {
      if (round <= 3) {
        setRound(round + 1);
        spawnThreats(round + 1);
      } else {
        const points = score * 20;
        setPointsEarned(points);
        addPoints(points);
        setGameFinished(true);
        setGameActive(false);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [score, round, gameActive]);

  const handleThreatClick = (id: number) => {
    setThreats(threats.filter((t) => t.id !== id));
    setScore(score + 1);
    setThreatCounter(threatCounter + 1);
  };

  if (!gameActive && !gameFinished) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🌍</div>
        <h3 className="text-2xl font-bold text-white mb-4">{isEn ? "Earth Defense" : "Dünya Müdafiəsi"}</h3>
        <p className="text-gray-400 mb-6">{isEn ? "Click on threats to protect the Earth!" : "Dünyanı qorumaq üçün hədəflərə tıqla!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Start" : "Başla"}
        </Button>
      </div>
    );
  }

  if (gameFinished) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-6xl mb-4">🛡️</div>
        <h3 className="text-3xl font-bold text-white mb-4">{isEn ? "Level Complete!" : "Səviyyə Tamamlandı!"}</h3>
        <p className="text-xl text-gray-300 mb-4">
          {isEn ? `You neutralized ${score} threats!` : `${score} hədəfi neytral etdin!`}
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
        <span>{isEn ? "Threats Blocked" : "Blok Edilən Hədəflər"}: {score}</span>
        <span>{isEn ? "Round" : "Raund"}: {round}/3</span>
      </div>

      <div className="relative w-full h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-xl border-2 border-primary/30 overflow-hidden">
        {threats.map((threat) => (
          <motion.button
            key={threat.id}
            onClick={() => handleThreatClick(threat.id)}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.2 }}
            className="absolute text-4xl cursor-pointer hover:drop-shadow-[0_0_10px_rgba(0,255,127,0.8)] transition-all"
            style={{ left: `${threat.x}%`, top: `${threat.y}%` }}
            data-testid={`threat-${threat.id}`}
          >
            {threat.emoji}
          </motion.button>
        ))}
        {threats.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-primary text-xl font-bold">{isEn ? "Preparing round..." : "Raund hazırlanır..."}</span>
          </div>
        )}
      </div>
    </div>
  );
}
