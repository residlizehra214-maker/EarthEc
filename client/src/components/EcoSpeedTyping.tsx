import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRewards } from "@/context/RewardsContext";

const ECO_WORDS = [
  { az: "ağac", en: "tree", emoji: "🌳" },
  { az: "dünya", en: "earth", emoji: "🌍" },
  { az: "bərpa", en: "recycle", emoji: "♻️" },
  { az: "təbiət", en: "nature", emoji: "🌿" },
  { az: "enerji", en: "energy", emoji: "⚡" },
  { az: "su", en: "water", emoji: "💧" },
  { az: "günəş", en: "solar", emoji: "☀️" },
  { az: "ekoloji", en: "ecology", emoji: "🌱" },
  { az: "qoruma", en: "protect", emoji: "🛡️" },
  { az: "yaşıl", en: "green", emoji: "💚" },
];

export function EcoSpeedTyping({ language = "az" }: { language?: "az" | "en" }) {
  const { addPoints } = useRewards();
  const [gameActive, setGameActive] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [words, setWords] = useState<{ id: number; word: string; emoji: string }[]>([]);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [pointsEarned, setPointsEarned] = useState(0);

  const isEn = language === "en";

  const startGame = () => {
    setGameActive(true);
    setGameFinished(false);
    setScore(0);
    setTimeLeft(30);
    setInput("");
    generateWords();
  };

  const generateWords = () => {
    const newWords = ECO_WORDS.slice(0, 3).map((w, i) => ({
      id: i,
      word: isEn ? w.en : w.az,
      emoji: w.emoji,
    }));
    setWords(newWords);
  };

  useEffect(() => {
    if (!gameActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          const points = score * 25;
          setPointsEarned(points);
          addPoints(points);
          setGameFinished(true);
          setGameActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive, score]);

  const handleInput = (value: string) => {
    setInput(value);

    if (words.length > 0 && value.toLowerCase() === words[0].word.toLowerCase()) {
      setScore(score + 1);
      setInput("");
      const remaining = words.slice(1);
      if (remaining.length === 0) {
        setWords(
          ECO_WORDS.slice(0, 3).map((w, i) => ({
            id: i + Date.now(),
            word: isEn ? w.en : w.az,
            emoji: w.emoji,
          }))
        );
      } else {
        setWords(remaining);
      }
    }
  };

  if (!gameActive && !gameFinished) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">⌨️</div>
        <h3 className="text-2xl font-bold text-white mb-4">{isEn ? "Eco Speed Typing" : "Eko Sürətli Yazı"}</h3>
        <p className="text-gray-400 mb-6">{isEn ? "Type eco words as fast as you can!" : "Eko sözləri mümkün qədər sürətlə yaz!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Start" : "Başla"}
        </Button>
      </div>
    );
  }

  if (gameFinished) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-6xl mb-4">✍️</div>
        <h3 className="text-3xl font-bold text-white mb-4">{isEn ? "Time's Up!" : "Vaxt Bitdi!"}</h3>
        <p className="text-xl text-gray-300 mb-4">
          {isEn ? `You typed ${score} words!` : `${score} söz yazdın!`}
        </p>
        <p className="text-2xl font-bold text-primary mb-6">+{pointsEarned} {isEn ? "points!" : "xal!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Try Again" : "Yenidən Oyna"}
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="py-8">
      <div className="flex justify-between items-center mb-8 text-white text-lg font-bold">
        <span>{isEn ? "Words Typed" : "Yazılan Sözlər"}: {score}</span>
        <span className={`text-3xl ${timeLeft <= 5 ? "text-red-500 animate-pulse" : "text-primary"}`}>{timeLeft}s</span>
      </div>

      <div className="mb-8 space-y-4">
        {words.map((w) => (
          <motion.div key={w.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="p-4 bg-primary/10 rounded-lg border-2 border-primary/50">
            <div className="flex items-center gap-4">
              <span className="text-4xl">{w.emoji}</span>
              <span className="text-3xl font-bold text-primary">{w.word}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <input
        type="text"
        value={input}
        onChange={(e) => handleInput(e.target.value)}
        placeholder={isEn ? "Type the word..." : "Sözü yaz..."}
        className="w-full p-4 rounded-lg bg-white/5 border-2 border-primary/50 text-white placeholder-gray-500 text-2xl text-center font-bold focus:outline-none focus:border-primary"
        autoFocus
        data-testid="typing-input"
      />
    </div>
  );
}
