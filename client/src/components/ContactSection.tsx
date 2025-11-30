import { FadeIn } from "./FadeIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  type: "user" | "bot";
  text: string;
}

interface BotCategory {
  keywords: string[];
  responses: string[];
  aliases?: string[];
}

const botKnowledgeEn: Record<string, BotCategory> = {
  "greeting": {
    keywords: ["hello", "hi", "hey", "greetings", "sup", "whats up"],
    responses: [
      "Hello! 👋 How can I help you today?",
      "Hey there! 🌿 Welcome to EarthEc. What would you like to know?",
      "Hi! 👽 I'm here to help. Ask me anything about EarthEc!",
      "Greetings! ✨ Ready to learn about eco-gaming? 🌍"
    ]
  },
  "contact_info": {
    keywords: ["contact", "reach", "email", "phone", "call", "message"],
    responses: [
      "📞 Our contact info: Email: info@earthec.org | Phone: +994 50 123 45 67",
      "You can reach us via email at info@earthec.org or call +994 50 123 45 67! 💬",
      "📧 Email us at info@earthec.org or ring +994 50 123 45 67. 🤖"
    ]
  },
  "about_earthec": {
    keywords: ["what is", "about", "earthec", "platform", "explain", "tell me", "describe"],
    responses: [
      "🌍 EarthEc is an eco-gamification platform where you play fun games, complete eco-challenges, and earn exclusive merchandise while learning about sustainability!",
      "EarthEc combines gaming with environmental awareness! Play games 🎮, earn points 🏆, and unlock awesome eco-friendly rewards! 🌱",
      "We're making sustainability fun through games and rewards! Learn about the environment while competing and collecting exclusive EarthEc merchandise. 🎮♻️"
    ]
  },
  "rewards_system": {
    keywords: ["reward", "merchandise", "prize", "earn", "points", "collect", "gift"],
    responses: [
      "🎁 Earn points through games and challenges, then claim exclusive gear: Pens (100pts) → Notebooks (100pts) → Logo Items (300pts) → Bracelets (500pts) → T-Shirts (750pts) → Jackets (1000pts) → Ultimate Bundle (1500pts)!",
      "Our reward system is incredible! 🏆 Every game you play earns points. Stack them up and unlock amazing physical merchandise from branded pens to exclusive jackets!",
      "🎉 Points unlock rewards! Start with affordable items like notebooks (100pts) and work up to premium jackets (1000pts). Every player can earn rewards! 💚"
    ]
  },
  "games": {
    keywords: ["game", "play", "fun", "activity", "challenge", "quiz"],
    responses: [
      "🎮 We have 9 awesome games! Try Memory Game (classic fun), Eco Trivia (test your knowledge), Carbon Calculator (see your impact), Nature Photographer (snap scenes), Recycler Rush (time-based fun), and more!",
      "Games are our core! 🎯 Each one teaches you about sustainability while earning points. From quick memory challenges to strategic eco-quizzes, there's something for everyone!",
      "🌱 Our game collection includes interactive quizzes, memory games, carbon tracking, and more! Each game rewards your participation and eco-friendly choices. Which sounds fun to you? 🎲"
    ]
  },
  "carbon_calculator": {
    keywords: ["carbon", "calculator", "footprint", "eco score", "environmental", "impact"],
    responses: [
      "♻️ The Carbon Calculator helps you understand your environmental impact! Answer questions about your lifestyle and get an eco-score. Lower impact = more points! 🌍",
      "Our Carbon Calculator gamifies your environmental habits! It tracks your eco-friendly choices and rewards you for making sustainable decisions. Pretty cool, right? 💚",
      "🌿 Calculate your carbon footprint while earning rewards! The better your eco-habits, the more points you earn. It's a fun way to track your sustainability journey!"
    ]
  },
  "how_to_earn": {
    keywords: ["how to", "earn", "get points", "gain", "achieve", "win"],
    responses: [
      "💰 Earn points by: Playing any game 🎮, completing daily challenges ✅, scoring well on quizzes 🧠, making eco-friendly choices 🌱, and participating in special events 🎉!",
      "There are tons of ways to earn! 🌟 Play games, complete challenges, improve your eco-score, and participate in community events. Every action counts!",
      "Points come from gameplay! 🎯 Play games, crush challenges, make eco-conscious choices in the calculator, and watch your points grow. Then redeem them for exclusive gear! 🎁"
    ]
  },
  "tshirt_merch": {
    keywords: ["tshirt", "t-shirt", "shirt", "apparel", "clothing", "wear"],
    responses: [
      "👕 The EarthEc T-Shirt is a popular reward (750pts)! Wear it proudly and show your eco-warrior status! We have more exclusive apparel options too. 💚",
      "Our T-Shirts and exclusive branded gear are perfect for eco-enthusiasts! Collect all the merchandise and become a walking EarthEc ambassador! 🌍👕",
      "Looking for wearables? 👕 T-Shirts (750pts), Bracelets (500pts), and Jackets (1000pts) are all available. Express your sustainability passion! 💚"
    ]
  },
  "jacket_reward": {
    keywords: ["jacket", "coat", "premium", "ultimate", "bundle"],
    responses: [
      "🧥 The Premium Jacket is our top-tier item (1000pts or in the Ultimate Bundle at 1500pts)! Ultimate Bundle includes a jacket plus 6 other exclusive items! 🎁",
      "The Jacket is a badge of honor! 🌟 Reach 1000+ points to claim it, or grab the Ultimate Bundle (1500pts) for the jacket PLUS exclusive branded items!",
      "🧥 Jackets represent ultimate eco-warrior status! Whether you earn the points individually or grab the Ultimate Bundle, this is a statement piece for sustainability lovers! 💚"
    ]
  },
  "daily_challenges": {
    keywords: ["daily", "challenge", "quest", "mission", "today", "streak"],
    responses: [
      "📅 Daily Challenges are special tasks that reward bonus points! Complete them each day to maximize your earnings and maintain your eco-streak! 🔥",
      "Check back daily for new challenges! 🎯 These special missions give you quick ways to earn extra points. Build your streak and climb the leaderboard!",
      "🌟 Daily Challenges refresh every 24 hours and give you focused ways to earn points fast. They're perfect for competitive players and casual eco-learners alike!"
    ]
  },
  "bilingual": {
    keywords: ["language", "english", "azerbaijani", "azeri", "translate", "bilingual"],
    responses: [
      "🌐 EarthEc is fully bilingual! Switch between English and Azerbaijani anytime. Both languages have complete translations of all games and content! 🗣️",
      "We support both English 🇬🇧 and Azerbaijani 🇦🇿! Click the language toggle to switch. All games, rewards, and challenges are available in both languages!",
      "Bilingual support is built-in! 🌍 Play in your preferred language - English or Azerbaijani - across the entire platform. Everything is fully translated!"
    ]
  },
  "mobile": {
    keywords: ["mobile", "phone", "app", "ios", "android", "responsive"],
    responses: [
      "📱 EarthEc is fully mobile-optimized! Play games, earn rewards, and check your progress from any device. Perfect for on-the-go eco-gamers! 🌿",
      "Mobile-first design! 📲 Whether you're on desktop or phone, EarthEc looks great and plays smoothly. Take your eco-journey anywhere!",
      "🎮 Play on the go! Our responsive design ensures a perfect experience on phones, tablets, and desktops. Game anytime, anywhere!"
    ]
  },
  "signup_login": {
    keywords: ["sign up", "signup", "register", "account", "login", "create"],
    responses: [
      "✨ Getting started is easy! Sign up, choose your language, and dive into games. Your points sync automatically across all platforms! 🚀",
      "Just create an account with email, pick your preferred language, and start playing! Your progress is saved instantly. Let's go! 💚",
      "🚀 Sign up in seconds! Fill in your details, choose English or Azerbaijani, and you're ready to start earning points and unlocking rewards!"
    ]
  },
  "leaderboard": {
    keywords: ["leaderboard", "rank", "ranking", "top", "competition", "score"],
    responses: [
      "🏆 Check the Leaderboard to see how you stack up against other eco-warriors! Compete, climb the ranks, and prove you're the sustainability champion!",
      "The Leaderboard shows top players worldwide! 🌍 Compete with friends, earn your spot in the rankings, and become an eco-legend! 🔥",
      "🥇 Our competitive Leaderboard tracks the best eco-gamers! Play hard, earn points, and climb to the top. Will you be #1? 💪"
    ]
  },
  "difficulty": {
    keywords: ["hard", "easy", "difficulty", "level", "mode", "challenge"],
    responses: [
      "🎯 Our games scale with skill! Beginners can enjoy casual fun while veterans can push for high scores. Find your perfect level of challenge!",
      "Games support multiple difficulty levels! 🎮 Whether you're new to EarthEc or a seasoned player, there's a challenge that fits your style. 💪",
      "🌟 Adjust difficulty to match your vibe! Easy mode for relaxation, Hard mode for competition. All modes reward points! 🏆"
    ]
  },
  "timeout": {
    keywords: ["how long", "duration", "time", "how much time", "minutes", "seconds"],
    responses: [
      "⏱️ Game length varies! Quick games take 2-5 minutes (perfect for breaks), while deeper challenges can take 10-20 minutes. You pick how long!",
      "Some games are quick blasts (memory games), others are deeper experiences (quizzes)! ⏰ Totally flexible based on how much time you have.",
      "🕐 Games range from 3-minute quick hits to 15-minute immersive experiences. Play what fits your schedule! No pressure, no time limits on rewards!"
    ]
  },
  "browser_support": {
    keywords: ["browser", "chrome", "firefox", "safari", "ie", "compatible"],
    responses: [
      "🌐 EarthEc works on all modern browsers! Chrome, Firefox, Safari, Edge - play anywhere! 💚",
      "We support all major browsers! 🖥️ Play on Chrome, Firefox, Safari, Edge, or any modern browser. If it breaks, let us know!",
      "Browser compatibility is solid! 🔧 Works great on Chrome, Firefox, Safari, and Edge. Got issues? Email us! 📧"
    ]
  },
  "offline": {
    keywords: ["offline", "internet", "connection", "network", "wifi"],
    responses: [
      "🔌 EarthEc requires internet to play and earn! Your progress syncs in real-time. Stay connected for the best experience! 💚",
      "You'll need an internet connection to play and sync points! 🌐 Worth it though - play, earn, collect! 🎁",
      "📡 EarthEc is online-based for now. Keep your connection stable to track your points and unlock rewards seamlessly!"
    ]
  },
  "eco_tips": {
    keywords: ["eco", "tip", "advice", "sustainability", "green", "environment", "help"],
    responses: [
      "🌱 Eco-tips to reduce your carbon footprint: Use public transport 🚌, eat local 🍎, recycle ♻️, conserve water 💧, and choose sustainable products! 💚",
      "Small actions matter! 🌍 Try: reducing plastic use, composting, planting trees, using renewable energy, and shopping second-hand. Learn more in our game challenges!",
      "🌿 Our games teach real eco-lessons! Reduce waste, conserve resources, support renewable energy, and make mindful choices. Every action counts! 💪"
    ]
  },
  "battery_drain": {
    keywords: ["battery", "drain", "power", "performance", "lag", "slow"],
    responses: [
      "⚡ EarthEc is optimized for performance! Games shouldn't drain battery excessively. Close other apps for smoother play! If you experience issues, contact support. 🔋",
      "Our games are lightweight and fast! 🚀 If you notice performance issues, try refreshing or clearing your browser cache. Still laggy? Email info@earthec.org!",
      "💨 We've optimized for speed and battery efficiency! Playing games shouldn't drain your device. Issues? Let's troubleshoot together! 📧"
    ]
  },
  "account_issue": {
    keywords: ["forgot", "reset", "password", "account", "locked", "suspended"],
    responses: [
      "🔑 Lost access? Email info@earthec.org with your account details and we'll help you recover it! We're here to help! 💚",
      "Account troubles? 🆘 Reach out to our support team at info@earthec.org or +994 50 123 45 67. We'll get you back in action!",
      "📧 Account issues can be resolved! Contact us at info@earthec.org and our team will sort it out quickly. We've got you! 💪"
    ]
  },
  "future_features": {
    keywords: ["coming soon", "future", "upcoming", "next", "new feature", "roadmap"],
    responses: [
      "🚀 We're always improving! Expect more games, social features, seasonal challenges, and exciting partnerships coming soon! Stay tuned! 🌟",
      "Exciting things are brewing! 🎉 New games, leaderboard improvements, community features, and special events are on our roadmap! Follow us for updates!",
      "✨ The future of EarthEc is bright! More games 🎮, better rewards, community events 🌍, and surprise features coming soon. Thanks for your patience!"
    ]
  },
  "feedback": {
    keywords: ["feedback", "suggest", "idea", "improve", "feature request", "bug"],
    responses: [
      "💡 We love feedback! Got ideas? Email info@earthec.org with your suggestions. Your input helps us make EarthEc even better! 🌟",
      "Your voice matters! 🗣️ Send feedback, feature requests, or bug reports to info@earthec.org. We read every message and appreciate your input! 💚",
      "📬 Want to improve EarthEc? Share your ideas at info@earthec.org! Whether it's a feature request or bug report, we're listening and grateful! 🙏"
    ]
  },
  "rules": {
    keywords: ["rules", "guidelines", "policy", "terms", "condition", "tos"],
    responses: [
      "📋 Our terms are simple: play fairly, be respectful, and have fun! All players must be 13+. Cheating/exploits aren't tolerated. Full terms at info@earthec.org!",
      "Basic rules: 👾 Play legitimately, respect others, enjoy responsibly! We have a code of conduct to keep the community positive. Email for full terms!",
      "🤝 Keep it clean! Play fairly, treat others well, and follow our code of conduct. Questions about rules? Ask at info@earthec.org! 💚"
    ]
  },
  "thank_you": {
    keywords: ["thank", "thanks", "appreciate", "grateful", "awesome", "great"],
    responses: [
      "You're welcome! 😊 Thanks for joining the EarthEc community! Your support means everything to us. Let's save the planet together! 🌍",
      "We appreciate YOU! 💚 Thanks for being part of the eco-gaming revolution. Keep playing, keep learning, keep making a difference!",
      "That's so sweet! 🌟 Your enthusiasm fuels us. Let's keep building this amazing community together. You're awesome! 🙌"
    ]
  },
  "bye": {
    keywords: ["bye", "goodbye", "see you", "later", "thanks for the help", "cya"],
    responses: [
      "See you soon! 👋 Keep playing, keep earning, and keep saving the planet! 🌍💚",
      "Goodbye! 🌿 Come back to EarthEc anytime. Good luck earning those rewards! 🎮",
      "Take care! 👽 Thanks for chatting with me. Enjoy your eco-gaming adventure! 🚀"
    ]
  }
};

