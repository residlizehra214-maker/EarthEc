import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeIn } from "./FadeIn";
import { Trash2 } from "lucide-react";

interface PlantItem {
  id: string;
  emoji: string;
  name: string;
  nameAZ: string;
  x: number;
  y: number;
  unlocked: boolean;
  requiredLevel: number;
}

interface AvailablePlant {
  emoji: string;
  name: string;
  nameAZ: string;
  requiredLevel: number;
}

const availablePlants: AvailablePlant[] = [
  { emoji: "🌱", name: "Sprout", nameAZ: "Cücə", requiredLevel: 0 },
  { emoji: "🌿", name: "Leaves", nameAZ: "Yarpaqlar", requiredLevel: 0 },
  { emoji: "🌾", name: "Grain", nameAZ: "Dənə", requiredLevel: 1 },
  { emoji: "🌻", name: "Sunflower", nameAZ: "Günəbaxan", requiredLevel: 1 },
  { emoji: "🌹", name: "Rose", nameAZ: "Qızılgül", requiredLevel: 2 },
  { emoji: "🌺", name: "Hibiscus", nameAZ: "Hibiskus", requiredLevel: 2 },
  { emoji: "🌷", name: "Tulip", nameAZ: "Lalə", requiredLevel: 3 },
  { emoji: "🌸", name: "Cherry", nameAZ: "Alça", requiredLevel: 3 },
  { emoji: "🌲", name: "Tree", nameAZ: "Ağac", requiredLevel: 2 },
  { emoji: "🌳", name: "Forest", nameAZ: "Meşə", requiredLevel: 3 },
  { emoji: "🍀", name: "Clover", nameAZ: "Yonca", requiredLevel: 1 },
  { emoji: "🌼", name: "Daisy", nameAZ: "Papatya", requiredLevel: 2 },
];

