import { useState, useEffect } from "react";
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
  { id: "1", name: "Carbon Clicker", nameAZ: "Karbon Kliker", description: "Click fast to reduce CO2", descriptionAZ: "CO2 azaltmaq üçün sürətlə klikləyin", points: 50, difficulty: "Easy", icon: "🌍" },
  { id: "2", name: "Water Leak Fixer", nameAZ: "Su Sızıntısı Düzəlticisi", description: "Tap the leaks to fix them", descriptionAZ: "Sızıntıları düzəltmək üçün tap edin", points: 75, difficulty: "Medium", icon: "💧" },
  { id: "3", name: "Waste Sorter", nameAZ: "Tullantı Sıralayıcı", description: "Sort waste by type", descriptionAZ: "Tullantıları cinsə görə sırala", points: 60, difficulty: "Medium", icon: "♻️" },
  { id: "4", name: "Tree Planter", nameAZ: "Ağac Əkicisi", description: "Plant trees to earn points", descriptionAZ: "Xal qazanmaq üçün ağac əkit", points: 80, difficulty: "Hard", icon: "🌱" },
  { id: "5", name: "Ocean Collector", nameAZ: "Okean Toplayan", description: "Collect plastic bottles", descriptionAZ: "Plastik butelkə toplayan", points: 70, difficulty: "Medium", icon: "🌊" },
  { id: "6", name: "Energy Matcher", nameAZ: "Enerji Eşləyicisi", description: "Match renewable sources", descriptionAZ: "Yeniləndirici mənbələri eşləyin", points: 85, difficulty: "Hard", icon: "⚡" }
];

function CarbonClicker({ language, onComplete }: { language: string; onComplete: (score: number) => void }) {
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          onComplete(clicks);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [clicks, onComplete]);

  return (
    <div className="text-center space-y-6">
      <div className="text-6xl">🌍</div>
      <h3 className="text-2xl font-bold text-white">{language === "en" ? "Carbon Clicker" : "Karbon Kliker"}</h3>
      <div className="text-5xl font-bold text-primary">{clicks}</div>
      <div className="text-xl text-gray-400">{language === "en" ? "Time left" : "Qalan Vaxt"}: {timeLeft}s</div>
      <button
        onClick={() => setClicks(clicks + 1)}
        disabled={timeLeft === 0}
        className="px-12 py-4 bg-primary text-black font-bold rounded-lg text-2xl hover:bg-primary/90 active:scale-95 disabled:opacity-50"
      >
        {language === "en" ? "CLICK!" : "KLİK!"}
      </button>
    </div>
  );
}

function WaterLeakFixer({ language, onComplete }: { language: string; onComplete: (score: number) => void }) {
  const [leaks, setLeaks] = useState([
    { id: 1, fixed: false },
    { id: 2, fixed: false },
    { id: 3, fixed: false },
    { id: 4, fixed: false },
    { id: 5, fixed: false },
  ]);
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          onComplete(leaks.filter(l => l.fixed).length * 15);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [leaks, onComplete]);

  const fixLeak = (id: number) => {
    setLeaks(leaks.map(l => (l.id === id ? { ...l, fixed: true } : l)));
  };

  const fixed = leaks.filter(l => l.fixed).length;

  return (
    <div className="text-center space-y-6">
      <div className="text-6xl">💧</div>
      <h3 className="text-2xl font-bold text-white">{language === "en" ? "Water Leak Fixer" : "Su Sızıntısı Düzəlticisi"}</h3>
      <div className="grid grid-cols-5 gap-3 my-6">
        {leaks.map(leak => (
          <button
            key={leak.id}
            onClick={() => fixLeak(leak.id)}
            disabled={leak.fixed || timeLeft === 0}
            className={`p-4 rounded text-2xl transition-all ${
              leak.fixed ? "bg-green-500/50 text-green-400" : "bg-red-500/50 text-red-400 hover:scale-110 active:scale-95"
            }`}
          >
            {leak.fixed ? "✓" : "💧"}
          </button>
        ))}
      </div>
      <div className="text-lg font-bold text-primary">{fixed}/5 {language === "en" ? "Fixed" : "Düzəldildi"}</div>
      <div className="text-xl text-gray-400">{language === "en" ? "Time" : "Vaxt"}: {timeLeft}s</div>
    </div>
  );
}

