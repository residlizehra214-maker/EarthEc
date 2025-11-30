import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FadeIn } from "./FadeIn";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";

const features = [
  {
    icon: "🌱",
    title: "Green Garden",
    titleAZ: "Yaşıl Bağça",
    description: "Watch your virtual garden grow as you complete eco-actions",
    descriptionAZ: "Ekoloji əməliyyatlarını tamamlayaraq virtual bağçanızı böyütün",
    link: "/garden",
    linkEn: "/en/garden"
  },
  {
    icon: "🎯",
    title: "Daily Missions",
    titleAZ: "Gündəlik Missiyalar",
    description: "Complete challenges and earn points to unlock rewards",
    descriptionAZ: "Tapşırıqları tamamlayıb xal qazanın və mükafatları açın",
    link: "/gamehub",
    linkEn: "/en/gamehub"
  },
  {
    icon: "🎮",
    title: "Mini Games",
    titleAZ: "Mini Oyunlar",
    description: "Learn while having fun with interactive eco games",
    descriptionAZ: "İnteraktiv ekoloji oyunlarla eğlənərək öyrənin",
    link: "/gamehub",
    linkEn: "/en/gamehub"
  },
  {
    icon: "🏆",
    title: "Leaderboards",
    titleAZ: "Liderlik Listi",
    description: "Compete with friends and earn exclusive badges",
    descriptionAZ: "Dostlarınız ilə yarışın və eksklusiv nişanlar qazanın",
    link: "/gamehub",
    linkEn: "/en/gamehub"
  },
  {
    icon: "📊",
    title: "Impact Tracking",
    titleAZ: "Təsir İzləmə",
    description: "See your real environmental impact in real-time",
    descriptionAZ: "Həqiqi ətraf mühit təsirini real vaxtda görün",
    link: "/gamehub",
    linkEn: "/en/gamehub"
  },
  {
    icon: "🏪",
    title: "Rewards Shop",
    titleAZ: "Mükafatlar Mağazası",
    description: "Exchange points for real eco-friendly merchandise",
    descriptionAZ: "Xalları həqiqi ekoloji məhsulları almağa dəyişin",
    link: "/rewards",
    linkEn: "/en/rewards"
  }
];

export function GamificationShowcase({ language = "en" }: { language?: "en" | "az" }) {
  const [, navigate] = useLocation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <FadeIn>
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🎮 {language === "en" ? "Gamified Experience" : "Oyunlaşdırılmış Təcrübə"}
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              {language === "en"
                ? "Take action, earn points, and compete with friends while saving the planet!"
                : "Fəaliyyət göstərə, xal qaza və planetin qurtuluşuna kömək edin!"}
            </p>
          </div>

          {/* Features Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                onClick={() => navigate(language === "en" ? feature.linkEn : feature.link)}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/40 hover:border-primary/80 transition-all cursor-pointer group h-full hover:shadow-2xl hover:shadow-primary/30 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
                  </div>
                  <CardContent className="p-6 h-full flex flex-col justify-between relative z-10">
                    <div>
                      <motion.div 
                        className="text-5xl mb-4 inline-block"
                        whileHover={{ rotate: 8, scale: 1.15 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      >
                        {feature.icon}
                      </motion.div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors duration-300">
                        {language === "en" ? feature.title : feature.titleAZ || feature.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{language === "en" ? feature.description : feature.descriptionAZ || feature.description}</p>
                    </div>
                    <motion.div 
                      className="mt-4 text-primary text-sm font-bold flex items-center gap-2"
                      whileHover={{ x: 6 }}
                    >
                      {language === "en" ? "Explore" : "Kəş Et"} 
                      <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 2, repeat: Infinity }}>→</motion.span>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Section - Premium Animation */}
          <motion.div
            className="bg-gradient-to-r from-primary/30 to-blue-500/20 border border-primary/60 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden group"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-blue-500/5 to-transparent" />
            </div>
            <motion.div 
              className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl hidden md:block"
              animate={{ y: [0, 15, 0], x: [0, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative z-10">
              <motion.h3 
                className="text-3xl md:text-4xl font-bold text-white mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {language === "en" ? "Ready to Make an Impact?" : "Təsir Yaratmağa Hazırsınız?"}
              </motion.h3>
              <motion.p 
                className="text-gray-200 mb-8 max-w-xl mx-auto text-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                {language === "en"
                  ? "Join thousands of eco-warriors making a real difference. Start your journey today!"
                  : "Həqiqi fərq yaratmağa çalışan minlərlə eko-dövsü-lərinə qatılın!"}
              </motion.p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => navigate(language === "en" ? "/en/gamehub" : "/gamehub")}
                  className="bg-primary text-black hover:bg-primary/90 text-lg px-12 py-7 rounded-full font-bold shadow-[0_0_30px_rgba(0,255,127,0.5)] hover:shadow-[0_0_50px_rgba(0,255,127,0.8)] transition-all"
                >
                  {language === "en" ? "Enter Game Hub" : "Oyun Mərkəzinə Daxil Olun"} 
                  <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 2, repeat: Infinity }}>→</motion.span>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </FadeIn>
  );
}
