import React, { createContext, useState, useContext, useEffect } from "react";

interface Reward {
  id: string;
  name: string;
  nameEn: string;
  points: number;
  icon: string;
  earned: boolean;
  description: string;
  descriptionEn: string;
}

interface DailyChallenge {
  id: string;
  nameAz: string;
  nameEn: string;
  descriptionAz: string;
  descriptionEn: string;
  pointsReward: number;
  completed: boolean;
  icon: string;
}

interface RewardsContextType {
  points: number;
  addPoints: (amount: number) => void;
  rewards: Reward[];
  unlockedRewards: string[];
  totalRewards: number;
  dailyChallenges: DailyChallenge[];
  completeDailyChallenge: (id: string) => void;
  canClaimDailyChallenge: (id: string) => boolean;
}

const RewardsContext = createContext<RewardsContextType | undefined>(undefined);

export function RewardsProvider({ children }: { children: React.ReactNode }) {
  const [points, setPoints] = useState(0);
  const [unlockedRewards, setUnlockedRewards] = useState<string[]>([]);
  const [completedChallenges, setCompletedChallenges] = useState<string[]>([]);
  const [lastChallengeResetDate, setLastChallengeResetDate] = useState<string>(new Date().toDateString());

  // Reset challenges daily
  useEffect(() => {
    const today = new Date().toDateString();
    if (today !== lastChallengeResetDate) {
      setCompletedChallenges([]);
      setLastChallengeResetDate(today);
    }
  }, []);

  const rewards: Reward[] = [
    { id: "pens-notebooks", name: "Qələmlər & Dəftərlər", nameEn: "Pens & Notebooks", points: 100, icon: "📓", earned: points >= 100, description: "EarthEc qələm seti və təbii dəftər", descriptionEn: "EarthEc pen set & notebook" },
    { id: "logo-items", name: "Logo Əşyaları", nameEn: "Logo Items", points: 300, icon: "🎁", earned: points >= 300, description: "EarthEc logo çantası və stickers", descriptionEn: "EarthEc logo bag & stickers" },
    { id: "eco-bracelet", name: "Eko Bilək Döngüsü", nameEn: "EarthEc Bracelet", points: 500, icon: "💚", earned: points >= 500, description: "EarthEc bilək döngüsü", descriptionEn: "EarthEc eco bracelet" },
    { id: "exclusive-tshirt", name: "EarthEc T-Shirt", nameEn: "EarthEc T-Shirt", points: 750, icon: "👕", earned: points >= 750, description: "Eksklüziv EarthEc T-Shirt", descriptionEn: "Exclusive EarthEc T-Shirt" },
    { id: "eco-jacket", name: "Eko Jaketi", nameEn: "EarthEc Jacket", points: 1000, icon: "🧥", earned: points >= 1000, description: "Davamlı EarthEc jaketi", descriptionEn: "Sustainable EarthEc jacket" },
    { id: "ultimate-bundle", name: "Ultimate Paket", nameEn: "Ultimate Bundle", points: 1500, icon: "🏆", earned: points >= 1500, description: "Bütün EarthEc məhsulları", descriptionEn: "All EarthEc merchandise bundle" },
  ];

  const dailyChallenges: DailyChallenge[] = [
    { id: "challenge-1", nameAz: "Eko Kartını Hesablayın", nameEn: "Calculate Your Eco Score", descriptionAz: "Karbon kalkulyatorundan istifadə edin", descriptionEn: "Use the carbon calculator", pointsReward: 30, completed: completedChallenges.includes("challenge-1"), icon: "📊" },
    { id: "challenge-2", nameAz: "Yaddaş Oyununu Oynayın", nameEn: "Play Memory Game", descriptionAz: "3 dəfə uğur qazanın", descriptionEn: "Win 3 times", pointsReward: 50, completed: completedChallenges.includes("challenge-2"), icon: "🎮" },
    { id: "challenge-3", nameAz: "Ekoloji Quizi Tamamlayın", nameEn: "Complete Ecology Quiz", descriptionAz: "Biliklərini test et", descriptionEn: "Test your knowledge", pointsReward: 40, completed: completedChallenges.includes("challenge-3"), icon: "📚" },
    { id: "challenge-4", nameAz: "Səhər Aktivitəsi", nameEn: "Morning Activity", descriptionAz: "Sabahda 5 dəqiqə gəzmə gedən", descriptionEn: "Take a 5-minute eco walk", pointsReward: 20, completed: completedChallenges.includes("challenge-4"), icon: "🚴" },
  ];

  const addPoints = (amount: number) => {
    setPoints(prev => prev + amount);
    rewards.forEach(reward => {
      if (points + amount >= reward.points && !unlockedRewards.includes(reward.id)) {
        setUnlockedRewards(prev => [...prev, reward.id]);
      }
    });
  };

  const completeDailyChallenge = (id: string) => {
    if (!completedChallenges.includes(id)) {
      setCompletedChallenges(prev => [...prev, id]);
      const challenge = dailyChallenges.find(c => c.id === id);
      if (challenge) {
        addPoints(challenge.pointsReward);
      }
    }
  };

  const canClaimDailyChallenge = (id: string) => {
    return !completedChallenges.includes(id);
  };

  const totalRewards = rewards.filter(r => r.earned).length;

  return (
    <RewardsContext.Provider value={{ points, addPoints, rewards, unlockedRewards, totalRewards, dailyChallenges, completeDailyChallenge, canClaimDailyChallenge }}>
      {children}
    </RewardsContext.Provider>
  );
}

export function useRewards() {
  const context = useContext(RewardsContext);
  if (!context) {
    throw new Error("useRewards must be used within RewardsProvider");
  }
  return context;
}