function WasteSorter({ language, onComplete }: { language: string; onComplete: (score: number) => void }) {
  const [sorted, setSorted] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          onComplete(sorted * 12);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [sorted, onComplete]);

  const waste = [
    { emoji: "📰", bin: "📦" },
    { emoji: "🥫", bin: "♻️" },
    { emoji: "🍃", bin: "🌱" },
  ];

  return (
    <div className="text-center space-y-6">
      <div className="text-6xl">♻️</div>
      <h3 className="text-2xl font-bold text-white">{language === "en" ? "Waste Sorter" : "Tullantı Sıralayıcı"}</h3>
      <div className="space-y-2 my-6">
        {waste.map((item, idx) => (
          <button
            key={idx}
            onClick={() => setSorted(sorted + 1)}
            disabled={timeLeft === 0}
            className="block w-full px-6 py-3 bg-white/10 border border-primary/40 text-white rounded font-bold hover:bg-primary/20 active:scale-95 disabled:opacity-50"
          >
            {item.emoji} → {item.bin}
          </button>
        ))}
      </div>
      <div className="text-3xl font-bold text-primary">{sorted}</div>
      <div className="text-xl text-gray-400">{language === "en" ? "Time" : "Vaxt"}: {timeLeft}s</div>
    </div>
  );
}

function TreePlanter({ language, onComplete }: { language: string; onComplete: (score: number) => void }) {
  const [trees, setTrees] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          onComplete(trees * 13);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [trees, onComplete]);

  return (
    <div className="text-center space-y-6">
      <div className="text-6xl">🌱</div>
      <h3 className="text-2xl font-bold text-white">{language === "en" ? "Tree Planter" : "Ağac Əkicisi"}</h3>
      <div className="grid grid-cols-3 gap-3 my-6">
        {Array(9)
          .fill(0)
          .map((_, i) => (
            <button
              key={i}
              onClick={() => setTrees(trees + 1)}
              disabled={timeLeft === 0}
              className="p-6 bg-green-900/30 border border-green-500/40 text-4xl rounded hover:bg-green-800/50 active:scale-95 disabled:opacity-50"
            >
              🌳
            </button>
          ))}
      </div>
      <div className="text-3xl font-bold text-primary">{trees}</div>
      <div className="text-xl text-gray-400">{language === "en" ? "Time" : "Vaxt"}: {timeLeft}s</div>
    </div>
  );
}

function OceanCollector({ language, onComplete }: { language: string; onComplete: (score: number) => void }) {
  const [collected, setCollected] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          onComplete(collected * 14);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [collected, onComplete]);

  return (
    <div className="text-center space-y-6">
      <div className="text-6xl">🌊</div>
      <h3 className="text-2xl font-bold text-white">{language === "en" ? "Ocean Collector" : "Okean Toplayan"}</h3>
      <div className="space-y-2 my-6">
        {[1, 2, 3, 4].map(i => (
          <button
            key={i}
            onClick={() => setCollected(collected + 1)}
            disabled={timeLeft === 0}
            className="block w-full px-6 py-4 bg-blue-900/30 border border-blue-500/40 rounded font-bold text-2xl hover:bg-blue-800/50 active:scale-95 disabled:opacity-50"
          >
            🟠 🟠 🟠 {language === "en" ? "Collect" : "Toplayan"}
          </button>
        ))}
      </div>
      <div className="text-3xl font-bold text-primary">{collected}</div>
      <div className="text-xl text-gray-400">{language === "en" ? "Time" : "Vaxt"}: {timeLeft}s</div>
    </div>
  );
}

