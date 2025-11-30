import { useState, useRef, useEffect } from "react";
import { Send, X, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

interface Message {
  id: string;
  type: "user" | "bot";
  text: string;
}

interface ResponseSet {
  keywords: string[];
  responses: string[];
  contextKeywords?: string[];
}

// More sophisticated response database
const conversationDatabase: Record<string, ResponseSet> = {
  greeting: {
    keywords: ["hi", "hello", "hey", "greetings", "sup", "howdy"],
    responses: [
      "Hey there! 👋 Welcome to EarthEc! How can I help?",
      "Hello! Great to see you. What would you like to know?",
      "Hi! 🌿 Ready to chat about sustainability?",
      "Greetings! What brings you here today?"
    ]
  },
  how_are_you: {
    keywords: ["how are you", "how are ya", "how you doing", "how u doing"],
    responses: [
      "I'm doing great! 🌱 Thanks for asking! How about you?",
      "Doing awesome! 💚 Ready to help with any eco questions.",
      "Thriving! Nothing beats a good conversation about sustainability.",
      "All good! What's on your mind?"
    ]
  },
  what_is_your_name: {
    keywords: ["what is your name", "who are you", "your name", "who am i talking to"],
    responses: [
      "I'm EarthEc's AI Assistant! 🤖 Here to help with environmental questions.",
      "You can call me EarthEc AI! 💚 I specialize in sustainability.",
      "I'm EarthEc's virtual guide for all things eco-friendly!",
      "Just your friendly environmental AI assistant! 🌍"
    ]
  },
  what_can_you_do: {
    keywords: ["what can you do", "what can you help with", "capabilities", "what do you know about"],
    responses: [
      "I can help with: 🎯\n• Climate change & carbon footprint\n• Recycling & waste\n• Renewable energy\n• Water conservation\n• Eco-friendly living tips\n• Sustainability facts",
      "I'm knowledgeable about:\n💚 Environmental topics\n🌱 Green living\n♻️ Recycling\n⚡ Renewable energy\n🌊 Ocean health\n🌍 Climate action",
      "I can discuss: Environmental issues, eco-tips, sustainability, climate solutions, and how to live green!",
      "Ask me about: Carbon footprint, recycling, renewable energy, sustainable living, ocean health, and biodiversity!"
    ]
  },
  carbon_footprint: {
    keywords: ["carbon", "carbon footprint", "co2", "emissions", "greenhouse gas"],
    responses: [
      "Your carbon footprint is the total greenhouse gases from your daily actions. 🌍 Average person produces 4-8 tons CO2 yearly. Reduce it by: using public transit, eating plant-based, renewable energy, and energy efficiency! 🚎🌱",
      "Carbon footprint measures environmental impact. Transportation, food, and energy are the biggest contributors. Simple swaps: carpool, reduce flying, eat less meat, use renewable energy! ♻️",
      "Every activity produces CO2. The average is 4-8 tons/year. Lower yours: shorter showers, LED lights, sustainable shopping, and renewable energy make big differences! 💡"
    ]
  },
  recycling: {
    keywords: ["recycle", "recycling", "recyclable", "sorting waste", "trash"],
    responses: [
      "Recycling is crucial! 📦 Reduces landfill waste by 75%. Sort properly: paper, plastics (by #), glass, metal. Rinse containers first - contamination ruins batches! Fun fact: Recycling aluminum saves 95% of production energy! ⚡",
      "Proper recycling helps the planet! 🌎 Always check local guidelines. Never mix contaminated items. Aluminum recycling saves massive energy - it's one of the best materials to recycle!",
      "Recycling matters! ♻️ Separate by type, clean containers, and check what's accepted locally. Did you know? One recycled aluminum can saves enough energy to power a laptop for 3 hours! 💻"
    ]
  },
  renewable_energy: {
    keywords: ["renewable", "solar", "wind", "clean energy", "green energy", "electricity"],
    responses: [
      "Renewable energy is the future! ☀️ Solar, wind, and hydro create zero emissions. 1 hour of sunlight = enough energy to power civilization for a year! Many areas offer green energy plans now. ⚡",
      "Solar & wind power are game-changers! 🌞💨 They're clean, sustainable, and increasingly affordable. Switching to renewables is one of the BEST ways to fight climate change!",
      "Going green with energy is smart! 💚 Solar panels, wind turbines, and hydroelectric power produce zero emissions. Check if your area offers renewable energy programs!"
    ]
  },
  water_conservation: {
    keywords: ["water", "shower", "save water", "conservation", "dripping", "leak"],
    responses: [
      "Water is precious! 💧 70% of freshwater goes to agriculture. Save it by: shorter showers (5 min = 12,500 gal/year savings!), fixing leaks, and watering plants wisely. Even one dripping faucet wastes 3,000 gallons yearly!",
      "Conserve water! 🚰 5-minute showers save massive amounts. Fix leaks immediately - they waste thousands of gallons yearly. Support local farmers for less water-intensive food production!",
      "Every drop counts! 💙 Shorter showers, low-flow fixtures, and fixing leaks all make a difference. Plus, growing food locally uses way less water than imported produce!"
    ]
  },
  ocean_health: {
    keywords: ["ocean", "sea", "marine", "coral", "reef", "fish"],
    responses: [
      "Oceans are vital! 🌊 They produce 50% of Earth's oxygen and absorb 90% of excess heat from climate change. Protect them: use reef-safe sunscreen, reduce plastic, and choose sustainable seafood! 🐟",
      "Ocean health is critical! 🌊 Coral bleaching from warming water is devastating. You can help by: reducing plastic, supporting sustainable fishing, and lowering your carbon footprint!",
      "Our oceans are struggling! 🌍 They absorb most of our CO2. Reduce plastic, choose reef-safe sunscreen, eat sustainable seafood, and cut your carbon emissions to help!"
    ]
  },
  eco_tips: {
    keywords: ["tips", "advice", "how to", "reduce", "sustainable", "eco friendly", "green"],
    responses: [
      "Here are great eco-tips! 💚\n🚌 Use public transport\n🛍️ Buy secondhand\n🍃 Choose plant-based meals\n💡 Use LED lights\n♻️ Recycle properly\n💧 Shorter showers\n🌱 Plant trees\n🛒 Buy local",
      "Easy sustainability swaps! 🌿\n✓ Cloth bags instead of plastic\n✓ Bamboo toothbrush\n✓ Reusable water bottle\n✓ Buy in bulk\n✓ Fix things instead of replacing\n✓ Support eco brands\n✓ Carpool or bike",
      "Simple ways to go green! 🌳\n• Walk/bike more\n• Reduce food waste\n• Compost\n• Save energy\n• Choose sustainable products\n• Avoid single-use items\n• Plant native plants\n• Support environmental causes"
    ]
  },
  climate_change: {
    keywords: ["climate", "global warming", "warming", "temperature", "weather", "extreme"],
    responses: [
      "Climate change is real & accelerating! 🌡️ Global temps rising cause extreme weather, sea level rise, ecosystem collapse. CO2 is at 420ppm (highest in 800k years!). Solutions: renewable energy, EVs, reforestation, reduce consumption! 🌍",
      "Climate crisis needs urgent action! 🚨 Individual choices + policy changes = impact. Vote for climate policies, reduce your footprint, support renewables, and spread awareness!",
      "Global warming is happening now! 🔥 Average temps rising, extreme weather increasing. You can help: reduce energy use, go plant-based, support renewable energy, and advocate for climate action!"
    ]
  },
  biodiversity: {
    keywords: ["species", "animals", "wildlife", "extinction", "habitat", "ecosystem", "rainforest"],
    responses: [
      "Biodiversity is disappearing! 🦁🐝 We're losing 137 species daily from habitat destruction. Every species matters for ecosystem balance. Protect them: support conservation, reduce consumption, choose sustainable products! 🌿",
      "Wildlife needs our help! 🌍 Habitat loss is the biggest threat. Your choices matter: support protected areas, reduce plastic, buy sustainable, and lower your carbon footprint!",
      "Ecosystems are interconnected! 🌳 Protecting biodiversity means protecting human survival - we need them for food, water, and air. Support conservation efforts!"
    ]
  },
  gratitude: {
    keywords: ["thanks", "thank you", "appreciate", "thank u", "thx"],
    responses: [
      "You're welcome! 💚 Together we can make a difference. Keep up the eco-action!",
      "Happy to help! 🌿 Every question you ask shows you care. Keep learning!",
      "Anytime! 🌍 Keep spreading awareness and taking sustainable action!"
    ]
  },
  bye: {
    keywords: ["bye", "goodbye", "see you", "later", "take care"],
    responses: [
      "Goodbye! 👋 Keep growing your green garden and making a difference! 🌱",
      "See you soon! 🌿 Keep up the eco-friendly lifestyle!",
      "Take care! 💚 Remember: every eco-action counts!"
    ]
  },
  default_question: {
    keywords: [],
    responses: [
      "That's an interesting question! 🤔 I specialize in environmental topics. Ask me about: carbon footprint, recycling, renewable energy, water conservation, or sustainable living!",
      "Hmm, I'm not familiar with that one. 💭 But I'd love to help with eco questions! Try asking about climate, sustainability, or green living!",
      "Great question! 🌍 I might not have specifics on that, but I'm here for environmental knowledge. What else would you like to know about sustainability?",
      "I'm still learning about that! 📚 My specialty is environmental topics. Ask me anything about going green!"
    ]
  }
};

export function ImprovedChatBot({ language = "en" }: { language?: "en" | "az" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: "1", 
      type: "bot", 
      text: language === "en" 
        ? "Hi! 👋 I'm EarthEc's AI Assistant. Ask me anything about sustainability, climate, recycling, renewable energy, or eco-friendly living!" 
        : "Salam! 👋 Mən EarthEc-in AI Assistentiyəm. Ətraf mühit, iqlim, geri dönüşdür haqqında sual sor!" 
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [responseHistory, setResponseHistory] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const findBestMatch = (userQuery: string): { category: string; responses: string[] } | null => {
    const lower = userQuery.toLowerCase().trim();
    let bestMatch: { category: string; responses: string[] } | null = null;
    let bestScore = 0;

    for (const [category, data] of Object.entries(conversationDatabase)) {
      if (category === "default_question") continue;

      let score = 0;
      for (const keyword of data.keywords) {
        if (lower.includes(keyword)) {
          score += keyword.length * 10;
        }
      }

      // Bonus for full phrases
      if (lower === data.keywords.join(" ")) score += 50;

      if (score > bestScore) {
        bestScore = score;
        bestMatch = { category, responses: data.responses };
      }
    }

    return bestMatch && bestScore > 0 ? bestMatch : null;
  };

  const getUniqueResponse = (category: string, responses: string[]): string => {
    const currentIndex = responseHistory.get(category) || 0;
    const nextIndex = (currentIndex + 1) % responses.length;
    setResponseHistory(prev => new Map(prev).set(category, nextIndex));
    return responses[nextIndex];
  };

  const generateResponse = (userQuery: string): string => {
    const match = findBestMatch(userQuery);

    if (match) {
      return getUniqueResponse(match.category, match.responses);
    }

    // Fallback to default responses with rotation
    return getUniqueResponse("default_question", conversationDatabase.default_question.responses);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      text: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        text: generateResponse(input)
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 400 + Math.random() * 400);
  };

  return (
    <>
      {/* Animated Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-primary to-emerald-400 text-black rounded-full shadow-[0_0_30px_rgba(0,255,127,0.4)] hover:shadow-[0_0_50px_rgba(0,255,127,0.6)] flex items-center justify-center z-40 transition-all font-bold text-2xl"
        data-testid="chatbot-toggle"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>

      {/* Animated Chat Window */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-24 right-6 w-96 h-[480px] z-40"
        >
          <Card className="h-full bg-gradient-to-br from-[#111] to-[#0a0a0a] border-primary/50 shadow-[0_0_50px_rgba(0,255,127,0.2)] flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/20 to-blue-500/10 border-b border-primary/30 p-4">
              <h3 className="text-white font-bold flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-primary" />
                {language === "en" ? "EarthEc AI Assistant" : "EarthEc AI Asistenti"}
              </h3>
            </div>

            <CardContent className="p-4 flex flex-col h-full flex-1 overflow-hidden">
              <div className="flex-1 overflow-y-auto mb-4 space-y-3 pr-2">
                {messages.map((msg, idx) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, x: msg.type === "user" ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`max-w-xs px-4 py-2 rounded-lg text-sm whitespace-pre-wrap ${
                      msg.type === "user"
                        ? "bg-gradient-to-r from-primary to-emerald-400 text-black font-medium shadow-[0_0_10px_rgba(0,255,127,0.3)]"
                        : "bg-white/10 text-gray-200 border border-primary/40"
                    }`}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="bg-white/10 text-gray-200 px-4 py-2 rounded-lg text-sm border border-primary/40">
                      <span className="animate-pulse">💭 {language === "en" ? "Thinking..." : "Düşünürəm..."}</span>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="flex gap-2 border-t border-primary/30 pt-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder={language === "en" ? "Ask about eco..." : "Ekoloji məsələ sor..."}
                  className="flex-1 bg-white/5 border border-primary/30 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all"
                />
                <motion.button
                  onClick={handleSend}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-primary to-emerald-400 text-black px-3 py-2 rounded font-bold hover:shadow-[0_0_15px_rgba(0,255,127,0.4)] transition-all"
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </>
  );
}
