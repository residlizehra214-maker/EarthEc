import { useState } from "react";
import { FadeIn } from "./FadeIn";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, XCircle, Trophy, ArrowLeft, Trees, Waves, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Question = {
  id: number;
  question: string;
  options: string[];
  correct: number;
};

const quizData: Record<string, Question[]> = {
  forests: [
    { id: 1, question: "Dünyanın ən böyük tropik meşəsi hansıdır?", options: ["Konqo", "Amazon", "Tayqa", "Daintree"], correct: 1 },
    { id: 2, question: "Ağaclar hansı qazı udur?", options: ["Oksigen", "Azot", "Karbon dioksid", "Hidrogen"], correct: 2 },
    { id: 3, question: "Meşələrin qırılması nəyə səbəb olur?", options: ["Torpaq eroziyası", "Havanın soyuması", "Su artımı", "Hərçəng xəstəliyi"], correct: 0 },
    { id: 4, question: "Bir ağac ildə təxminən nə qədər CO2 udur?", options: ["1 kq", "22 kq", "100 kq", "500 kq"], correct: 1 },
    { id: 5, question: "Dünyadakı quru heyvanlarının neçə faizi meşələrdə yaşayır?", options: ["20%", "50%", "80%", "95%"], correct: 2 },
  ],
  oceans: [
    { id: 1, question: "Yer səthinin neçə faizi sudur?", options: ["50%", "60%", "71%", "85%"], correct: 2 },
    { id: 2, question: "Okeanların ən böyük çirkləndiricisi nədir?", options: ["Neft", "Plastik", "Kimyəvi maddələr", "Radioaktiv tullantılar"], correct: 1 },
    { id: 3, question: "Böyük Sakit Okean Zibil Yığını harada yerləşir?", options: ["Sakit Okean", "Atlantik Okean", "Hind Okeanı", "Şimal Buzlu Okean"], correct: 0 },
    { id: 4, question: "Mərcan rifləri niyə ağarır?", options: ["Soyuq sudan", "İsti sudan", "Balıq çoxluğundan", "Duzsuzluqdan"], correct: 1 },
    { id: 5, question: "Okeanlar atmosferdəki oksigenin neçə faizini istehsal edir?", options: ["10%", "30%", "50-80%", "90%"], correct: 2 },
  ],
  energy: [
    { id: 1, question: "Hansı enerji növü bərpa olunan deyil?", options: ["Günəş", "Külək", "Kömür", "Su"], correct: 2 },
    { id: 2, question: "Günəş panelləri enerjini nədən alır?", options: ["İstilikdən", "İşıqdan", "Küləkdən", "Səsdən"], correct: 1 },
    { id: 3, question: "Qlobal istiləşməyə ən çox səbəb olan sektor hansıdır?", options: ["Nəqliyyat", "Enerji istehsalı", "Kənd təsərrüfatı", "Tullantılar"], correct: 1 },
    { id: 4, question: "Hansı ölkə geotermal enerjidən ən çox istifadə edir?", options: ["İslandiya", "Misir", "Braziliya", "Polşa"], correct: 0 },
    { id: 5, question: "LED lampalar ənənəvi lampalardan neçə faiz daha az enerji sərf edir?", options: ["10%", "25%", "50%", "75-80%"], correct: 3 },
  ]
};