// Small talk & casual questions
const smallTalkEn: Record<string, string[]> = {
  "how_are_you": ["I'm doing great! 😊 Thanks for asking! Ready to help you with EarthEc!", "All good! 💚 How can I assist you today?", "Doing awesome! 🌟 What brings you here?"],
  "who_created_you": ["I was created by the EarthEc team! 🤖 We're passionate about eco-gaming.", "Built by the EarthEc developers! 🌍 Here to help you save the planet through games!"],
  "are_you_smart": ["I try my best! 🧠 I know a lot about EarthEc, games, rewards, and sustainability!", "I'm smart enough to help with EarthEc questions! 😄 What do you want to know?"],
  "interesting_fact": ["Did you know? Every point you earn helps fund real environmental projects! 🌱", "Fun fact: Our carbon calculator rewards eco-friendly choices! ♻️ Try it!"],
  "what_can_you_do": ["I can answer questions about EarthEc, games, rewards, earning points, and sustainability! 🎮", "I'm here to help with: Games 🎮, Rewards 🎁, Carbon Calculator ♻️, Earning Points 🏆, and Eco-tips 🌿!"],
  "tell_joke": ["Why did the eco-warrior bring a calculator to the game? Because they wanted to reduce their carbon footprint! 😄", "Why do EarthEc players love recycling? Because they know every point counts! ♻️😄"]
};

