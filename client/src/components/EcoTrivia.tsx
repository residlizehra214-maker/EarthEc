import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRewards } from "@/context/RewardsContext";

const TRIVIA_QUESTIONS = [
  { 
    az: "Bir ağac ömrü boyu nə qədər CO2 absorb edir?", 
    en: "How much CO2 does a tree absorb in its lifetime?",
    options: [
      { az: "5 ton", en: "5 tons", correct: false },
      { az: "20 ton", en: "20 tons", correct: true },
      { az: "50 ton", en: "50 tons", correct: false },
      { az: "100 ton", en: "100 tons", correct: false }
    ]
  },
  {
    az: "Plastik çanta təbiətdə neçə il ərzində parçalanır?",
    en: "How many years does a plastic bag take to decompose?",
    options: [
      { az: "5 il", en: "5 years", correct: false },
      { az: "20 il", en: "20 years", correct: true },
      { az: "100 il", en: "100 years", correct: false },
      { az: "500 il", en: "500 years", correct: false }
    ]
  },
  {
    az: "Dünyadakı enerji istehsalının neçə faizi rütubətdən gəlir?",
    en: "What percentage of world energy comes from renewables?",
    options: [
      { az: "5%", en: "5%", correct: false },
      { az: "15%", en: "15%", correct: false },
      { az: "30%", en: "30%", correct: true },
      { az: "50%", en: "50%", correct: false }
    ]
  },
  {
    az: "Bir kiloqram əti istehsal etmək neçə litr su tələb edir?",
    en: "How many liters of water to produce 1kg of beef?",
    options: [
      { az: "1,000 litr", en: "1,000 liters", correct: false },
      { az: "5,000 litr", en: "5,000 liters", correct: false },
      { az: "15,000 litr", en: "15,000 liters", correct: true },
      { az: "30,000 litr", en: "30,000 liters", correct: false }
    ]
  }
];

export function EcoTrivia({ language = "az" }: { language?: "az" | "en" }) {
  const { addPoints } = useRewards();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [pointsEarned, setPointsEarned] = useState(0);

  const isEn = language === "en";
  const question = TRIVIA_QUESTIONS[currentQuestion];

  const startGame = () => {
    setGameActive(true);
    setCurrentQuestion(0);
    setScore(0);
    setGameFinished(false);
    setSelectedAnswer(null);
  };

  const handleAnswerClick = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);

    if (question.options[index].correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < TRIVIA_QUESTIONS.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        const earnedPoints = score * 25 + (question.options[index].correct ? 25 : 0);
        setPointsEarned(earnedPoints);
        addPoints(earnedPoints);
        setGameFinished(true);
      }
    }, 1000);
  };

  if (!gameActive) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🧠</div>
        <h3 className="text-2xl font-bold text-white mb-4">{isEn ? "Eco Trivia" : "Ekoloji Trivia"}</h3>
        <p className="text-gray-400 mb-6">{isEn ? "Answer 4 eco questions correctly to earn points!" : "Ekoloji soruların cavabını tap!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Start Quiz" : "Başla"}
        </Button>
      </div>
    );
  }

  if (gameFinished) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-6xl mb-4">🏆</div>
        <h3 className="text-3xl font-bold text-white mb-4">{isEn ? "Quiz Complete!" : "Tamamlandı!"}</h3>
        <p className="text-xl text-gray-300 mb-4">
          {isEn ? `You got ${score} out of ${TRIVIA_QUESTIONS.length} correct!` : `${score}/${TRIVIA_QUESTIONS.length} soruya cavab verdin!`}
        </p>
        <p className="text-2xl font-bold text-primary mb-6">+{pointsEarned} {isEn ? "points earned!" : "xal!"}</p>
        <Button onClick={startGame} className="bg-primary text-black font-bold px-8 py-3">
          {isEn ? "Try Again" : "Yenidən Oyna"}
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="py-8">
      <div className="mb-6 flex justify-between items-center">
        <span className="text-gray-400">{isEn ? "Question" : "Sual"} {currentQuestion + 1}/{TRIVIA_QUESTIONS.length}</span>
        <div className="w-48 h-2 bg-gray-700 rounded-full overflow-hidden">
          <div className="bg-primary h-full transition-all" style={{ width: `${((currentQuestion + 1) / TRIVIA_QUESTIONS.length) * 100}%` }} />
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-8">{isEn ? question.en : question.az}</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, idx) => (
          <motion.button
            key={idx}
            whileHover={{ scale: 1.05 }}
            onClick={() => handleAnswerClick(idx)}
            disabled={selectedAnswer !== null}
            className={`p-4 rounded-lg font-bold text-lg transition-all ${
              selectedAnswer === null
                ? "bg-primary/20 border-2 border-primary/50 text-white hover:border-primary"
                : selectedAnswer === idx
                ? option.correct
                  ? "bg-green-500/20 border-2 border-green-500 text-green-400"
                  : "bg-red-500/20 border-2 border-red-500 text-red-400"
                : option.correct
                ? "bg-green-500/20 border-2 border-green-500 text-green-400"
                : "bg-gray-700/50 border-2 border-gray-600 text-gray-400"
            }`}
            data-testid={`trivia-option-${idx}`}
          >
            {isEn ? option.en : option.az}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
