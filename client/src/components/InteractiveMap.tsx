import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { X } from "lucide-react";
import { FadeIn } from "./FadeIn";

interface Region {
  id: string;
  name: string;
  position: { x: number; y: number };
  info: string;
  ecoScore: number;
}

const regions: Region[] = [
  { id: "1", name: "Amazon", position: { x: 35, y: 45 }, info: "🌳 Lungs of Earth. Home to 10% of species. Faces deforestation.", ecoScore: 65 },
  { id: "2", name: "Oceans", position: { x: 50, y: 55 }, info: "🌊 Produce 50% of oxygen. Absorb CO2. Threatened by pollution.", ecoScore: 45 },
  { id: "3", name: "Arctic", position: { x: 50, y: 15 }, info: "❄️ Warming 3x faster. Critical for climate regulation.", ecoScore: 30 },
  { id: "4", name: "Coral Reefs", position: { x: 65, y: 50 }, info: "🪸 Biodiversity hotspots. Bleaching from warm water.", ecoScore: 35 },
  { id: "5", name: "Rainforests", position: { x: 45, y: 60 }, info: "🌿 Store massive carbon. Protecting them is crucial.", ecoScore: 50 },
  { id: "6", name: "Renewable Areas", position: { x: 25, y: 30 }, info: "⚡ Leading in green energy. Solar, wind power innovation.", ecoScore: 85 }
];

export function InteractiveMap({ language = "en" }: { language?: "en" | "az" }) {
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  return (
    <FadeIn>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">
          🌍 {language === "en" ? "Global Ecology Map" : "Qlobal Ekoloji Xəritəsi"}
        </h2>

        <Card className="bg-[#111] border-primary/40 overflow-hidden">
          <CardContent className="p-0 relative">
            <div className="relative w-full bg-gradient-to-br from-blue-900/30 to-green-900/30 aspect-video">
              {/* Background grid */}
              <svg className="absolute inset-0 w-full h-full" style={{ background: "url('data:image/svg+xml,%3Csvg%20width=%2740%20height=%2740%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Ccircle%20cx=%2720%20cy=%2720%20r=%271%20fill=%27%2300ff7f%27%20opacity=%270.1%27/%3E%3C/svg%3E')" }}>
                <defs>
                  <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0088ff" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#00ff7f" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <rect width="100%" height="100%" fill="url(#mapGradient)" />
              </svg>

              {/* Interactive regions */}
              {regions.map((region) => (
                <button
                  key={region.id}
                  onClick={() => setSelectedRegion(region)}
                  onMouseEnter={() => setHoveredRegion(region.id)}
                  onMouseLeave={() => setHoveredRegion(null)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all"
                  style={{ left: `${region.position.x}%`, top: `${region.position.y}%` }}
                  data-testid={`map-region-${region.id}`}
                >
                  <div
                    className={`flex items-center justify-center rounded-full font-bold cursor-pointer transition-all ${
                      hoveredRegion === region.id || selectedRegion?.id === region.id
                        ? "w-16 h-16 bg-primary/40 text-white scale-125 shadow-lg"
                        : "w-12 h-12 bg-primary/20 text-primary hover:bg-primary/30"
                    } border-2 border-primary`}
                  >
                    <span className="text-xl">{region.name.slice(0, 2)}</span>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Info Panel */}
        {selectedRegion && (
          <Card className="mt-8 bg-gradient-to-r from-primary/10 to-transparent border-primary/40 relative">
            <button
              onClick={() => setSelectedRegion(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-white mb-3">{selectedRegion.name}</h3>
              <p className="text-gray-300 text-lg mb-4">{selectedRegion.info}</p>
              <div className="flex items-center gap-4">
                <span className="text-gray-400">Eco Health:</span>
                <div className="flex-1 bg-white/10 rounded-full h-3 max-w-xs">
                  <div
                    className={`h-3 rounded-full transition-all ${
                      selectedRegion.ecoScore > 70
                        ? "bg-green-500"
                        : selectedRegion.ecoScore > 40
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${selectedRegion.ecoScore}%` }}
                  />
                </div>
                <span className="text-primary font-bold">{selectedRegion.ecoScore}%</span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </FadeIn>
  );
}
