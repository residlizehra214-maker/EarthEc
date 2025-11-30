import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Medal } from "lucide-react";
import { FadeIn } from "./FadeIn";

interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
  actions: number;
  badge: string;
  achievement: string;
}

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "Eco Warrior", points: 5240, actions: 52, badge: "🥇", achievement: "Planet Protector" },
  { rank: 2, name: "Green Guardian", points: 4890, actions: 48, badge: "🥈", achievement: "Climate Champion" },
  { rank: 3, name: "Nature Lover", points: 4450, actions: 44, badge: "🥉", achievement: "Sustainability Star" },
  { rank: 4, name: "You (Player)", points: 2150, actions: 21, badge: "🌿", achievement: "Rising Hero" },
  { rank: 5, name: "Carbon Cutter", points: 2100, actions: 21, badge: "💚", achievement: "Action Taker" },
  { rank: 6, name: "Water Saver", points: 1950, actions: 19, badge: "💧", achievement: "Eco Enthusiast" },
];

export function EcoLeaderboard({ language = "en" }: { language?: "en" | "az" }) {
  const [leaderboard, setLeaderboard] = useState(mockLeaderboard);

  return (
    <FadeIn>
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8">
          🏆 {language === "en" ? "Eco Leaderboard" : "Ekoloji Lidər Listi"}
        </h2>

        <Card className="bg-[#111] border-primary/40 overflow-hidden">
          <CardContent className="p-0">
            <div className="space-y-2">
              {leaderboard.map((entry, idx) => (
                <div
                  key={entry.rank}
                  className={`flex items-center gap-4 p-4 border-b border-white/5 transition-all ${
                    entry.rank <= 3 ? "bg-primary/5 border-primary/20" : idx === 3 ? "bg-primary/20 border-primary/40" : ""
                  }`}
                >
                  {/* Rank */}
                  <div className="w-12 text-center">
                    <div className="flex items-center justify-center gap-1">
                      {entry.rank === 1 && <Trophy className="w-5 h-5 text-yellow-400" />}
                      {entry.rank === 2 && <Medal className="w-5 h-5 text-gray-400" />}
                      {entry.rank === 3 && <Medal className="w-5 h-5 text-orange-400" />}
                      <span className={`font-bold text-lg ${entry.rank <= 3 ? "text-primary" : "text-gray-400"}`}>
                        #{entry.rank}
                      </span>
                    </div>
                  </div>

                  {/* Badge & Name */}
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-2xl">{entry.badge}</span>
                    <div>
                      <div className="font-bold text-white">{entry.name}</div>
                      <div className="text-xs text-gray-400">{entry.achievement}</div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="text-right">
                    <div className="font-bold text-primary text-lg">{entry.points}</div>
                    <div className="text-xs text-gray-400">{entry.actions} {language === "en" ? "actions" : "fəaliyyət"}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 bg-primary/10 border border-primary/40 rounded-lg p-6">
          <h3 className="font-bold text-white mb-3">🎖️ {language === "en" ? "Achievements Unlocked" : "Əldə Edilən Nailiyyətlər"}</h3>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-white/5 rounded-full px-3 py-1">
              <span>🌿</span>
              <span className="text-sm">{language === "en" ? "Eco Starter" : "Eko Başlayanı"}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 rounded-full px-3 py-1">
              <span>♻️</span>
              <span className="text-sm">{language === "en" ? "Recycler" : "Geri Dönüşdürücü"}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 rounded-full px-3 py-1">
              <span>💧</span>
              <span className="text-sm">{language === "en" ? "Water Guardian" : "Su Mühafizçisi"}</span>
            </div>
            <div className="flex items-center gap-2 bg-primary/20 rounded-full px-3 py-1 border border-primary/40">
              <span>🌍</span>
              <span className="text-sm text-primary font-bold">{language === "en" ? "Rising Hero" : "Yüksələn Qəhrəman"}</span>
            </div>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
