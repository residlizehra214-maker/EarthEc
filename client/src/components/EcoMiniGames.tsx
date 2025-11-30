import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeIn } from "./FadeIn";

interface Game {
  id: string;
  name: string;
  nameAZ: string;
  description: string;
  descriptionAZ: string;
  points: number;
  difficulty: string;
  icon: string;
}

const miniGames: Game[] = [
  { id: "1", name: "Waste Sorter", nameAZ: "Tullantı Sıralayıcı", description: "Sort waste into correct bins", descriptionAZ: "Tullantıları düzgün səbətlərə sırala", points: 50, difficulty: "Easy", icon: "♻️" },
  { id: "2", name: "Water Saver Rush", nameAZ: "Su Qənaət Böyük Tələsi", description: "Fix water leaks in time", descriptionAZ: "Su sızıntılarını vaxtında düzəlt", points: 75, difficulty: "Medium", icon: "💧" },
  { id: "3", name: "Carbon Clicker", nameAZ: "Karbon Kliker", description: "Click to reduce CO2 emissions", descriptionAZ: "CO2 emissiyalarını azaltmaq üçün klikləyin", points: 40, difficulty: "Easy", icon: "🌍" },
  { id: "4", name: "Energy Manager", nameAZ: "Enerji Meneceri", description: "Manage renewable energy grid", descriptionAZ: "Yeniləndirici enerji şəbəkəsini idarə et", points: 100, difficulty: "Hard", icon: "⚡" },
  { id: "5", name: "Ocean Cleanup", nameAZ: "Okean Təmizliyi", description: "Remove plastic from ocean", descriptionAZ: "Okeyandan plastiki çıxart", points: 60, difficulty: "Medium", icon: "🌊" },
  { id: "6", name: "Tree Planter", nameAZ: "Ağac Əkicisi", description: "Plant trees and watch them grow", descriptionAZ: "Ağac əkit və onların böyüməsini izlə", points: 55, difficulty: "Easy", icon: "🌱" }
];

export function EcoMiniGames({ language = "en" }: { language?: "en" | "az" }) {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);

  const playGame = (game: Game) => {
    setSelectedGame(game);
    setGameActive(true);
    // Simulate game score
    setTimeout(() => {
      setScore(Math.floor(Math.random() * game.points) + 20);
    }, 2000);
  };

  const completeGame = () => {
    setGameActive(false);
    setTimeout(() => {
      setSelectedGame(null);
    }, 1000);
  };

  if (selectedGame && gameActive) {
    return (
      <FadeIn>
        <Card className="bg-gradient-to-br from-primary/20 to-transparent border-primary/40 max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4 animate-bounce">{selectedGame.icon}</div>
            <h3 className="text-2xl font-bold text-white mb-2">{language === "en" ? selectedGame.name : selectedGame.nameAZ}</h3>
            <p className="text-gray-400 mb-8">{language === "en" ? selectedGame.description : selectedGame.descriptionAZ}</p>
            <div className="text-5xl font-bold text-primary mb-4">{language === "en" ? "Playing..." : "Oynayır..."}</div>
            <div className="text-gray-400 text-sm">{language === "en" ? "Get ready!" : "Hazırlaş!"}</div>
          </CardContent>
        </Card>
      </FadeIn>
    );
  }

  if (selectedGame && !gameActive) {
    return (
      <FadeIn>
        <Card className="bg-gradient-to-br from-green-900/20 to-transparent border-green-400 max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-white mb-4">{language === "en" ? "Level Complete!" : "Səviyyə Tamamlandı!"}</h3>
            <div className="text-5xl font-bold text-primary mb-2">+{score}</div>
            <p className="text-gray-400 mb-6">{language === "en" ? "points earned" : "xal qazandı"}</p>
            <Button 
              onClick={completeGame}
              className="bg-primary text-black hover:bg-primary/90"
            >
              {language === "en" ? "Back to Games" : "Oyunlara Qayıt"}
            </Button>
          </CardContent>
        </Card>
      </FadeIn>
    );
  }

  return (
    <FadeIn>
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8">
          🎮 {language === "en" ? "Eco Mini-Games" : "Ekoloji Mini-Oyunlar"}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {miniGames.map(game => (
            <Card key={game.id} className="bg-[#111] border-primary/40 hover:border-primary/60 transition-all cursor-pointer group">
              <CardContent className="p-6">
                <button 
                  onClick={() => playGame(game)}
                  className="w-full text-left"
                >
                  <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{game.icon}</div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {language === "en" ? game.name : game.nameAZ}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">{language === "en" ? game.description : game.descriptionAZ}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded">
                      {language === "en" ? game.difficulty : game.difficulty === "Easy" ? "Asan" : game.difficulty === "Medium" ? "Orta" : "Çətin"}
                    </span>
                    <span className="font-bold text-primary">+{game.points}</span>
                  </div>
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-primary/10 border-primary/40 p-6 mt-8">
          <h3 className="text-lg font-bold text-white mb-3">💡 {language === "en" ? "Tip" : "Məsləhət"}</h3>
          <p className="text-gray-300">
            {language === "en" 
              ? "Play mini-games daily to earn bonus points and improve your eco-game score! Different games teach different environmental lessons."
              : "Bonus xal qazanmaq və eco-skoşu artırmaq üçün gündəlik mini-oyunlar oynayın!"}
          </p>
        </Card>
      </div>
    </FadeIn>
  );
}