export function GardenBuilder({ language = "en", gardenLevel = 2 }: { language?: "en" | "az"; gardenLevel?: number }) {
  const [plants, setPlants] = useState<PlantItem[]>([]);
  const [selectedPlant, setSelectedPlant] = useState<AvailablePlant | null>(null);
  const [draggedPlant, setDraggedPlant] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("customGarden");
    if (saved) {
      setPlants(JSON.parse(saved));
    }
  }, []);

  const unlockedPlants = availablePlants.filter(p => p.requiredLevel <= gardenLevel);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!selectedPlant) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const newPlant: PlantItem = {
      id: `plant-${Date.now()}`,
      emoji: selectedPlant.emoji,
      name: selectedPlant.name,
      nameAZ: selectedPlant.nameAZ,
      x,
      y,
      unlocked: true,
      requiredLevel: selectedPlant.requiredLevel,
    };

    const updated = [...plants, newPlant];
    setPlants(updated);
    localStorage.setItem("customGarden", JSON.stringify(updated));
  };

  const removePlant = (id: string) => {
    const updated = plants.filter(p => p.id !== id);
    setPlants(updated);
    localStorage.setItem("customGarden", JSON.stringify(updated));
  };

  const clearGarden = () => {
    setPlants([]);
    localStorage.setItem("customGarden", JSON.stringify([]));
  };

  return (
    <FadeIn>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            🎨 {language === "en" ? "Build Your Garden" : "Bağçanızı Qurun"}
          </h2>
          <p className="text-gray-400 mb-6">
            {language === "en"
              ? "Click on plants below, then click on the garden to place them. Drag plants to move."
              : "Aşağıdakı bitkilərə klikləyin, sonra onları yerləşdirmək üçün bağçaya klikləyin."}
          </p>
        </div>

        {/* Garden Canvas */}
        <Card className="bg-gradient-to-b from-green-900/30 to-blue-900/30 border-primary/40 overflow-hidden">
          <CardContent className="p-0">
            <div
              onClick={handleCanvasClick}
              className="relative w-full h-96 bg-gradient-to-b from-sky-900 to-green-900 cursor-crosshair border-2 border-primary/20 hover:border-primary/40 transition-all"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(0, 255, 127, 0.1) 49px, rgba(0, 255, 127, 0.1) 50px)",
              }}
            >
              {/* Placed Plants */}
              {plants.map(plant => (
                <div
                  key={plant.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-move hover:scale-125 transition-all"
                  style={{
                    left: `${plant.x}%`,
                    top: `${plant.y}%`,
                  }}
                  title={language === "en" ? plant.name : plant.nameAZ}
                >
                  <div className="text-4xl select-none">{plant.emoji}</div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removePlant(plant.id);
                    }}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}

              {/* Empty State */}
              {plants.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <div className="text-5xl mb-2">🪴</div>
                    <div className="text-sm">{language === "en" ? "Select a plant and click here" : "Bitki seçin və burada klikləyin"}</div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Plant Selection */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-white">
              {language === "en" ? "Available Plants" : "Mövcud Bitkilər"} ({unlockedPlants.length})
            </h3>
            {plants.length > 0 && (
              <Button
                onClick={clearGarden}
                className="bg-red-600/20 border border-red-500 text-red-400 hover:bg-red-600/40"
              >
                {language === "en" ? "Clear Garden" : "Bağçanı Təmizlə"}
              </Button>
            )}
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {unlockedPlants.map((plant, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPlant(plant)}
                className={`p-4 rounded-lg border-2 transition-all text-center ${
                  selectedPlant?.emoji === plant.emoji
                    ? "bg-primary/30 border-primary scale-105"
                    : "bg-white/5 border-primary/30 hover:border-primary/50 hover:bg-white/10"
                }`}
                title={language === "en" ? plant.name : plant.nameAZ}
              >
                <div className="text-3xl mb-2">{plant.emoji}</div>
                <div className="text-xs text-gray-300">{language === "en" ? plant.name : plant.nameAZ}</div>
                {plant.requiredLevel > 0 && (
                  <div className="text-xs text-primary mt-1">Lvl {plant.requiredLevel}</div>
                )}
              </button>
            ))}
          </div>

          {/* Locked Plants Info */}
          {availablePlants.length > unlockedPlants.length && (
            <Card className="bg-primary/10 border-primary/40 mt-6 p-4">
              <p className="text-sm text-gray-300">
                🔒 {language === "en"
                  ? `Unlock ${availablePlants.length - unlockedPlants.length} more plants by reaching higher levels!`
                  : `${availablePlants.length - unlockedPlants.length} daha çox bitki daha yüksək səviyyələrə çataraq açın!`}
              </p>
            </Card>
          )}
        </div>

        {/* Garden Stats */}
        <Card className="bg-gradient-to-r from-primary/20 to-blue-500/10 border-primary/40">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{plants.length}</div>
                <div className="text-sm text-gray-400">{language === "en" ? "Plants Placed" : "Yerləşdirilmiş Bitkilər"}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{unlockedPlants.length}</div>
                <div className="text-sm text-gray-400">{language === "en" ? "Available" : "Mövcud"}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{availablePlants.length - unlockedPlants.length}</div>
                <div className="text-sm text-gray-400">{language === "en" ? "Locked" : "Kilitli"}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tips */}
        <Card className="bg-primary/10 border-primary/40">
          <CardContent className="p-6">
            <h4 className="text-lg font-bold text-primary mb-3">💡 {language === "en" ? "Tips" : "Məsləhətlər"}</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• {language === "en" ? "Click any plant button to select it" : "Hər bir bitki düyməsinə klikləyin"}</li>
              <li>• {language === "en" ? "Click on the garden to place selected plants" : "Seçilmiş bitkiləri yerləşdirmək üçün bağçaya klikləyin"}</li>
              <li>• {language === "en" ? "Hover over plants to delete them with the X button" : "Bitkilərin üstünə gəlib X düyməsi ilə silin"}</li>
              <li>• {language === "en" ? "Your garden is automatically saved!" : "Bağçanız avtomatik olaraq saxlanılır!"}</li>
              <li>• {language === "en" ? "Unlock more plants by leveling up in the main garden!" : "Ana bağçada səviyyə artıraraq daha çox bitki açın!"}</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </FadeIn>
  );
}