const smallTalkAz: Record<string, string[]> = {
  "how_are_you": ["Yaxşıyam! 😊 Soruşduğunuz üçün təşəkkür! EarthEc-ə kömək etməyə hazırıyam!", "Əladə! 💚 Sizə bugün necə kömək edə biləm?", "Möhtəşəmdir! 🌟 Nə gətirdiyiniz?"],
  "who_created_you": ["EarthEc komandasından yaradıldım! 🤖 Eko-oyunlaşdırmaya vurğun!", "EarthEc həll etdiləri! 🌍 Oyunlar vasitəsilə planetə kömək etməyə buradayam!"],
  "are_you_smart": ["Ən yaxşısını edim! 🧠 EarthEc, oyunlar, mükafatlar haqqında çoxunu bilirəm!", "Əvvəlcə yetərincə ağlıyam! 😄 Nə bilmək istərdiniz?"],
  "interesting_fact": ["Bilirsənmi? Qazandığınız hər xal real ətraf mühitə kömək edir! 🌱", "Maraqlı fakt: Karbon Kalkulyatorumuz eko-dostu seçimləri mükafatlandırır! ♻️"],
  "what_can_you_do": ["EarthEc, oyunlar, mükafatlar, xal qazanma, ekoloji məsləhətlər haqqında sual cavablandıra biləm! 🎮", "Yardım edə biləm: Oyunlar 🎮, Mükafatlar 🎁, Karbon Kalkulyatoru ♻️, Xal Qazanma 🏆, Eco-Tips 🌿!"],
  "tell_joke": ["Niyə eko-müharib kalkulyator oyuna gəti? Çünki karbon izini azaltmaq istədi! 😄", "Niyə EarthEc oyunçuları geri dönüşdür sevir? Çünki hər xalın əhəmiyyəti var! ♻️😄"]
};

