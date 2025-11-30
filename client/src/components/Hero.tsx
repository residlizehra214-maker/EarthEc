import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@assets/generated_images/dark_ecological_hero_background_with_glowing_green_elements.png";
import { useEffect, useState } from "react";

export function Hero({ language = "az" }: { language?: "az" | "en" }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    
    // Only add mouse listener on desktop to save battery/performance on mobile
    if (window.matchMedia("(min-width: 768px)").matches) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToInfo = () => {
    document.getElementById("info")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Parallax Background Image - Optimized for Mobile */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center z-0 will-change-transform"
        style={{ 
          backgroundImage: `url(${heroImage})`,
          // Only apply parallax on desktop to avoid jitter on mobile scroll
          y: typeof window !== 'undefined' && window.matchMedia("(min-width: 768px)").matches ? y : 0,
          scale: 1.1
        }}
      >
        <div className="absolute inset-0 bg-black/50" /> {/* Overlay */}
      </motion.div>

      {/* Interactive Particles/Glows - Desktop Only for Performance */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden md:block">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px]"
          animate={{ 
            x: mousePosition.x * 50,
            y: mousePosition.y * 50,
          }}
          transition={{ type: "spring", damping: 50, stiffness: 400 }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]"
          animate={{ 
            x: mousePosition.x * -30,
            y: mousePosition.y * -30,
          }}
          transition={{ type: "spring", damping: 50, stiffness: 400 }}
        />
      </div>

      {/* Static Glows for Mobile - High Performance */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none md:hidden">
        <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-primary/10 rounded-full blur-[60px]" />
        <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-blue-500/10 rounded-full blur-[80px]" />
      </div>

      {/* Content */}
      <motion.div 
        className="container relative z-10 px-4 text-center"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Animated Heading */}
          <motion.div className="relative mb-6 inline-block">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white font-display leading-tight tracking-tight">
              {language === "en" ? "Protect Our " : "Planetimizi "}
              <motion.span 
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-300 to-primary inline-block"
                animate={{ 
                  backgroundPosition: ["0%", "100%", "0%"]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                {language === "en" ? "Planet" : "Qoruyaq"}
              </motion.span>
              <motion.span 
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="inline-block ml-3"
              >
                🌍
              </motion.span>
            </h1>
            
            {/* Glow Background */}
            <motion.div 
              className="absolute -inset-10 bg-gradient-to-r from-primary/30 via-transparent to-blue-500/30 rounded-3xl blur-3xl -z-10"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>

          {/* Animated Subtitle */}
          <motion.p 
            className="text-lg md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            {language === "en" 
              ? "Build a cleaner, greener, and more sustainable world for future generations. Your " 
              : "Gələcək nəsillər üçün daha təmiz, daha yaşıl və daha davamlı bir dünya quraq. Sənin "
            }
            <motion.span 
              className="text-primary font-bold"
              animate={{ color: ["#00ff7f", "#00ffff", "#00ff7f"] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {language === "en" ? "single step" : "bir addımın"}
            </motion.span> 
            {language === "en" ? " can change everything." : " hər şeyi dəyişə bilər."}
          </motion.p>

          {/* CTA Buttons with Enhanced Animations */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.div
              whileHover={{ scale: 1.08, boxShadow: "0 0 60px rgba(0,255,127,0.8)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={scrollToInfo}
                className="bg-primary text-black hover:bg-primary/90 text-lg px-10 py-7 rounded-full font-bold shadow-[0_0_30px_rgba(0,255,127,0.5)] transition-all"
              >
                {language === "en" ? "Explore Now" : "Kəşf Et"}
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.08, borderColor: "rgba(0,255,127,0.8)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="outline"
                onClick={() => document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" })}
                className="border-white/40 bg-white/5 text-white hover:bg-white/10 text-lg px-10 py-7 rounded-full font-medium backdrop-blur-md transition-all"
              >
                {language === "en" ? "Test Your Knowledge" : "Biliklərini Yoxla"}
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 cursor-pointer hover:text-primary transition-colors p-4"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={scrollToInfo}
      >
        <ArrowDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
}
