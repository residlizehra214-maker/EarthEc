import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRewards } from "@/context/RewardsContext";

const ITEMS = [
  { az: "Kağız", en: "Paper", category: "paper", emoji: "📄" },
  { az: "Plastik", en: "Plastic", category: "plastic", emoji: "🔵" },
  { az: "Metal", en: "Metal", category: "metal", emoji: "🥫" },
  { az: "Şüşə", en: "Glass", category: "glass", emoji: "🍾" },
  { az: "Kağız", en: "Paper", category: "paper", emoji: "🗞️" },
  { az: "Plastik", en: "Plastic", category: "plastic", emoji: "🛍️" },
];

export function RecyclingSorter({ language = "az" }: { language?: "az" | "en" }) {
  const { addPoints } = useRewards();
  const [gameActive, setGameActive] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [items, setItems] = useState(ITEMS);
  const [currentItem, setCurrentItem] = useState(0);
  const [score, setScore] = useState(0);
  const [pointsEarned, setPointsEarned] = useState(0);
  const [feedback, setFeedback] = useState("");

  const isEn = language === "en";

  const startGame = () => {
    setGameActive(true);
    setGameFinished(false);
    setCurrentItem(0);
    setScore(0);
    setFeedback("");
    const shuffled = [...ITEMS].sort(() => Math.random() - 0.5);
    setItems(shuffled);
  };

  const handleCategory = (selectedCategory: string) => {
    const isCorrect = items[currentItem].category === selectedCategory;
    
    if (isCorrect) {
      setScore(score + 1);
      setFeedback(isEn ? "Correct! ✓" : "Doğru! ✓");
    } else {
      setFeedback(isEn ? "Wrong! ✗" : "Səhv! ✗");
    }

    setTimeout(() => {
      if (currentItem < items.length - 1) {
        setCurrentItem(currentItem + 1);
        setFeedback("");
      } else {
        const points = score * 15 + (isCorrect ? 15 : 0);
        setPointsEarned(points);
        addPoints(points);
        setGameFinished(true);
      }
    }, 800);
  };

  if (!gameActive) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">♻️</div>
        <h3 className="text-2xl font-bold text-white mb-4">{isEn ? "Recycling Sorter" : "Təkrar Emal Sıralaması"}</h3>
        <p className="text-gray-400 mb-6">{isEn ? "Sort items into correct recycling categories!" : "Əşyaları düzgün kateqoriyalara sıralamaq!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Start Game" : "Başla"}
        </Button>
      </div>
    );
  }

  if (gameFinished) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-6xl mb-4">🌱</div>
        <h3 className="text-3xl font-bold text-white mb-4">{isEn ? "Game Complete!" : "Oyun Bitti!"}</h3>
        <p className="text-xl text-gray-300 mb-4">
          {isEn ? `You sorted ${score} out of ${items.length} items correctly!` : `${score}/${items.length} əşyayı düzgün sıraladın!`}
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
      <div className="mb-8 flex justify-between items-center">
        <span className="text-gray-400">{isEn ? "Item" : "Əşya"} {currentItem + 1}/{items.length}</span>
        <span className="text-primary font-bold">{isEn ? "Score" : "Xal"}: {score}</span>
      </div>

      <div className="mb-12">
        <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden mb-4">
          <div className="bg-primary h-full transition-all" style={{ width: `${((currentItem + 1) / items.length) * 100}%` }} />
        </div>

        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-center py-12 bg-gradient-to-br from-primary/10 to-transparent rounded-xl mb-8">
          <div className="text-8xl mb-4">{items[currentItem]?.emoji}</div>
          <p className="text-2xl font-bold text-white">{isEn ? items[currentItem]?.en : items[currentItem]?.az}</p>
          {feedback && <p className={`text-lg font-bold mt-2 ${feedback.includes("Correct") ? "text-green-400" : "text-red-400"}`}>{feedback}</p>}
        </motion.div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {["paper", "plastic", "metal", "glass"].map((cat) => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.05 }}
            onClick={() => handleCategory(cat)}
            disabled={feedback !== ""}
            className="p-4 rounded-lg font-bold transition-all border-2 border-primary/50 hover:border-primary text-primary bg-primary/10"
            data-testid={`category-${cat}`}
          >
            <div className="text-sm capitalize">
              {cat === "paper" && (isEn ? "📄 Paper" : "📄 Kağız")}
              {cat === "plastic" && (isEn ? "🔵 Plastic" : "🔵 Plastik")}
              {cat === "metal" && (isEn ? "🥫 Metal" : "🥫 Metal")}
              {cat === "glass" && (isEn ? "🍾 Glass" : "🍾 Şüşə")}
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