const botKnowledgeAz: Record<string, BotCategory> = {
  "greeting": {
    keywords: ["salam", "səlam", "hey", "hi", "mərəba"],
    responses: [
      "Salam! 👋 Mən EarthEc-in AI Assistentiyəm. Bugün sizdən necə kömək edə biləm?",
      "Sətlləm! 🌿 EarthEc-ə xoş gəldiniz. Nə bilmək istərdiniz?",
      "Salam! 👽 Mən burada yardımlaşmağa hazıram. EarthEc haqqında hər şeyi sor!",
      "Sətləm! ✨ Eko-oyunlar haqqında öyrənməyə hazırıqdır? 🌍"
    ]
  },
  "contact_info": {
    keywords: ["əlaqə", "kontakt", "email", "telefon", "zəng", "mesaj"],
    responses: [
      "📞 Bizim əlaqə məlumatı: Email: info@earthec.org | Telefon: +994 50 123 45 67 | Yaxud burada chat edin!",
      "Bizə email (info@earthec.org), telefon (+994 50 123 45 67) ilə ulaşa biləsiniz, yaxud mənimlə söhbət etməyə davam edin! 💬",
      "📧 Email göndərin info@earthec.org ünvanına, +994 50 123 45 67 nömrəsinə zəng edin. Mən də 24/7 buradayam! 🤖"
    ]
  },
  "about_earthec": {
    keywords: ["nədir", "haqqında", "earthec", "platforma", "izah", "söylə", "təsvir"],
    responses: [
      "🌍 EarthEc eko-oyunlaşdırma platformasıdır! Oyunlar oynayın, mükafatlar qazanın və tədbiş edilib geyəri həll edərkən ekoloji məlumat əldə edin!",
      "EarthEc oyunları ekoloji müdriklikdən birləşdir! Oyunlar oynayın 🎮, xal qazanın 🏆, və EarthEc məhsulları açın! 🌱",
      "Biz oyunlar və mükafatlar vasitəsilə tədbiş edilib kənan edirik! Oyunlar oynayın 🎮, xal yığın 🏆 və EarthEc məhsullarını əldə edin! 🌍"
    ]
  },
  "rewards_system": {
    keywords: ["mükafat", "məhsul", "hədi", "qazanmaq", "xal", "yığmaq"],
    responses: [
      "🎁 Oyunlar oynaraq xal qazanın, sonra həm: Qələm (100xal) → Dəftər (100xal) → Loqo Məhsullar (300xal) → Bilezik (500xal) → T-Shirt (750xal) → Jaket (1000xal) → Ultimate Bundle (1500xal)!",
      "Mükafat sistemi heyrətəngizdir! 🏆 Oynadığınız hər oyun xal qazandırır. Xalları yığın və əlamətçilik dişini kilsə məhsulunu açın!",
      "🎉 Xallar mükafatları açır! Ucuz məhsullardan başla (100xal notebook) və premium jaketə çatın (1000xal). Hər oyunçu mükafat qazana bilir! 💚"
    ]
  },
  "games": {
    keywords: ["oyun", "oyna", "əyləncə", "fəaliyyət", "çətin", "sorğu"],
    responses: [
      "🎮 Bizdə 9 əlamətçi oyun var! Yaddaş Oyunu, Eko Trivia, Karbon Kalkulyatoru, Təbiət Fotoqrafı, Recycler Rush və daha çoxunu yoxlayın!",
      "Oyunlar inti əsas hissəmizdir! 🎯 Hər biri sizə tədbiş edirlə öyrətmə əsasında xal qazandırır.",
      "🌱 Oyun toplusumuz interaktiv sorğu, yaddaş oyunları, karbon izləmə və daha çoxu ehtiva edir! Hər oyun sizin fəaliyyətini mükafatlandırır. Hansı maraqlı olardı? 🎲"
    ]
  },
  "carbon_calculator": {
    keywords: ["karbon", "kalkulyator", "izi", "eko", "ətraf", "təsir"],
    responses: [
      "♻️ Karbon Kalkulyatoru sizə ekoloji təsirini anlamağa kömək edir! Sualları cavablandırın və eko-xal alın. Daha az təsir = daha çox xal! 🌍",
      "Karbon Kalkulyatorumuz ekoloji vərdişləri oyunlaşdırır! Ekoloji uyğun seçimlərinizi izlər və sizə mükafatlandırır. Olduqca gözəldir, elə deyilmi? 💚",
      "🌿 Karbon izi hesablayın və mükafat qazanın! Daha yaxşı eko-vərdişləriniz = daha çox xal. Ekoloji səyahətinizi izləməyin əyləncəli yolu! 🌍"
    ]
  },
  "how_to_earn": {
    keywords: ["necə", "qazanmaq", "xal", "almaq", "əldə", "qalib gəl"],
    responses: [
      "💰 Xal qazanın: Hər hansı oyun oynayaraq 🎮, günlük tədbirləri yerinə yetirməklə ✅, sorğularda yaxşı nəticə əldə etməklə 🧠, ekoloji seçim etməklə 🌱!",
      "Qazanmağın çoxlu yolu var! 🌟 Oyunlar oynayın, tədbirləri yerinə yetirin, eko-xalını yaxşılaşdırın və cəmiyyət tədbirlərinə qatılın!",
      "Xallar oyundan gəlir! 🎯 Oyunlar oynayın, çətinlikləri qəbul edin, ekoloji seçim edin, xal toplayın. Sonra məhsul üçün istifadə edin! 🎁"
    ]
  },
  "tshirt_merch": {
    keywords: ["tişört", "paltarlar", "geyim", "paltarlar", "keyd"],
    responses: [
      "👕 EarthEc T-Shirt məşhur mükafatdır (750xal)! Ekoloji müharib kimi görünün! Daha çoxu var da. 💚",
      "T-Şirtlərimiz və əlamətçi paltarları ekoloji maraqlıdır üçün mükəmməldir! Hamısını toplayın və gəzən EarthEc səfiri olun! 🌍👕",
      "Paltarlar axtarırsız? 👕 T-Şirtlər (750xal), Bileziklər (500xal) və Jaketlər (1000xal) əlçatandır. Ekoloji tutumunuzu ifadə edin! 💚"
    ]
  },
  "jacket_reward": {
    keywords: ["jaket", "palto", "premium", "ultimate", "bundle"],
    responses: [
      "🧥 Premium Jaket bizim ən yüksək səviyyə məhsuludur (1000xal yaxud 1500xal Bundle-ə)! Ultimate Bundle jaket + 6 digər məhsul ehtiva edir! 🎁",
      "Jaket fəxri nişanıdır! 🌟 1000+ xal qazanın yaxud Ultimate Bundle (1500xal) götürün jacke ÜLƏ başqa məhsullar üçün!",
      "🧥 Jaketlər ultimate eko-müharib statusudur! Əm xal qazanın, əm Bundle götürün. Tədbiş edilib mühafizəçi üçün açıqlama! 💚"
    ]
  }
};

