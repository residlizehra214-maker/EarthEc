import { GreenGarden } from "@/components/GreenGarden";
import { FadeIn } from "@/components/FadeIn";
import { motion } from "framer-motion";

export default function GreenGardenPage() {
  return (
    <div className="min-h-screen bg-black text-foreground relative overflow-hidden py-20">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-20 bg-black" />
      <motion.div
        className="absolute inset-0 -z-20 bg-gradient-to-br from-green-900/30 via-black to-emerald-900/20"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      
      {/* Animated Glow Orbs - Garden Theme */}
      <motion.div 
        className="absolute top-1/4 left-1/3 w-96 h-96 bg-green-500/15 rounded-full blur-[120px] pointer-events-none"
        animate={{ y: [0, 40, 0], x: [-30, 30, -30] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-[100px] pointer-events-none"
        animate={{ y: [0, -40, 0], x: [30, -30, 30] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute top-1/2 right-1/3 w-72 h-72 bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none"
        animate={{ y: [0, 35, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <FadeIn>
          <GreenGarden language="az" />
        </FadeIn>
      </div>
    </div>
  );
}

export function GreenGardenPageEnglish() {
  return (
    <div className="min-h-screen bg-black text-foreground relative overflow-hidden py-20">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-20 bg-black" />
      <motion.div
        className="absolute inset-0 -z-20 bg-gradient-to-br from-green-900/30 via-black to-emerald-900/20"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      
      {/* Animated Glow Orbs - Garden Theme */}
      <motion.div 
        className="absolute top-1/4 left-1/3 w-96 h-96 bg-green-500/15 rounded-full blur-[120px] pointer-events-none"
        animate={{ y: [0, 40, 0], x: [-30, 30, -30] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-[100px] pointer-events-none"
        animate={{ y: [0, -40, 0], x: [30, -30, 30] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute top-1/2 right-1/3 w-72 h-72 bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none"
        animate={{ y: [0, 35, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <FadeIn>
          <GreenGarden language="en" />
        </FadeIn>
      </div>
    </div>
  );
}
