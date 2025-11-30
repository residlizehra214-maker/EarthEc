import { FadeIn } from "./FadeIn";
import { useRewards } from "@/context/RewardsContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Zap, Trophy, Calendar } from "lucide-react";

export function DailyChallengesSection({ language = "az" }: { language?: "az" | "en" }) {
  const { dailyChallenges, completeDailyChallenge, canClaimDailyChallenge, points } = useRewards();
  const isEn = language === "en";

  const completedToday = dailyChallenges.filter(c => c.completed).length;
  const totalPoints = dailyChallenges.reduce((acc, c) => acc + (c.completed ? c.pointsReward : 0), 0);

  return (
    <section id="daily-challenges" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="container mx-auto px-4 relative z-10">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
              {isEn ? "Daily " : "Günlük "}<span className="text-primary">{isEn ? "Challenges" : "Çətinliklər"}</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              {isEn ? "Complete challenges to earn bonus points every day" : "Hər gün mükafat xalları qazanmaq üçün çətinlikləri tamamlayın"}
            </p>
          </div>
        </FadeIn>

        {/* Daily Summary */}
        <FadeIn delay={0.1}>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border-2 border-primary/30 p-6 hover:border-primary/60 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center justify-between mb-3">
                <Calendar className="w-6 h-6 text-primary" />
                <span className="text-2xl">📅</span>
              </div>
              <p className="text-gray-400 text-sm mb-2">{isEn ? "Completed Today" : "Bugün Tamamlanan"}</p>
              <p className="text-4xl font-bold text-primary font-display">{completedToday}/{dailyChallenges.length}</p>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border-2 border-primary/30 p-6 hover:border-primary/60 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center justify-between mb-3">
                <Zap className="w-6 h-6 text-primary" />
                <span className="text-2xl">⚡</span>
              </div>
              <p className="text-gray-400 text-sm mb-2">{isEn ? "Bonus Points Today" : "Bugünkü Bonus Xalları"}</p>
              <p className="text-4xl font-bold text-primary font-display">+{totalPoints}</p>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border-2 border-primary/30 p-6 hover:border-primary/60 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center justify-between mb-3">
                <Trophy className="w-6 h-6 text-primary" />
                <span className="text-2xl">🏆</span>
              </div>
              <p className="text-gray-400 text-sm mb-2">{isEn ? "Total Points" : "Ümumi Xallar"}</p>
              <p className="text-4xl font-bold text-primary font-display">{points}</p>
            </div>
          </div>
        </FadeIn>

        {/* Challenges Grid */}
        <FadeIn delay={0.2}>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {dailyChallenges.map((challenge, idx) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                data-testid={`challenge-${challenge.id}`}
              >
                <Card className={`relative overflow-hidden group cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                  challenge.completed
                    ? "bg-gradient-to-br from-primary/20 to-primary/10 border-primary/60 shadow-[0_0_30px_rgba(0,255,127,0.3)]"
                    : "bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/50 hover:border-primary/30"
                } border-2 p-6`}>
                  
                  {challenge.completed && (
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-black font-bold text-xs animate-bounce">
                      ✓
                    </div>
                  )}

                  <div className="text-5xl mb-4">{challenge.icon}</div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">
                    {isEn ? challenge.nameEn : challenge.nameAz}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-4">
                    {isEn ? challenge.descriptionEn : challenge.descriptionAz}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="inline-block bg-primary/30 text-primary px-3 py-1 rounded-full text-sm font-bold">
                      +{challenge.pointsReward} {isEn ? "points" : "xal"}
                    </span>
                    
                    {!challenge.completed && (
                      <Button
                        onClick={() => completeDailyChallenge(challenge.id)}
                        className="bg-primary text-black hover:bg-primary/90 font-bold px-4 py-2 rounded-lg text-sm transition-all hover:scale-105"
                        data-testid={`claim-${challenge.id}`}
                      >
                        {isEn ? "Claim" : "Almaq"}
                      </Button>
                    )}
                    
                    {challenge.completed && (
                      <span className="text-primary font-bold text-sm">
                        {isEn ? "Claimed ✓" : "Alındı ✓"}
                      </span>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </FadeIn>

        {/* Streak Bonus */}
        <FadeIn delay={0.3}>
          <div className="mt-16 text-center p-8 bg-gradient-to-r from-primary/20 to-primary/5 rounded-2xl border-2 border-primary/30">
            <p className="text-gray-300 mb-4">
              {isEn 
                ? "Complete all daily challenges to unlock bonus streaks and special rewards!" 
                : "Bütün günlük çətinlikləri tamamlayıb bonus sətirlər və xüsusi mükafatları açın!"
              }
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              {completedToday === dailyChallenges.length && (
                <span className="inline-block bg-primary text-black px-6 py-2 rounded-full font-bold text-sm animate-pulse">
                  🔥 {isEn ? "Perfect Day!" : "Mükəmməl Gün!"} +50 {isEn ? "bonus points" : "bonus xal"}
                </span>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
