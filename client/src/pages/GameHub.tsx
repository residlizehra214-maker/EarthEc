import { EcoMissions } from "@/components/EcoMissions";
import { EcoLeaderboard } from "@/components/EcoLeaderboard";
import { ImpactDashboard } from "@/components/ImpactDashboard";
import { InteractiveGames } from "@/components/InteractiveGames";
import { FadeIn } from "@/components/FadeIn";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gamingBg from "@assets/generated_images/epic_eco_gaming_arena_background.png";

export default function GameHub() {
  const [activeTab, setActiveTab] = useState("missions");

  const tabs = [
    { id: "missions", label: "🎯 Missions", title: "Eco Missions", emoji: "🎯" },
    { id: "games", label: "🎮 Games", title: "Mini-Games", emoji: "🎮" },
    { id: "impact", label: "📊 Impact", title: "Your Impact", emoji: "📊" },
    { id: "leaderboard", label: "🏆 Leaderboard", title: "Leaderboard", emoji: "🏆" }
  ];

  return (
    <div className="min-h-screen text-foreground relative overflow-hidden">
      {/* Layered Animated Background */}
      <div className="absolute inset-0 -z-20 bg-black" />
      
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${gamingBg})` }}
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        {/* Multi-layer Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/80" />
        
        {/* Animated Glow Orbs */}
        <motion.div 
          className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none"
          animate={{ y: [0, 30, 0], x: [-20, 20, -20] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/15 rounded-full blur-[100px] pointer-events-none"
          animate={{ y: [0, -30, 0], x: [20, -20, 20] }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-1/3 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-[90px] pointer-events-none"
          animate={{ y: [0, 25, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </motion.div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <FadeIn>
          {/* Epic Header */}
          <motion.div 
            className="text-center mb-16 relative"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Animated Background Glow */}
            <motion.div 
              className="absolute -inset-20 bg-gradient-to-r from-primary/20 via-blue-500/20 to-primary/20 rounded-3xl blur-3xl opacity-0"
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            <motion.div 
              className="text-7xl md:text-8xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-primary relative z-10"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {tabs.find(t => t.id === activeTab)?.emoji || "🎮"} {tabs.find(t => t.id === activeTab)?.title || "Game Hub"}
            </motion.div>
            
            <motion.p 
              className="text-xl text-gray-300 relative z-10 font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              🌍 Oyunla, öyrən, xal qaza, planet xilas et!
            </motion.p>
          </motion.div>
        </FadeIn>

        {/* Tab Navigation - Premium Style */}
        <motion.div 
          className="flex flex-wrap gap-3 justify-center mb-16 backdrop-blur-md bg-black/30 p-6 rounded-2xl border border-primary/40 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {tabs.map((tab, idx) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-8 py-3 rounded-full font-bold transition-all overflow-hidden group`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Background */}
              <div className={`absolute inset-0 transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-primary to-emerald-400"
                  : "bg-white/5 group-hover:bg-white/15"
              }`} />
              
              {/* Shimmer Effect on Hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                activeTab === tab.id ? "hidden" : "bg-gradient-to-r from-transparent via-white/20 to-transparent"
              }`} />

              {/* Text */}
              <span className={`relative text-lg font-bold transition-colors ${
                activeTab === tab.id
                  ? "text-black"
                  : "text-gray-300 group-hover:text-primary"
              }`}>
                {tab.label}
              </span>

              {/* Active Indicator */}
              {activeTab === tab.id && (
                <motion.div 
                  className="absolute -bottom-1 left-0 right-0 h-1 bg-emerald-400 rounded-full"
                  layoutId="activeTab"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        <div className="mt-12">
          {activeTab === "missions" && <EcoMissions language="az" />}
          {activeTab === "games" && <InteractiveGames language="az" />}
          {activeTab === "impact" && <ImpactDashboard language="az" />}
          {activeTab === "leaderboard" && <EcoLeaderboard language="az" />}
        </div>
      </div>
    </div>
  );
}

export function GameHubEnglish() {
  const [activeTab, setActiveTab] = useState("missions");

  const tabs = [
    { id: "missions", label: "🎯 Missions", title: "Eco Missions", emoji: "🎯" },
    { id: "games", label: "🎮 Games", title: "Mini-Games", emoji: "🎮" },
    { id: "impact", label: "📊 Impact", title: "Your Impact", emoji: "📊" },
    { id: "leaderboard", label: "🏆 Leaderboard", title: "Leaderboard", emoji: "🏆" }
  ];

  return (
    <div className="min-h-screen text-foreground relative overflow-hidden">
      {/* Layered Animated Background */}
      <div className="absolute inset-0 -z-20 bg-black" />
      
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${gamingBg})` }}
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        {/* Multi-layer Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/80" />
        
        {/* Animated Glow Orbs */}
        <motion.div 
          className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none"
          animate={{ y: [0, 30, 0], x: [-20, 20, -20] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/15 rounded-full blur-[100px] pointer-events-none"
          animate={{ y: [0, -30, 0], x: [20, -20, 20] }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-1/3 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-[90px] pointer-events-none"
          animate={{ y: [0, 25, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </motion.div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <FadeIn>
          {/* Epic Header */}
          <motion.div 
            className="text-center mb-16 relative"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Animated Background Glow */}
            <motion.div 
              className="absolute -inset-20 bg-gradient-to-r from-primary/20 via-blue-500/20 to-primary/20 rounded-3xl blur-3xl opacity-0"
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            <motion.div 
              className="text-7xl md:text-8xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-primary relative z-10"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {tabs.find(t => t.id === activeTab)?.emoji || "🎮"} {tabs.find(t => t.id === activeTab)?.title || "Game Hub"}
            </motion.div>
            
            <motion.p 
              className="text-xl text-gray-300 relative z-10 font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              🌍 Play, Learn, Earn Points, Save the Planet!
            </motion.p>
          </motion.div>
        </FadeIn>

        {/* Tab Navigation - Premium Style */}
        <motion.div 
          className="flex flex-wrap gap-3 justify-center mb-16 backdrop-blur-md bg-black/30 p-6 rounded-2xl border border-primary/40 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {tabs.map((tab, idx) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-8 py-3 rounded-full font-bold transition-all overflow-hidden group`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Background */}
              <div className={`absolute inset-0 transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-primary to-emerald-400"
                  : "bg-white/5 group-hover:bg-white/15"
              }`} />
              
              {/* Shimmer Effect on Hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                activeTab === tab.id ? "hidden" : "bg-gradient-to-r from-transparent via-white/20 to-transparent"
              }`} />

              {/* Text */}
              <span className={`relative text-lg font-bold transition-colors ${
                activeTab === tab.id
                  ? "text-black"
                  : "text-gray-300 group-hover:text-primary"
              }`}>
                {tab.label}
              </span>

              {/* Active Indicator */}
              {activeTab === tab.id && (
                <motion.div 
                  className="absolute -bottom-1 left-0 right-0 h-1 bg-emerald-400 rounded-full"
                  layoutId="activeTab"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        <div className="mt-12">
          {activeTab === "missions" && <EcoMissions language="en" />}
          {activeTab === "games" && <InteractiveGames language="en" />}
          {activeTab === "impact" && <ImpactDashboard language="en" />}
          {activeTab === "leaderboard" && <EcoLeaderboard language="en" />}
        </div>
      </div>
    </div>
  );
}
