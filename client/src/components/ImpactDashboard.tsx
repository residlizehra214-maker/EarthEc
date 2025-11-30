import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "./FadeIn";
import { Leaf, Droplet, Zap, Recycle, Trees } from "lucide-react";

export function ImpactDashboard({ language = "en" }: { language?: "en" | "az" }) {
  const [stats] = useState({
    plastic: 24.5,
    paper: 15.8,
    water: 450,
    energy: 82,
    co2: 156.3,
    trees: 5
  });

  return (
    <FadeIn>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8">
          📊 {language === "en" ? "Your Environmental Impact" : "Sizin Ekoloji Təsiri"}
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Plastic Recycled */}
          <Card className="bg-gradient-to-br from-blue-900/20 to-blue-900/5 border-primary/40">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Recycle className="w-6 h-6 text-primary" />
                  <h3 className="text-lg font-bold text-white">{language === "en" ? "Plastic Recycled" : "Təmizlənmiş Plastik"}</h3>
                </div>
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{stats.plastic} kg</div>
              <div className="bg-white/10 rounded-full h-2 mb-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "65%" }} />
              </div>
              <p className="text-sm text-gray-400">{language === "en" ? "Equal to 490 plastic bottles" : "490 plastik butelkaya bərabərdir"}</p>
            </CardContent>
          </Card>

          {/* Water Saved */}
          <Card className="bg-gradient-to-br from-cyan-900/20 to-cyan-900/5 border-primary/40">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Droplet className="w-6 h-6 text-blue-400" />
                <h3 className="text-lg font-bold text-white">{language === "en" ? "Water Saved" : "Qənaət Edilən Su"}</h3>
              </div>
              <div className="text-3xl font-bold text-blue-400 mb-2">{stats.water} L</div>
              <div className="bg-white/10 rounded-full h-2 mb-2">
                <div className="bg-blue-400 h-2 rounded-full" style={{ width: "45%" }} />
              </div>
              <p className="text-sm text-gray-400">{language === "en" ? "90 5-minute showers worth" : "90 dəqiqəlik duş dəyərində"}</p>
            </CardContent>
          </Card>

          {/* CO2 Reduced */}
          <Card className="bg-gradient-to-br from-green-900/20 to-green-900/5 border-primary/40">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Leaf className="w-6 h-6 text-green-400" />
                <h3 className="text-lg font-bold text-white">{language === "en" ? "CO₂ Reduced" : "CO₂ Azaldılıb"}</h3>
              </div>
              <div className="text-3xl font-bold text-green-400 mb-2">{stats.co2} kg</div>
              <div className="bg-white/10 rounded-full h-2 mb-2">
                <div className="bg-green-400 h-2 rounded-full" style={{ width: "55%" }} />
              </div>
              <p className="text-sm text-gray-400">{language === "en" ? "Equivalent to driving 400 miles less" : "400 mil az sürüşdürmək kimi"}</p>
            </CardContent>
          </Card>

          {/* Energy Saved */}
          <Card className="bg-gradient-to-br from-yellow-900/20 to-yellow-900/5 border-primary/40">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h3 className="text-lg font-bold text-white">{language === "en" ? "Energy Saved" : "Qənaət Edilən Enerji"}</h3>
              </div>
              <div className="text-3xl font-bold text-yellow-400 mb-2">{stats.energy} kWh</div>
              <div className="bg-white/10 rounded-full h-2 mb-2">
                <div className="bg-yellow-400 h-2 rounded-full" style={{ width: "40%" }} />
              </div>
              <p className="text-sm text-gray-400">{language === "en" ? "Day's worth of LED lighting" : "LED işığının gün ekvivalenti"}</p>
            </CardContent>
          </Card>

          {/* Trees Planted */}
          <Card className="bg-gradient-to-br from-emerald-900/20 to-emerald-900/5 border-primary/40">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Trees className="w-6 h-6 text-emerald-400" />
                <h3 className="text-lg font-bold text-white">{language === "en" ? "Trees Planted" : "Əkilən Ağaclar"}</h3>
              </div>
              <div className="text-3xl font-bold text-emerald-400 mb-2">{stats.trees} 🌱</div>
              <div className="bg-white/10 rounded-full h-2 mb-2">
                <div className="bg-emerald-400 h-2 rounded-full" style={{ width: "25%" }} />
              </div>
              <p className="text-sm text-gray-400">{language === "en" ? "100kg CO₂ absorbed yearly" : "Hər il 100kg CO₂ udulur"}</p>
            </CardContent>
          </Card>

          {/* Overall Score */}
          <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/60">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-white mb-4">{language === "en" ? "Overall Eco Score" : "Ümumi Eko Skoru"}</h3>
              <div className="text-5xl font-bold text-primary mb-2">78/100</div>
              <div className="bg-white/10 rounded-full h-3 mb-3">
                <div className="bg-primary h-3 rounded-full" style={{ width: "78%" }} />
              </div>
              <p className="text-sm text-gray-400">{language === "en" ? "Excellent! Keep it up! 🌟" : "Əla! Davam edin! 🌟"}</p>
            </CardContent>
          </Card>
        </div>

        {/* Comparison */}
        <Card className="bg-primary/10 border-primary/40 p-6 mt-6">
          <h3 className="text-lg font-bold text-white mb-4">🌍 {language === "en" ? "Your Impact vs Global Average" : "Sizin Təsir vs Qlobal Orta"}</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-400 mb-2">{language === "en" ? "You" : "Siz"}</p>
              <div className="text-3xl font-bold text-primary">↓ 45% CO₂</div>
            </div>
            <div>
              <p className="text-gray-400 mb-2">{language === "en" ? "Global Average" : "Qlobal Orta"}</p>
              <div className="text-3xl font-bold text-gray-400">→ 0% Change</div>
            </div>
          </div>
        </Card>
      </div>
    </FadeIn>
  );
}
