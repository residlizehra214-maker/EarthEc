import { useState, useRef, useEffect } from "react";
import { X, Send, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  type: "user" | "bot";
  text: string;
  timestamp: Date;
}

// Smart AI-like knowledge base with contextual understanding
const botKnowledge: Record<string, { keywords: string[]; response: string }> = {
  "greeting": {
    keywords: ["hello", "hi", "hey", "greetings", "welcome", "start"],
    response: "Hello! 👋 Ask me about games, rewards, eco-tips, or anything environmental! What interests you?"
  },
  "earthec_info": {
    keywords: ["what is", "about", "earthec", "platform", "tell me"],
    response: "🌍 EarthEc is an innovative eco-gamification platform. We combine entertainment with environmental impact: play 9 games, track your carbon footprint, complete daily challenges, and earn exclusive merchandise. It's gaming for good!"
  },
  "games": {
    keywords: ["game", "play", "fun", "interactive"],
    response: "🎮 We have 9 incredible games: Memory Game, Eco Trivia, Carbon Challenge, Recycling Sorter, Eco Clicker, Earth Defense, Energy Saver, Water Conserver, and Speed Typing. Each teaches eco-concepts while rewarding points!"
  },
  "points": {
    keywords: ["points", "earn", "score", "reward"],
    response: "💎 Earn points through: Games (15-100 pts) • Daily Challenges (20-50 pts) • Carbon Calculator (up to 1000 pts). More eco-friendly habits = more points! Accumulate points to unlock exclusive EarthEc merchandise."
  },
  "rewards": {
    keywords: ["reward", "merchandise", "prize", "jacket", "shirt", "bracelet", "notebook"],
    response: "🎁 Unlock amazing EarthEc merchandise: 📓 Pen Set (100) → 🎁 Logo Items (300) → 💚 Bracelet (500) → 👕 T-Shirt (750) → 🧥 Jacket (1000) → 🏆 Ultimate Bundle (1500 pts)"
  },
  "calculator": {
    keywords: ["calculator", "carbon", "eco score", "footprint", "impact"],
    response: "📊 Our smart carbon calculator analyzes your environmental impact: transportation habits, energy use, shopping patterns, and flights. Lower scores = better eco-habits = MORE points! Start calculating to earn rewards."
  },
  "challenges": {
    keywords: ["challenge", "daily", "quest", "task"],
    response: "⚡ Complete 4 fresh daily challenges: Calculate your eco-score • Win the memory game 3x • Complete the ecology quiz • Take an eco-walk. Challenges reset daily with 20-50 point rewards each!"
  },
  "sustainability": {
    keywords: ["sustainable", "eco", "green", "environment", "planet", "climate"],
    response: "🌱 Sustainability means making choices that protect our planet: use public transport, save energy, buy local, recycle properly, minimize waste, and support renewable energy. Every action counts! EarthEc gamifies these choices."
  },
  "energy": {
    keywords: ["energy", "electricity", "power", "solar", "LED", "consume"],
    response: "⚡ Energy tips: Switch to LED bulbs (75% less energy), unplug devices when idle, use natural light, upgrade to solar, set thermostats wisely, and wash clothes in cold water. Small changes = big impact!"
  },
  "transport": {
    keywords: ["transport", "car", "drive", "travel", "bike", "bus", "train", "flight"],
    response: "🚗 Transportation is your biggest eco-impact: Bike or use public transit when possible, carpool, take trains instead of flying, walk short distances. Reducing car travel saves the planet AND earns you points!"
  },
  "help": {
    keywords: ["help", "support", "question", "confused", "stuck"],
    response: "🤖 I'm here to help! Ask me about: Games 🎮 • Rewards 🎁 • Eco-tips 🌱 • Carbon Calculator 📊 • Daily Challenges ⚡ • How to earn points 💎 • Sustainability advice 🌍"
  }
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", type: "bot", text: "🤖 Hey! Ask me anything about games, rewards, carbon footprint, or how to live more sustainably. What can I help you with?", timestamp: new Date() }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Advanced AI-like response matching with fuzzy logic
  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase().trim();
    let bestMatch: { score: number; response: string } = { score: 0, response: "" };

    // Iterate through knowledge base with scoring
    for (const [key, data] of Object.entries(botKnowledge)) {
      for (const keyword of data.keywords) {
        // Calculate match score
        if (lowerMessage === keyword) {
          return data.response; // Exact match = instant return
        }
        if (lowerMessage.includes(keyword)) {
          const score = keyword.length; // Longer keyword match = better score
          if (score > bestMatch.score) {
            bestMatch = { score, response: data.response };
          }
        }
      }
    }

    // If we found a match, return it
    if (bestMatch.score > 0) {
      return bestMatch.response;
    }

    // Smart contextual fallback responses
    const contextualResponses = [
      "That's an interesting perspective! 🤔 Could you rephrase that? I'm best with questions about games, rewards, sustainability, or your eco-impact.",
      "I'm continuously learning! 💡 Try asking about EarthEc features, environmental tips, or how to earn more points.",
      "Great question! 🌱 For detailed info on that topic, explore our sections or ask me something specific about the platform.",
      "I don't have specific knowledge on that, but 🌍 feel free to ask about games, challenges, sustainability, or rewards!",
      "Hmm, let me think... 🤖 Ask me about your eco-score, merchandise rewards, or game strategies!"
    ];
    return contextualResponses[Math.floor(Math.random() * contextualResponses.length)];
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI thinking with variable delay (more natural)
    const thinkingTime = 300 + Math.random() * 800; // 300-1100ms
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        text: getBotResponse(inputValue),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, thinkingTime);

    setInputValue("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-black rounded-full shadow-lg hover:shadow-[0_0_30px_rgba(0,255,127,0.5)] flex items-center justify-center transition-all z-40 group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        data-testid="chatbot-button"
      >
        <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-96 h-[600px] bg-[#1a1a1a] rounded-2xl border-2 border-primary/40 shadow-2xl flex flex-col z-40 overflow-hidden"
            data-testid="chatbot-window"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 border-b border-primary/30 p-4 flex items-center justify-between">
              <div>
                <h3 className="text-white font-bold text-lg">EarthEc Bot 🤖</h3>
                <p className="text-gray-400 text-xs">Always here to help!</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-primary transition-colors p-1"
                data-testid="close-chatbot"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                  data-testid={`message-${msg.id}`}
                >
                  <div
                    className={`max-w-xs px-4 py-3 rounded-lg ${
                      msg.type === "user"
                        ? "bg-primary text-black rounded-br-none"
                        : "bg-white/10 text-white rounded-bl-none border border-primary/30"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <span className="text-xs mt-1 block opacity-50">
                      {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-primary/30 p-4 bg-black/50 backdrop-blur">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-white/5 border border-primary/30 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-primary/60 transition-colors"
                  data-testid="chatbot-input"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-primary text-black p-2 rounded-lg hover:bg-primary/90 transition-all disabled:opacity-50"
                  disabled={!inputValue.trim()}
                  data-testid="send-message"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
