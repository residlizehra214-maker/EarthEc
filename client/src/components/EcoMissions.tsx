import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Circle } from "lucide-react";
import { FadeIn } from "./FadeIn";

interface Mission {
  id: string;
  title: string;
  titleAZ: string;
  description: string;
  descriptionAZ: string;
  points: number;
  difficulty: "easy" | "medium" | "hard";
  completed: boolean;
  badge: string;
}

const missions: Mission[] = [
  { id: "1", title: "Recycle Today", titleAZ: "Bugün Geri Dönüşdür", description: "Sort and recycle 1 plastic bottle", descriptionAZ: "1 plastik butelkəni sırala və geri dönüşdür", points: 25, difficulty: "easy", completed: false, badge: "♻️" },
  { id: "2", title: "Water Saver", titleAZ: "Su Qənaətçisi", description: "Take a 5-minute shower", descriptionAZ: "5 dəqiqəlik duş al", points: 30, difficulty: "easy", completed: false, badge: "💧" },
  { id: "3", title: "Car-Free Day", titleAZ: "Maşınsız Gün", description: "Walk, bike, or use transit today", descriptionAZ: "Bugün yürü, velosiped sür və ya nəqliyyatdan istifadə et", points: 50, difficulty: "medium", completed: false, badge: "🚴" },
  { id: "4", title: "Plant a Tree", titleAZ: "Ağac Əkit", description: "Plant one tree this week", descriptionAZ: "Bu həftə bir ağac əkit", points: 100, difficulty: "hard", completed: false, badge: "🌱" },
  { id: "5", title: "Zero Waste Meal", titleAZ: "Sıfır Tullantı Yeməyi", description: "Eat one meal with zero packaging", descriptionAZ: "Qablaşmasız bir yeməyi iç", points: 40, difficulty: "medium", completed: false, badge: "🍎" },
  { id: "6", title: "Energy Saver", titleAZ: "Enerji Qənaətçisi", description: "Use renewable energy for a day", descriptionAZ: "Bir gün yeniləndirici enerji istifadə et", points: 35, difficulty: "medium", completed: false, badge: "⚡" }
];

export function EcoMissions({ language = "en" }: { language?: "en" | "az" }) {
  const [userMissions, setUserMissions] = useState<Mission[]>(missions);
  const [totalPoints, setTotalPoints] = useState(0);

  useEffect(() => {
    const points = userMissions.filter(m => m.completed).reduce((sum, m) => sum + m.points, 0);
    setTotalPoints(points);
    localStorage.setItem("missionProgress", JSON.stringify(userMissions));
  }, [userMissions]);

  const toggleMission = (id: string) => {
    setUserMissions(userMissions.map(m => 
      m.id === id ? { ...m, completed: !m.completed } : m
    ));
  };

  const completed = userMissions.filter(m => m.completed).length;
  const getDifficultyColor = (difficulty: string) => {
    return difficulty === "easy" ? "text-green-400" : difficulty === "medium" ? "text-yellow-400" : "text-red-400";
  };

  return (
    <FadeIn>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-4">
          🎯 {language === "en" ? "Daily/Weekly Eco Missions" : "Günlük/Həftəlik Ekoloji Missiyaları"}
        </h2>
        
        <div className="flex justify-between mb-6">
          <div>
            <div className="text-3xl font-bold text-primary">{totalPoints}</div>
            <div className="text-gray-400">{language === "en" ? "Points Earned" : "Qazanılan Xallar"}</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">{completed}/{userMissions.length}</div>
            <div className="text-gray-400">{language === "en" ? "Completed" : "Tamamlandı"}</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {userMissions.map(mission => (
            <Card key={mission.id} className="bg-[#111] border-primary/40 hover:border-primary/60 transition-all cursor-pointer">
              <CardContent className="p-4">
                <button
                  onClick={() => toggleMission(mission.id)}
                  className="w-full text-left"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      {mission.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">{mission.badge}</span>
                        <h3 className={`font-bold text-lg ${mission.completed ? "line-through text-gray-500" : "text-white"}`}>
                          {language === "en" ? mission.title : mission.titleAZ}
                        </h3>
                        <span className={`text-xs px-2 py-1 rounded ${getDifficultyColor(mission.difficulty)} bg-white/10`}>
                          {language === "en" ? mission.difficulty : mission.difficulty === "easy" ? "Asan" : mission.difficulty === "medium" ? "Orta" : "Çətin"}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mb-2">{language === "en" ? mission.description : mission.descriptionAZ}</p>
                      <div className="text-primary font-bold">+{mission.points} pts</div>
                    </div>
                  </div>
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </FadeIn>
  );
}
