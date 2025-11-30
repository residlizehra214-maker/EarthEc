import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRewards } from "@/context/RewardsContext";

export function CarbonChallenge({ language = "az" }: { language?: "az" | "en" }) {
  const { addPoints } = useRewards();
  const [gameActive, setGameActive] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [userGuess, setUserGuess] = useState<number>(5);
  const [actualValue, setActualValue] = useState(0);
  const [pointsEarned, setPointsEarned] = useState(0);
  const [accuracy, setAccuracy] = useState(0);

  const isEn = language === "en";

  const startGame = () => {
    const actual = Math.floor(Math.random() * 30) + 5;
    setActualValue(actual);
    setUserGuess(actual);
    setGameActive(true);
    setGameFinished(false);
  };

  const submitGuess = () => {
    const difference = Math.abs(userGuess - actualValue);
    const accuracyScore = Math.max(0, 100 - (difference * 3));
    const points = Math.round((accuracyScore / 100) * 50);
    
    setAccuracy(accuracyScore);
    setPointsEarned(points);
    addPoints(points);
    setGameFinished(true);
  };

  if (!gameActive) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🌍</div>
        <h3 className="text-2xl font-bold text-white mb-4">{isEn ? "Carbon Challenge" : "Karbon Çətini"}</h3>
        <p className="text-gray-400 mb-6">{isEn ? "Guess your weekly carbon footprint in kg CO2!" : "Bir həftəlik karbon izini tahmin et!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Start Challenge" : "Başla"}
        </Button>
      </div>
    );
  }

  if (gameFinished) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-6xl mb-4">📊</div>
        <h3 className="text-3xl font-bold text-white mb-4">{isEn ? "Challenge Complete!" : "Tamamlandı!"}</h3>
        <div className="bg-gradient-to-r from-primary/20 to-primary/5 p-6 rounded-xl mb-6">
          <p className="text-gray-300 mb-2">{isEn ? "Your Guess" : "Sizin Tahmininiz"}: <span className="text-primary font-bold">{userGuess} kg CO2</span></p>
          <p className="text-gray-300 mb-4">{isEn ? "Actual Value" : "Həqiqi Dəyər"}: <span className="text-green-400 font-bold">{actualValue} kg CO2</span></p>
          <p className="text-lg font-bold text-white">{isEn ? "Accuracy" : "Dəqiqlik"}: <span className={accuracy > 70 ? "text-green-400" : accuracy > 40 ? "text-yellow-400" : "text-red-400"}>{accuracy.toFixed(0)}%</span></p>
        </div>
        <p className="text-2xl font-bold text-primary mb-6">+{pointsEarned} {isEn ? "points!" : "xal!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Try Again" : "Yenidən Oyna"}
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="py-8 text-center">
      <h3 className="text-2xl font-bold text-white mb-8">{isEn ? "Guess Your Weekly Carbon Footprint" : "Bir Həftəlik Karbon İzini Tahmin Et"}</h3>
      
      <div className="bg-gradient-to-br from-primary/10 to-transparent p-8 rounded-xl mb-8">
        <div className="text-6xl font-bold text-primary mb-4">{userGuess}</div>
        <p className="text-gray-400 mb-6">kg CO2</p>
        
        <input
          type="range"
          min="1"
          max="50"
          value={userGuess}
          onChange={(e) => setUserGuess(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
          data-testid="carbon-slider"
        />
        
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>1 kg</span>
          <span>25 kg</span>
          <span>50 kg</span>
        </div>
      </div>

      <div className="flex gap-4 justify-center">
        <Button variant="outline" onClick={() => setGameActive(false)} className="border-gray-500 text-white">
          {isEn ? "Cancel" : "Ləğv Et"}
        </Button>
        <Button onClick={submitGuess} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Submit Guess" : "Göndər"}
        </Button>
      </div>
    </div>
  );
}