function EnergyMatcher({ language, onComplete }: { language: string; onComplete: (score: number) => void }) {
  const [matched, setMatched] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          onComplete(matched * 17);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [matched, onComplete]);

  const sources = [
    { left: "☀️", right: "🌞" },
    { left: "💨", right: "💨" },
    { left: "💧", right: "🌊" },
  ];

  return (
    <div className="text-center space-y-6">
      <div className="text-6xl">⚡</div>
      <h3 className="text-2xl font-bold text-white">{language === "en" ? "Energy Matcher" : "Enerji Eşləyicisi"}</h3>
      <div className="space-y-3 my-6">
        {sources.map((source, idx) => (
          <button
            key={idx}
            onClick={() => setMatched(matched + 1)}
            disabled={timeLeft === 0}
            className="block w-full px-6 py-4 bg-yellow-900/30 border border-yellow-500/40 rounded font-bold text-2xl hover:bg-yellow-800/50 active:scale-95 disabled:opacity-50"
          >
            {source.left} ← → {source.right}
          </button>
        ))}
      </div>
      <div className="text-3xl font-bold text-primary">{matched}</div>
      <div className="text-xl text-gray-400">{language === "en" ? "Time" : "Vaxt"}: {timeLeft}s</div>
    </div>
  );
}

export function InteractiveGames({ language = "en" }: { language?: "en" | "az" }) {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleGameComplete = (points: number) => {
    setScore(points);
    setShowResult(true);
  };

  const renderGame = () => {
    if (!selectedGame) return null;

    switch (selectedGame.id) {
      case "1":
        return <CarbonClicker language={language} onComplete={handleGameComplete} />;
      case "2":
        return <WaterLeakFixer language={language} onComplete={handleGameComplete} />;
      case "3":
        return <WasteSorter language={language} onComplete={handleGameComplete} />;
      case "4":
        return <TreePlanter language={language} onComplete={handleGameComplete} />;
      case "5":
        return <OceanCollector language={language} onComplete={handleGameComplete} />;
      case "6":
        return <EnergyMatcher language={language} onComplete={handleGameComplete} />;
      default:
        return null;
    }
  };

  if (selectedGame && showResult) {
    return (
      <FadeIn>
        <Card className="bg-gradient-to-br from-green-900/20 to-transparent border-green-400 max-w-2xl mx-auto">
          <CardContent className="p-12 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-3xl font-bold text-white mb-6">{language === "en" ? "Game Complete!" : "Oyun Bitti!"}</h3>
            <div className="text-5xl font-bold text-primary mb-4">+{score}</div>
            <p className="text-gray-400 mb-8">{language === "en" ? "points earned" : "xal qazandı"}</p>
            <Button
              onClick={() => {
                setSelectedGame(null);
                setShowResult(false);
              }}
              className="bg-primary text-black hover:bg-primary/90 px-8 py-3 text-lg"
            >
              {language === "en" ? "Back to Games" : "Oyunlara Qayıt"}
            </Button>
          </CardContent>
        </Card>
      </FadeIn>
    );
  }

  if (selectedGame && !showResult) {
    return (
      <FadeIn>
        <Card className="bg-gradient-to-br from-primary/20 to-transparent border-primary/40 max-w-3xl mx-auto">
          <CardContent className="p-12">{renderGame()}</CardContent>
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
                  onClick={() => {
                    setSelectedGame(game);
                    setShowResult(false);
                  }}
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
          <h3 className="text-lg font-bold text-white mb-3">💡 {language === "en" ? "How to Play" : "Necə Oynamaq"}</h3>
          <p className="text-gray-300">
            {language === "en"
              ? "Click on any game to start playing! Each game has a time limit. Complete actions to earn points. Try all 6 games to maximize your score!"
              : "Oynamağa başlamaq üçün hər oyuna klikləyin! Hər oyunun zaman limiti var. Xal qazanmaq üçün fəaliyyətləri tamamlayın!"}
          </p>
        </Card>
      </div>
    </FadeIn>
  );
}
