import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeIn } from "./FadeIn";

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What percentage of Earth's oxygen is produced by oceans?",
    options: ["30%", "50%", "70%", "90%"],
    correctAnswer: 1,
    explanation: "Oceans produce about 50% of Earth's oxygen through phytoplankton photosynthesis! 🌊"
  },
  {
    id: 2,
    question: "How long does a plastic bag take to decompose?",
    options: ["5 years", "15 years", "50 years", "400+ years"],
    correctAnswer: 3,
    explanation: "Plastic bags take over 400 years to decompose! Use reusable alternatives. ♻️"
  },
  {
    id: 3,
    question: "What is the #1 cause of deforestation?",
    options: ["Urban development", "Cattle ranching", "Paper production", "Mining"],
    correctAnswer: 1,
    explanation: "Cattle ranching is responsible for about 80% of Amazon deforestation! 🐄"
  },
  {
    id: 4,
    question: "Which country produces the most renewable energy?",
    options: ["Germany", "Norway", "USA", "China"],
    correctAnswer: 1,
    explanation: "Norway generates 95%+ of its electricity from renewable sources! ⚡"
  },
  {
    id: 5,
    question: "How much of Earth's species are threatened with extinction?",
    options: ["5%", "15%", "25%", "35%"],
    correctAnswer: 2,
    explanation: "About 1 million species are threatened with extinction due to human activities! 😢"
  },
  {
    id: 6,
    question: "What is the main greenhouse gas?",
    options: ["Methane", "Carbon Dioxide", "Nitrous Oxide", "Ozone"],
    correctAnswer: 1,
    explanation: "CO2 is the primary greenhouse gas driving climate change! 🌡️"
  },
  {
    id: 7,
    question: "How much water does agriculture use globally?",
    options: ["30%", "50%", "70%", "90%"],
    correctAnswer: 2,
    explanation: "Agriculture uses about 70% of global freshwater! 💧"
  },
  {
    id: 8,
    question: "Which food has the highest carbon footprint?",
    options: ["Chicken", "Beef", "Fish", "Vegetables"],
    correctAnswer: 1,
    explanation: "Beef production produces 20x more CO2 per kilogram than chicken! 🐄"
  },
  {
    id: 9,
    question: "What percentage of plastic waste is recycled?",
    options: ["9%", "30%", "60%", "85%"],
    correctAnswer: 0,
    explanation: "Only about 9% of plastic waste is recycled. We need better solutions! ♻️"
  },
  {
    id: 10,
    question: "How much faster is the Arctic warming compared to the rest of Earth?",
    options: ["2x faster", "3x faster", "5x faster", "10x faster"],
    correctAnswer: 1,
    explanation: "The Arctic is warming 3x faster than the global average! ❄️"
  }
];

export function EcologyQuiz({ language = "en" }: { language?: "en" | "az" }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setShowExplanation(true);
    if (index === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setQuizComplete(false);
  };

  if (quizComplete) {
    return (
      <FadeIn>
        <Card className="bg-[#111] border-primary/40 p-8 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">🎉 {language === "en" ? "Quiz Complete!" : "Tamamlandı!"}</h2>
          <div className="text-5xl font-bold text-primary mb-4">{score}/{quizQuestions.length}</div>
          <p className="text-gray-400 mb-8 text-lg">
            {score === 10 ? "Perfect! You're an eco-expert! 🌟" : score >= 7 ? "Great job! You know your eco-facts! 💚" : "Good start! Keep learning! 🌱"}
          </p>
          <Button onClick={resetQuiz} className="bg-primary text-black hover:bg-primary/90">
            {language === "en" ? "Try Again" : "Yenidən Cəhd Et"}
          </Button>
        </Card>
      </FadeIn>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <FadeIn>
      <Card className="bg-[#111] border-primary/40 p-8 max-w-2xl mx-auto">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400">Question {currentQuestion + 1}/{quizQuestions.length}</span>
            <span className="text-primary font-bold">{score} correct</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-6">{question.question}</h3>

        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => !showExplanation && handleAnswer(index)}
              disabled={showExplanation}
              className={`w-full p-4 rounded-lg font-medium transition-all text-left ${
                selectedAnswer === index
                  ? index === question.correctAnswer
                    ? "bg-green-500/20 border-2 border-green-500 text-white"
                    : "bg-red-500/20 border-2 border-red-500 text-white"
                  : "bg-white/5 border border-primary/30 text-gray-200 hover:bg-white/10"
              }`}
              data-testid={`quiz-option-${index}`}
            >
              {option}
            </button>
          ))}
        </div>

        {showExplanation && (
          <div className="bg-primary/20 border border-primary/40 rounded-lg p-4 mb-6">
            <p className="text-white">{question.explanation}</p>
          </div>
        )}

        {showExplanation && (
          <Button
            onClick={handleNext}
            className="w-full bg-primary text-black hover:bg-primary/90"
            data-testid="quiz-next"
          >
            {currentQuestion + 1 === quizQuestions.length ? (language === "en" ? "Finish" : "Tamamla") : (language === "en" ? "Next Question" : "Sonrakı")}
          </Button>
        )}
      </Card>
    </FadeIn>
  );
}
