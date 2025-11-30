import { FadeIn } from "./FadeIn";
import { useRewards } from "@/context/RewardsContext";
import { Gift, Sparkles, TrendingUp } from "lucide-react";
import { useState } from "react";

export function RewardsSection({ language = "az" }: { language?: "az" | "en" }) {
  const { points, rewards, totalRewards } = useRewards();
  const isEn = language === "en";
  const [hoveredReward, setHoveredReward] = useState<string | null>(null);

  const nextRewardPoints = rewards
    .filter(r => !r.earned)
    .map(r => r.points)
    .sort((a, b) => a - b)[0] || null;
  
  const pointsUntilNext = nextRewardPoints ? Math.max(0, nextRewardPoints - points) : 0;

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display animate-in fade-in slide-in-from-top-4 duration-700">
              {isEn ? "Rewards & Achievements" : "Mükafatlar & Nailiyyətlər"} <span className="text-primary">🏆</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              {isEn ? "Collect points through activities and unlock exclusive rewards" : "Fəaliyyətlər vasitəsilə xal toplayın və eksklüziv mükafatları açın"}
            </p>
          </div>
        </FadeIn>

        {/* Points Overview */}
        <FadeIn delay={0.1}>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {/* Current Points */}
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border-2 border-primary/30 p-8 hover:border-primary/60 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,127,0.3)]">
              <div className="flex items-center justify-between mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
                <div className="text-4xl animate-bounce">✨</div>
              </div>
              <p className="text-gray-400 text-sm mb-2">{isEn ? "Current Points" : "Cari Xallar"}</p>
              <p className="text-5xl font-bold text-primary font-display">{points}</p>
            </div>

            {/* Unlocked Rewards */}
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border-2 border-primary/30 p-8 hover:border-primary/60 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,127,0.3)]">
              <div className="flex items-center justify-between mb-4">
                <Gift className="w-8 h-8 text-primary" />
                <div className="text-4xl animate-pulse">🎁</div>
              </div>
              <p className="text-gray-400 text-sm mb-2">{isEn ? "Unlocked Rewards" : "Açılmış Mükafatlar"}</p>
              <p className="text-5xl font-bold text-primary font-display">{totalRewards}/6</p>
            </div>

            {/* Next Milestone */}
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border-2 border-primary/30 p-8 hover:border-primary/60 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,127,0.3)]">
              <div className="flex items-center justify-between mb-4">
                <TrendingUp className="w-8 h-8 text-primary" />
                <div className="text-4xl animate-bounce" style={{ animationDelay: "0.2s" }}>📈</div>
              </div>
              <p className="text-gray-400 text-sm mb-2">{isEn ? "Points to Next Reward" : "Sonrakı Mükafata Qalır"}</p>
              <p className="text-5xl font-bold text-primary font-display">{pointsUntilNext}</p>
            </div>
          </div>
        </FadeIn>

        {/* Rewards Grid */}
        <FadeIn delay={0.2}>
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <span className="text-primary">🌟</span>
              {isEn ? "Achievement Badges" : "Nailiyyət Nişanları"}
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {rewards.map((reward, idx) => (
                <div
                  key={reward.id}
                  onMouseEnter={() => setHoveredReward(reward.id)}
                  onMouseLeave={() => setHoveredReward(null)}
                  className="relative group cursor-pointer"
                  style={{
                    animation: reward.earned
                      ? `fadeInUp 0.6s ease-out ${idx * 0.1}s both`
                      : `fadeInUp 0.6s ease-out ${idx * 0.1}s both`,
                  }}
                  data-testid={`reward-${reward.id}`}
                >
                  <div
                    className={`relative rounded-2xl border-2 p-8 transition-all duration-300 transform ${
                      reward.earned
                        ? "bg-gradient-to-br from-primary/30 to-primary/10 border-primary/60 shadow-[0_0_30px_rgba(0,255,127,0.3)] group-hover:scale-110 group-hover:shadow-[0_0_50px_rgba(0,255,127,0.6)]"
                        : "bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/50 opacity-60 group-hover:opacity-80"
                    }`}
                  >
                    {reward.earned && (
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-black font-bold text-xs animate-bounce">
                        ✓
                      </div>
                    )}

                    <div className="text-6xl mb-4 transform transition-transform duration-300 group-hover:scale-125">
                      {reward.icon}
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">
                      {isEn ? reward.nameEn : reward.name}
                    </h4>
                    <p className="text-primary font-semibold mb-3">{reward.points} {isEn ? "points" : "xal"}</p>
                    <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-primary to-green-400 h-full transition-all duration-500"
                        style={{ width: `${Math.min(100, (points / reward.points) * 100)}%` }}
                      />
                    </div>
                    {!reward.earned && (
                      <p className="text-gray-400 text-sm mt-3">
                        {isEn ? `${reward.points - points} more points` : `${reward.points - points} daha çox xal`}
                      </p>
                    )}
                  </div>

                  {/* Hover tooltip */}
                  {hoveredReward === reward.id && reward.earned && (
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-primary text-black px-4 py-2 rounded-lg whitespace-nowrap font-bold text-sm animate-in fade-in slide-in-from-bottom-2 duration-200">
                      {isEn ? "Unlocked!" : "Açıldı!"}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Progress Section */}
        <FadeIn delay={0.3}>
          <div className="bg-gradient-to-r from-primary/20 to-primary/5 rounded-2xl border-2 border-primary/30 p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-50" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-4">{isEn ? "Your Journey" : "Sənindir Yolculuğu"}</h3>
              <div className="flex items-center justify-between mb-4">
                <div className="space-y-2">
                  <p className="text-gray-300">
                    {isEn 
                      ? `You've earned ${points} points so far!`
                      : `Şimdiyə qədər ${points} xal qazandınız!`
                    }
                  </p>
                  <p className="text-primary font-semibold">
                    {totalRewards === 6
                      ? isEn
                        ? "🎉 Amazing! You've unlocked all rewards!"
                        : "🎉 Əla! Bütün mükafatları açmısınız!"
                      : isEn
                        ? `${6 - totalRewards} more rewards to unlock`
                        : `Açılacaq ${6 - totalRewards} mükafat daha`
                    }
                  </p>
                </div>
              </div>
              <div className="w-full h-3 bg-gray-700/50 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-primary via-green-400 to-primary h-full transition-all duration-700 animate-pulse"
                  style={{ width: `${Math.min(100, (totalRewards / 6) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Prize Shop */}
        <FadeIn delay={0.4}>
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <span className="text-primary">🎁</span>
              {isEn ? "Prize Shop" : "Mükafat Mağazası"}
            </h3>
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-xl border-2 border-primary/50 p-6 text-center hover:border-primary transition-all">
                <div className="text-5xl mb-4">🌍</div>
                <p className="font-bold text-white mb-2">{isEn ? "Carbon Credits" : "Karbon Kreditləri"}</p>
                <p className="text-primary text-sm font-bold">300 {isEn ? "points" : "xal"}</p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-xl border-2 border-primary/50 p-6 text-center hover:border-primary transition-all">
                <div className="text-5xl mb-4">🌳</div>
                <p className="font-bold text-white mb-2">{isEn ? "Plant a Tree" : "Ağac Ekin"}</p>
                <p className="text-primary text-sm font-bold">500 {isEn ? "points" : "xal"}</p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-xl border-2 border-primary/50 p-6 text-center hover:border-primary transition-all">
                <div className="text-5xl mb-4">♻️</div>
                <p className="font-bold text-white mb-2">{isEn ? "Recycling Program" : "Təkrar Emal Proqramı"}</p>
                <p className="text-primary text-sm font-bold">750 {isEn ? "points" : "xal"}</p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-xl border-2 border-primary/50 p-6 text-center hover:border-primary transition-all">
                <div className="text-5xl mb-4">☀️</div>
                <p className="font-bold text-white mb-2">{isEn ? "Solar Panel" : "Günəş Paneli"}</p>
                <p className="text-primary text-sm font-bold">1000 {isEn ? "points" : "xal"}</p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Call to Action */}
        <FadeIn delay={0.5}>
          <div className="text-center p-8 bg-gradient-to-r from-primary/20 to-transparent rounded-2xl border-2 border-primary/30">
            <p className="text-gray-300 mb-6 text-lg">
              {isEn
                ? "Earn points through daily challenges, memory games, and eco activities to unlock exclusive rewards and prizes!"
                : "Günlük çətinliklər, yaddaş oyunları və eko fəaliyyətlər vasitəsilə xal qazanın və eksklüziv mükafatları açın!"
              }
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a href="#daily-challenges" className="bg-primary text-black hover:bg-primary/90 text-lg px-8 py-3 rounded-full font-bold transition-all hover:scale-105">
                {isEn ? "View Daily Challenges →" : "Günlük Çətinlikləri Görmə →"}
              </a>
              <a href="#games" className="bg-primary/20 border-2 border-primary text-white hover:bg-primary/40 text-lg px-8 py-3 rounded-full font-bold transition-all hover:scale-105">
                {isEn ? "Play Games & Win →" : "Oyunları Oyna →"}
              </a>
            </div>
          </div>
        </FadeIn>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