export function ContactSection({ language = "az" }: { language?: "az" | "en" }) {
  const { toast } = useToast();
  const isEn = language === "en";
  const [chatMessages, setChatMessages] = useState<Message[]>([
    { id: "1", type: "bot", text: isEn ? "Hi! 👋 Ask me anything about EarthEc!" : "Salam! 👋 EarthEc haqqında hər şeyi sor!" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [usedResponses, setUsedResponses] = useState<Set<string>>(new Set());

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: isEn ? "Message sent! 🌿" : "Mesajınız göndərildi! 🌿",
      description: isEn ? "We'll get back to you shortly." : "Sizinlə tezliklə əlaqə saxlayacağıq.",
      duration: 3000,
      className: "bg-primary text-black border-none"
    });
    (e.target as HTMLFormElement).reset();
  };

  // Get unique response from category (avoids repeats)
  const getUniqueResponse = (responses: string[], categoryKey: string): string => {
    const key = `${categoryKey}_${chatMessages.length}`;
    const availableResponses = responses.filter(r => !usedResponses.has(`${categoryKey}_${r}`));
    
    if (availableResponses.length === 0) {
      setUsedResponses(new Set());
      return responses[Math.floor(Math.random() * responses.length)];
    }
    
    const chosen = availableResponses[Math.floor(Math.random() * availableResponses.length)];
    setUsedResponses(prev => new Set(prev).add(`${categoryKey}_${chosen}`));
    return chosen;
  };

  // Small talk detection
  const detectSmallTalk = (lower: string): string | null => {
    const smallTalk = isEn ? smallTalkEn : smallTalkAz;
    
    if (lower.includes("how are you") || lower.includes("how are ya") || lower.includes("how you")) {
      return getUniqueResponse(smallTalk["how_are_you"], "how_are_you");
    }
    if (lower.includes("who created") || lower.includes("who made") || lower.includes("developer")) {
      return getUniqueResponse(smallTalk["who_created_you"], "who_created_you");
    }
    if (lower.includes("are you smart") || lower.includes("intelligent")) {
      return getUniqueResponse(smallTalk["are_you_smart"], "are_you_smart");
    }
    if (lower.includes("interesting") || lower.includes("tell me something")) {
      return getUniqueResponse(smallTalk["interesting_fact"], "interesting_fact");
    }
    if (lower.includes("what can you") || lower.includes("what do you do")) {
      return getUniqueResponse(smallTalk["what_can_you_do"], "what_can_you_do");
    }
    if (lower.includes("joke") || lower.includes("funny")) {
      return getUniqueResponse(smallTalk["tell_joke"], "tell_joke");
    }
    return null;
  };

  const getBotResponse = (msg: string): string => {
    const lower = msg.toLowerCase().trim();
    const botData = isEn ? botKnowledgeEn : botKnowledgeAz;
    
    // Priority 1: Detect small talk & casual questions
    const smallTalkResponse = detectSmallTalk(lower);
    if (smallTalkResponse) return smallTalkResponse;
    
    // Priority 2: Exact keyword matching (higher priority to longer keywords)
    let bestMatch: BotCategory | null = null;
    let bestScore = 0;
    let bestCategoryKey = "";
    
    for (const [key, category] of Object.entries(botData)) {
      for (const keyword of category.keywords) {
        const keywordLower = keyword.toLowerCase();
        if (lower.includes(keywordLower)) {
          const score = keywordLower.length;
          if (score > bestScore) {
            bestScore = score;
            bestMatch = category;
            bestCategoryKey = key;
          }
        }
      }
    }
    
    if (bestMatch) {
      return getUniqueResponse(bestMatch.responses, bestCategoryKey);
    }
    
    // Priority 3: Fuzzy matching (partial word matching)
    for (const [key, category] of Object.entries(botData)) {
      for (const keyword of category.keywords) {
        const kw = keyword.toLowerCase();
        if (kw.length >= 3 && (kw.includes(lower.slice(0, 3)) || lower.includes(kw.slice(0, 3)))) {
          return getUniqueResponse(category.responses, key);
        }
      }
    }
    
    // Priority 4: Smart fallback with context-aware variety
    const fallbacks = isEn ? [
      "That's interesting! 🤔 I'm here to help with EarthEc questions. Ask me about games, rewards, or earning points!",
      "I didn't quite catch that. 🤓 Try asking about: Games 🎮, Rewards 🎁, Carbon Calculator ♻️, or Contact info!",
      "Hmm, interesting question! 💡 I specialize in EarthEc topics. What would you like to know?",
      "I'm still learning! 🌱 Ask me about games, rewards, sustainability, or how to get in touch with us!",
      "Not sure about that, but I'd love to help! 😊 Ask me about EarthEc, gaming, or eco-tips!"
    ] : [
      "Maraqlıdır! 🤔 EarthEc suallarında kömək edəm. Oyunlar, mükafatlar, xal haqqında sor!",
      "Tam anlamadım. 🤓 Sormağa cəhd et: Oyunlar 🎮, Mükafatlar 🎁, Karbon ♻️, Əlaqə!",
      "Maraqlı sual! 💡 EarthEc mövzularında mütəxəssişəm. Nə öyrənmək istərsin?",
      "Hələ öyrənirəm! 🌱 Oyunlar, mükafatlar, ekoloji məsləhətlər haqqında sor!",
      "Əmin deyiləm, amma kömək etmək istərim! 😊 EarthEc, oyunlar, eco-tips haqqında sor!"
    ];
    
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  };

  const handleChatSend = () => {
    if (!chatInput.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      type: "user",
      text: chatInput
    };

    setChatMessages(prev => [...prev, userMsg]);

    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        text: getBotResponse(chatInput)
      };
      setChatMessages(prev => [...prev, botMsg]);
    }, 300);

    setChatInput("");
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="container mx-auto px-4">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">{isEn ? "Contact " : "Bizimlə "}<span className="text-primary">{isEn ? "Us" : "Əlaqə"}</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              {isEn ? "Send us your suggestions and feedback." : "Təklif və iradlarınız üçün bizə yazın."}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
          <FadeIn delay={0.1}>
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                  <Mail className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{isEn ? "Email" : "Email"}</h3>
                  <p className="text-gray-400">info@earthec.org</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                  <Phone className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{isEn ? "Phone" : "Telefon"}</h3>
                  <p className="text-gray-400">+994 50 123 45 67</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{isEn ? "Address" : "Ünvan"}</h3>
                  <p className="text-gray-400">{isEn ? "Baku, Azerbaijan" : "Bakı, Azərbaycan"}</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <Card className="bg-[#111] border-white/10 p-2 shadow-2xl shadow-primary/5">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400 ml-1">Ad</label>
                      <Input required placeholder="Adınız" className="bg-black/50 border-white/10 h-12 focus:border-primary/50 focus:ring-primary/20 text-white" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400 ml-1">Soyad</label>
                      <Input required placeholder="Soyadınız" className="bg-black/50 border-white/10 h-12 focus:border-primary/50 focus:ring-primary/20 text-white" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Email</label>
                    <Input required type="email" placeholder="nümunə@email.com" className="bg-black/50 border-white/10 h-12 focus:border-primary/50 focus:ring-primary/20 text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Mesaj</label>
                    <Textarea required placeholder="Mesajınızı bura yazın..." className="bg-black/50 border-white/10 min-h-[150px] focus:border-primary/50 focus:ring-primary/20 text-white resize-none" />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-black hover:bg-primary/80 font-bold h-12 text-lg">
                    Göndər
                  </Button>
                </form>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* AI Chat Widget */}
        <FadeIn delay={0.5}>
          <div className="mt-20 max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">🤖 {isEn ? "Chat with Our AI" : "AI ilə Söhbət"}</h3>
              <p className="text-gray-400">{isEn ? "Get instant answers to your questions" : "Suallarınıza dərhal cavab alın"}</p>
            </div>
            <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/40">
              <CardContent className="p-6">
                <div className="bg-black/40 rounded-xl border border-primary/30 p-4 h-80 overflow-y-auto mb-4 space-y-4 scroll-smooth">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-xs px-4 py-2 rounded-lg text-sm ${
                          msg.type === "user"
                            ? "bg-primary text-black rounded-br-none"
                            : "bg-white/10 text-gray-200 rounded-bl-none border border-primary/30"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleChatSend()}
                    placeholder={isEn ? "Ask anything..." : "Hər şeyi sor..."}
                    className="flex-1 bg-white/5 border border-primary/30 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-primary/60"
                    data-testid="contact-chat-input"
                  />
                  <button
                    onClick={handleChatSend}
                    className="bg-primary text-black px-4 py-2 rounded-lg hover:bg-primary/90 transition-all font-semibold"
                    data-testid="contact-chat-send"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
