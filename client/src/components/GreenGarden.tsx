import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeIn } from "./FadeIn";
import { Leaf, Droplet, Zap, Recycle, Sprout } from "lucide-react";
import { GardenBuilder } from "./GardenBuilder";

interface EcoAction {
  id: string;
  name: string;
  points: number;
  icon: React.ReactNode;
  description: string;
  completed: boolean;
}

const ecoActions: EcoAction[] = [
  { id: "1", name: "Save Water", points: 50, icon: <Droplet className="w-5 h-5" />, description: "Take a 5-min shower", completed: false },
  { id: "2", name: "Save Energy", points: 40, icon: <Zap className="w-5 h-5" />, description: "Turn off lights", completed: false },
  { id: "3", name: "Recycle", points: 60, icon: <Recycle className="w-5 h-5" />, description: "Recycle today's waste", completed: false },
  { id: "4", name: "Plant Tree", points: 100, icon: <Sprout className="w-5 h-5" />, description: "Plant a tree", completed: false },
  { id: "5", name: "Reduce Plastic", points: 70, icon: <Leaf className="w-5 h-5" />, description: "Use reusable bags", completed: false }
];

export function GreenGarden({ language = "en" }: { language?: "en" | "az" }) {
  const [actions, setActions] = useState<EcoAction[]>(ecoActions);
  const [totalPoints, setTotalPoints] = useState(0);
  const [gardenLevel, setGardenLevel] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [gardenLevelForBuilder, setGardenLevelForBuilder] = useState(0);

  useEffect(() => {
    const points = actions.filter(a => a.completed).reduce((sum, a) => sum + a.points, 0);
    setTotalPoints(points);
    const completed = actions.filter(a => a.completed).length;
    setCompletedCount(completed);
    const newLevel = Math.floor(completed / 2);
    setGardenLevel(newLevel);
    setGardenLevelForBuilder(newLevel);
  }, [actions]);

  const toggleAction = (id: string) => {
    const updated = actions.map(a => 
      a.id === id ? { ...a, completed: !a.completed } : a
    );
    setActions(updated);
  };

  const gardenStages = [
    { level: 0, title: "Bare Ground", emoji: "🌱", size: "40px" },
    { level: 1, title: "Sprout", emoji: "🌿", size: "50px" },
    { level: 2, title: "Growing", emoji: "🌾", size: "60px" },
    { level: 3, title: "Blooming", emoji: "🌻", size: "70px" },
    { level: 4, title: "Garden", emoji: "🌺", size: "80px" },
    { level: 5, title: "Paradise", emoji: "🏵️", size: "90px" }
  ];

  const currentStage = gardenStages[Math.min(gardenLevel, gardenStages.length - 1)];

  return (
    <FadeIn>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            🌍 {language === "en" ? "Your Green Garden" : "Sizin Yaşıl Bağçanız"}
          </h2>
          <p className="text-gray-400 mb-6">
            {language === "en" 
              ? "Complete eco-actions to grow your virtual garden!" 
              : "Ekoloji əməliyyatlarını tamamlayaraq bağçanızı böyütün!"}
          </p>
        </div>

        {/* Garden Display */}
        <Card className="bg-gradient-to-b from-green-900/20 to-blue-900/20 border-primary/40 p-12 text-center">
          <CardContent className="p-0">
            <div className="relative h-64 flex flex-col items-center justify-center">
              {/* Animated Garden */}
              <div 
                className="transition-all duration-700 transform hover:scale-110"
                style={{ fontSize: currentStage.size }}
              >
                {currentStage.emoji}
              </div>
              
              <h3 className="text-2xl font-bold text-primary mt-6">
                {currentStage.title}
              </h3>
              
              <div className="flex gap-4 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{totalPoints}</div>
                  <div className="text-gray-400 text-sm">{language === "en" ? "Points" : "Xal"}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{completedCount}</div>
                  <div className="text-gray-400 text-sm">{language === "en" ? "Actions" : "Əməliyyatlar"}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{gardenLevel}</div>
                  <div className="text-gray-400 text-sm">{language === "en" ? "Level" : "Səviyyə"}</div>
                </div>
              </div>

              {/* Progress to next level */}
              <div className="w-64 mt-6">
                <div className="bg-white/10 rounded-full h-2 mb-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${(completedCount % 2) * 50}%` }}
                  />
                </div>
                <div className="text-xs text-gray-400">
                  {language === "en" ? `${completedCount % 2}/2 to next level` : `Sonrakı səviyyəyə ${completedCount % 2}/2`}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Eco Actions Grid */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-6">
            {language === "en" ? "Log Eco-Actions" : "Ekoloji Əməliyyatları Qeyd Et"}
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {actions.map((action) => (
              <button
                key={action.id}
                onClick={() => toggleAction(action.id)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  action.completed
                    ? "bg-primary/20 border-primary text-white"
                    : "bg-white/5 border-primary/30 text-gray-300 hover:border-primary/50"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`text-2xl ${action.completed ? "animate-bounce" : ""}`}>
                    {action.icon}
                  </div>
                  <div>
                    <div className="font-bold">{action.name}</div>
                    <div className="text-xs text-primary">+{action.points} pts</div>
                  </div>
                </div>
                <div className="text-sm text-gray-400">{action.description}</div>
                {action.completed && (
                  <div className="mt-2 text-xs text-primary font-bold">✓ Completed</div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Garden Tips */}
        <Card className="bg-primary/10 border-primary/40">
          <CardContent className="p-6">
            <h4 className="text-lg font-bold text-primary mb-3">💡 Eco Tips</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• {language === "en" ? "5-min showers save 12,500 gallons yearly" : "5 dəqiqəlik duş illik 12,500 qallon qənaət edir"}</li>
              <li>• {language === "en" ? "LED bulbs use 75% less energy" : "LED lampaları 75% az enerji istifadə edir"}</li>
              <li>• {language === "en" ? "Recycling saves 2.5 tons of CO2/year" : "Geri dönüşdür hər il 2.5 ton CO2 qənaət edir"}</li>
              <li>• {language === "en" ? "One tree absorbs 20kg CO2 yearly" : "Bir ağac hər il 20kg CO2 udur"}</li>
            </ul>
          </CardContent>
        </Card>

        {/* Seasonal Challenges */}
        <Card className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border-primary/40">
          <CardContent className="p-6">
            <h4 className="text-lg font-bold text-primary mb-4">🏆 {language === "en" ? "Seasonal Challenge" : "Fəsli Çətinlik"}</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-white">{language === "en" ? "Eco Warrior" : "Ekoloji Əsgər"}</div>
                  <div className="text-sm text-gray-400">{language === "en" ? "Complete 10 actions" : "10 əməliyyat tamamla"}</div>
                </div>
                <div className="text-3xl">🥇</div>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${(completedCount / 10) * 100}%` }}
                />
              </div>
              <div className="text-xs text-gray-400">
                {language === "en" ? `${completedCount}/10 completed` : `${completedCount}/10 tamamlandı`}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Garden Builder Section */}
        {gardenLevelForBuilder > 0 && (
          <div className="border-t border-primary/20 pt-12 mt-12">
            <GardenBuilder language={language} gardenLevel={gardenLevelForBuilder} />
          </div>
        )}
      </div>
    </FadeIn>
  );
}
