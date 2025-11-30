import { useState, useEffect, createElement } from "react";
import { FadeIn } from "./FadeIn";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TreeDeciduous, Droplets, Sun, Wind, Recycle, Leaf, Fish, Mountain, Flower, Droplet } from "lucide-react";
import { motion } from "framer-motion";
import { useRewards } from "@/context/RewardsContext";
import { EcoTrivia } from "./EcoTrivia";
import { CarbonChallenge } from "./CarbonChallenge";
import { RecyclingSorter } from "./RecyclingSorter";
import { EcoClicker } from "./EcoClicker";
import { EarthDefense } from "./EarthDefense";
import { EnergySaver } from "./EnergySaver";
import { WaterConserver } from "./WaterConserver";
import { EcoSpeedTyping } from "./EcoSpeedTyping";

const ICON_PAIRS = [
  { Icon: TreeDeciduous, emoji: "🌳", label: "Ağac", color: "text-green-500" },
  { Icon: Droplets, emoji: "💧", label: "Su", color: "text-blue-500" },
  { Icon: Sun, emoji: "☀️", label: "Günəş", color: "text-yellow-500" },
  { Icon: Wind, emoji: "🌬️", label: "Küləyəsi", color: "text-cyan-400" },
  { Icon: Recycle, emoji: "♻️", label: "Təkrar Emal", color: "text-emerald-500" },
  { Icon: Leaf, emoji: "🍃", label: "Yarpaq", color: "text-lime-500" },
];

type CardType = {
  id: number;
  emoji: string;
  label: string;
  Icon: any;
  color: string;
  isFlipped: boolean;
  isMatched: boolean;
};