const TOPICS = [
  { id: "forests", title: "Meşələr", icon: Trees, color: "text-green-500", bg: "bg-green-500/10", border: "border-green-500/20" },
  { id: "oceans", title: "Okeanlar", icon: Waves, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { id: "energy", title: "Enerji", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-500/10", border: "border-yellow-500/20" }
];

export function QuizSection({ language = "az" }: { language?: "az" | "en" }) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, Record<number, number>>>({
    forests: {},
    oceans: {},
    energy: {}
  });
  const [showResults, setShowResults] = useState<Record<string, boolean>>({
    forests: false,
    oceans: false,
    energy: false
  });

  const handleSelect = (questionId: number, optionIndex: number) => {
    if (!activeCategory || showResults[activeCategory]) return;
    setAnswers(prev => ({
      ...prev,
      [activeCategory]: { ...prev[activeCategory], [questionId]: optionIndex }
    }));
  };

  const calculateScore = (category: string) => {
    let score = 0;
    quizData[category].forEach(q => {
      if (answers[category][q.id] === q.correct) score++;
    });
    return score;
  };

  const handleSubmit = () => {
    if (activeCategory) {
      setShowResults(prev => ({ ...prev, [activeCategory]: true }));
    }
  };

  const handleReset = () => {
    if (activeCategory) {
      setAnswers(prev => ({ ...prev, [activeCategory]: {} }));
      setShowResults(prev => ({ ...prev, [activeCategory]: false }));
    }
  };

  return (
    <section id="quiz" className="py-24 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">Bilik <span className="text-primary">Yarışı</span></h2>
            <p className="text-gray-400">Mövzunu seçin və biliklərinizi yoxlayın.</p>
          </div>
        </FadeIn>

        <AnimatePresence mode="wait">
          {!activeCategory ? (
            <motion.div 
              key="topics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
            >
              {TOPICS.map((topic) => (
                <Card 
                  key={topic.id} 
                  className={`bg-[#111] ${topic.border} hover:border-opacity-100 cursor-pointer transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden`}
                  onClick={() => setActiveCategory(topic.id)}
                >
                  <div className={`absolute inset-0 ${topic.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <CardContent className="p-8 flex flex-col items-center text-center relative z-10">
                    <div className={`w-20 h-20 rounded-full ${topic.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <topic.icon className={`w-10 h-10 ${topic.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{topic.title}</h3>
                    <p className="text-gray-400 mb-6">Bu mövzuda 5 suala cavab verin və xal qazanın.</p>
                    <Button className="bg-white/10 hover:bg-white/20 text-white w-full">Başla</Button>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <Button 
                variant="ghost" 
                className="mb-6 text-gray-400 hover:text-white gap-2 pl-0"
                onClick={() => setActiveCategory(null)}
              >
                <ArrowLeft className="w-4 h-4" />
                Mövzulara Qayıt
              </Button>

              <Card className="bg-[#111] border-white/10">
                <CardContent className="p-6 md:p-8 space-y-8">
                  <div className="flex items-center justify-between border-b border-white/10 pb-6">
                     <h3 className="text-2xl font-bold text-white capitalize">{TOPICS.find(t => t.id === activeCategory)?.title} Quiz</h3>
                     <span className="text-sm text-gray-500">5 Sual</span>
                  </div>

                  {quizData[activeCategory].map((q, idx) => (
                    <div key={q.id} className="space-y-4">
                      <h3 className="text-lg font-semibold text-white flex items-start gap-3">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm text-primary">{idx + 1}</span>
                        {q.question}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-11">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = answers[activeCategory]?.[q.id] === optIdx;
                          const isCorrect = q.correct === optIdx;
                          const showCorrectness = showResults[activeCategory];
                          
                          let btnClass = "justify-start h-auto py-3 px-4 text-left hover:bg-white/5 border-white/10 text-gray-300";
                          
                          if (showCorrectness) {
                            if (isCorrect) btnClass = "justify-start h-auto py-3 px-4 text-left bg-green-500/20 border-green-500 text-green-400";
                            else if (isSelected) btnClass = "justify-start h-auto py-3 px-4 text-left bg-red-500/20 border-red-500 text-red-400";
                          } else {
                            if (isSelected) btnClass = "justify-start h-auto py-3 px-4 text-left bg-primary/20 border-primary text-primary";
                          }

                          return (
                            <Button
                              key={optIdx}
                              variant="outline"
                              className={btnClass}
                              onClick={() => handleSelect(q.id, optIdx)}
                              disabled={showResults[activeCategory]}
                            >
                              {opt}
                              {showCorrectness && isCorrect && <CheckCircle2 className="ml-auto h-5 w-5 text-green-500" />}
                              {showCorrectness && isSelected && !isCorrect && <XCircle className="ml-auto h-5 w-5 text-red-500" />}
                            </Button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    {showResults[activeCategory] ? (
                      <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
                        <div className="flex items-center gap-2 text-2xl font-bold text-white">
                          <Trophy className="h-8 w-8 text-yellow-500" />
                          <span>Nəticə: <span className="text-primary">{calculateScore(activeCategory)}</span> / 5</span>
                        </div>
                        <Button variant="outline" onClick={handleReset}>Yenidən</Button>
                      </div>
                    ) : (
                      <Button 
                        onClick={handleSubmit} 
                        disabled={!answers[activeCategory] || Object.keys(answers[activeCategory]).length < 5}
                        className="w-full md:w-auto bg-primary text-black hover:bg-primary/80 font-bold px-8"
                      >
                        Nəticəni Göstər
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