export function GamesSection({ language = "az" }: { language?: "az" | "en" }) {
  const isEn = language === "en";
  const { addPoints } = useRewards();
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matches, setMatches] = useState(0);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [pointsEarned, setPointsEarned] = useState(0);
  const [gamesWon, setGamesWon] = useState(0);
  const [activeGame, setActiveGame] = useState<"memory" | "trivia" | "carbon" | "recycling" | "clicker" | "defense" | "energy" | "water" | "typing">("memory");

  const shuffleCards = () => {
    // Select 6 random icon pairs
    const selectedIcons = [...ICON_PAIRS].sort(() => Math.random() - 0.5).slice(0, 6);

    // Create pairs
    const pairs = [...selectedIcons, ...selectedIcons];

    const shuffled = pairs
      .map((item, i) => ({ item, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map((pair, index) => ({
        id: index,
        emoji: pair.item.emoji,
        label: pair.item.label,
        Icon: pair.item.Icon,
        color: pair.item.color,
        isFlipped: false,
        isMatched: false
      }));

    setCards(shuffled);
    setFlippedCards([]);
    setMatches(0);
    setMoves(0);
    setGameWon(false);
    setPointsEarned(0);
  };

  useEffect(() => {
    shuffleCards();
  }, []);

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;

      if (cards[first].label === cards[second].label) {
        // Match
        setTimeout(() => {
          const matchedCards = [...newCards];
          matchedCards[first].isMatched = true;
          matchedCards[second].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);
          setMatches(m => m + 1);

          if (matches + 1 === 6) {
            const pointsForGame = Math.max(10, 100 - (moves * 5));
            setPointsEarned(pointsForGame);
            addPoints(pointsForGame);
            setGameWon(true);
            setGamesWon(g => g + 1);
          }
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          const resetCards = [...newCards];
          resetCards[first].isFlipped = false;
          resetCards[second].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <section id="games" className="py-24 bg-[#050505] border-t border-white/5 relative overflow-hidden">
       {/* Background Elements */}
       <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">{language === "en" ? "Eco " : "Ekoloji "}<span className="text-primary">{language === "en" ? "Games" : "Oyunlar"}</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              {language === "en" ? "Sharpen your memory and earn points by matching nature symbols!" : "Yaddaşınızı gücləndirin və təbiət simvollarını tapın!"}
            </p>
          </div>
        </FadeIn>

        <div className="max-w-6xl mx-auto">
          {/* Game Tabs */}
          <div className="mb-8 flex flex-wrap gap-3 justify-center">
            {[
              { id: "memory", label: isEn ? "Memory" : "Yaddaş", emoji: "🧩" },
              { id: "trivia", label: isEn ? "Trivia" : "Trivia", emoji: "🧠" },
              { id: "carbon", label: isEn ? "Carbon" : "Karbon", emoji: "🌍" },
              { id: "recycling", label: isEn ? "Sorting" : "Sıralama", emoji: "♻️" },
              { id: "clicker", label: isEn ? "Clicker" : "Tıqlama", emoji: "🌱" },
              { id: "defense", label: isEn ? "Defense" : "Müdafiə", emoji: "🛡️" },
              { id: "energy", label: isEn ? "Energy" : "Enerji", emoji: "⚡" },
              { id: "water", label: isEn ? "Water" : "Su", emoji: "💧" },
              { id: "typing", label: isEn ? "Typing" : "Yazı", emoji: "⌨️" }
            ].map((game) => (
              <button
                key={game.id}
                onClick={() => setActiveGame(game.id as any)}
                className={`px-6 py-3 rounded-lg font-bold transition-all ${
                  activeGame === game.id
                    ? "bg-primary text-black shadow-[0_0_20px_rgba(0,255,127,0.4)]"
                    : "bg-gray-800 text-white hover:bg-gray-700 border border-gray-700"
                }`}
                data-testid={`game-tab-${game.id}`}
              >
                {game.emoji} {game.label}
              </button>
            ))}
          </div>

          {/* Game Content */}
          {activeGame === "memory" && (
            <>
              <div className="flex justify-between items-center mb-6 text-white bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="text-xl font-bold">{language === "en" ? "Moves" : "Həmlələr"}: <span className="text-primary">{moves}</span> | {language === "en" ? "Games Won" : "Qazanılan Oyunlar"}: <span className="text-primary">{gamesWon}</span></div>
                <Button onClick={shuffleCards} variant="outline" className="hover:bg-primary hover:text-black border-primary/50 text-primary">
                  {language === "en" ? "New Game" : "Yenidən Başla"}
                </Button>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
            {cards.map((card) => (
              <motion.div
                key={card.id}
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                className="aspect-square cursor-pointer perspective-1000"
                onClick={() => handleCardClick(card.id)}
              >
                <div 
                  className="relative w-full h-full transition-all duration-500"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: card.isFlipped || card.isMatched ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                >
                  {/* Front */}
                  <div 
                    className="absolute inset-0 bg-[#1a1a1a] border-2 border-white/10 rounded-xl flex items-center justify-center shadow-lg group hover:border-primary/50 flex-col gap-2"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <Leaf className="w-6 h-6 text-white/20 group-hover:text-primary/50 transition-colors" />
                    <span className="text-xs text-white/30 group-hover:text-primary/50 transition-colors">?</span>
                  </div>

                  {/* Back */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary rounded-xl flex flex-col items-center justify-center shadow-[0_0_15px_rgba(0,255,127,0.3)] gap-2"
                    style={{ 
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                  >
                    {card.Icon && createElement(card.Icon, { className: `w-8 h-8 ${card.color}`, strokeWidth: 2.5 })}
                    <span className="text-4xl">{card.emoji}</span>
                    <span className="text-xs text-primary font-bold text-center px-2 leading-tight">{card.label}</span>
                  </div>
                </div>
              </motion.div>
            ))}
              </div>
            </>
          )}

          {activeGame === "trivia" && <EcoTrivia language={language} />}
          {activeGame === "carbon" && <CarbonChallenge language={language} />}
          {activeGame === "recycling" && <RecyclingSorter language={language} />}
          {activeGame === "clicker" && <EcoClicker language={language} />}
          {activeGame === "defense" && <EarthDefense language={language} />}
          {activeGame === "energy" && <EnergySaver language={language} />}
          {activeGame === "water" && <WaterConserver language={language} />}
          {activeGame === "typing" && <EcoSpeedTyping language={language} />}

          {activeGame === "memory" && gameWon && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 text-center p-8 bg-primary/10 rounded-2xl border border-primary/30 border-2"
              data-testid="game-won-message"
            >
              <h3 className="text-3xl font-bold text-white mb-2">{language === "en" ? "Congratulations! 🎉" : "Təbriklər! 🎉"}</h3>
              <p className="text-gray-300 mb-2">{language === "en" ? `You matched all pairs in ${moves} moves!` : `Siz bütün cütləri ${moves} həmlədə tapdınız.`}</p>
              <p className="text-xl font-bold text-primary mb-6">+{pointsEarned} {language === "en" ? "points earned!" : "xal qazanıldı!"}</p>
              <Button onClick={shuffleCards} className="bg-primary text-black font-bold text-lg px-8">
                {language === "en" ? "Play Again" : "Yenidən Oyna"}
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}