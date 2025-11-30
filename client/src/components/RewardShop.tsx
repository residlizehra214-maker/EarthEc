import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeIn } from "./FadeIn";
import { ShoppingCart, Gift } from "lucide-react";

interface Reward {
  id: string;
  name: string;
  description: string;
  points: number;
  category: string;
  image: string;
  stock: number;
}

interface RewardWithAZ extends Reward {
  nameAZ?: string;
  descriptionAZ?: string;
}

const rewards: RewardWithAZ[] = [
  {
    id: "1",
    name: "EarthEc T-Shirt",
    nameAZ: "EarthEc Tişört",
    description: "Premium organic cotton tee with neon green logo",
    descriptionAZ: "Neon yaşıl logolu premium organik pambıq tişört",
    points: 500,
    category: "Apparel",
    image: "👕",
    stock: 45
  },
  {
    id: "2",
    name: "Eco Jacket",
    nameAZ: "Ekoloji Ceket",
    description: "Sustainable fabric jacket for outdoor adventures",
    descriptionAZ: "Açıq hava macəraları üçün davamlı parça ceket",
    points: 1200,
    category: "Apparel",
    image: "🧥",
    stock: 20
  },
  {
    id: "3",
    name: "Bamboo Bracelet",
    nameAZ: "Bambuk Bilə",
    description: "Handmade eco-friendly bracelet",
    descriptionAZ: "Əl ilə hazırlanmış ekoloji dostu bilə",
    points: 250,
    category: "Accessories",
    image: "💚",
    stock: 150
  },
  {
    id: "4",
    name: "Eco Pen Set",
    nameAZ: "Ekoloji Qələm Seti",
    description: "5 sustainable bamboo pens",
    descriptionAZ: "5 davamlı bambuk qələm",
    points: 180,
    category: "Office",
    image: "✏️",
    stock: 80
  },
  {
    id: "5",
    name: "Recycled Notebook",
    nameAZ: "Geri Dönüşdürülmüş Defter",
    description: "100% recycled paper notebook with seed bookmarks",
    descriptionAZ: "100% geri dönüşdürülmüş kağız defter, toxum əlfəcinləri ilə",
    points: 150,
    category: "Office",
    image: "📓",
    stock: 120
  },
  {
    id: "6",
    name: "Logo Water Bottle",
    nameAZ: "Logo Su Şişəsi",
    description: "Reusable stainless steel bottle",
    descriptionAZ: "Dəfələrlə istifadə oluna biləcək paslanmayan polad şişə",
    points: 350,
    category: "Accessories",
    image: "🌿",
    stock: 60
  },
  {
    id: "7",
    name: "Plant a Real Tree",
    nameAZ: "Həqiqi Ağac Əkit",
    description: "We'll plant a tree in your name",
    descriptionAZ: "Sizin adınıza bir ağac əkəcəyik",
    points: 800,
    category: "Real Impact",
    image: "🌳",
    stock: 999
  },
  {
    id: "8",
    name: "Ocean Cleanup Donation",
    nameAZ: "Okean Təmizliyi Bağışı",
    description: "Support ocean plastic cleanup initiatives",
    descriptionAZ: "Okean plastik təmizliyi layihələrini dəstəkləyin",
    points: 600,
    category: "Real Impact",
    image: "🌊",
    stock: 999
  }
];

export function RewardShop({ language = "en" }: { language?: "en" | "az" }) {
  const [userPoints, setUserPoints] = useState(2150);
  const [cart, setCart] = useState<Reward[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);

  const categories = ["All", "Apparel", "Accessories", "Office", "Real Impact"];
  const filtered = selectedCategory === "All" ? rewards : rewards.filter(r => r.category === selectedCategory);
  const cartTotal = cart.reduce((sum, r) => sum + r.points, 0);
  const canAfford = userPoints >= cartTotal;

  const addToCart = (reward: Reward) => {
    setCart([...cart, reward]);
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const checkout = () => {
    if (canAfford) {
      setUserPoints(userPoints - cartTotal);
      setCart([]);
      alert(language === "en" ? "Purchase successful! Your rewards are being prepared. 🎉" : "Satın alma uğurlu! Mükafatlar hazırlanır. 🎉");
    }
  };

  return (
    <FadeIn>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-white">
            🏪 {language === "en" ? "Eco Rewards Shop" : "Ekoloji Mükafatları Mağazası"}
          </h2>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{userPoints}</div>
              <div className="text-sm text-gray-400">{language === "en" ? "Points" : "Xallar"}</div>
            </div>
            <button
              onClick={() => setShowCart(!showCart)}
              className="relative bg-primary/20 border border-primary/40 rounded-lg p-3 hover:bg-primary/30 transition-all"
            >
              <ShoppingCart className="w-6 h-6 text-primary" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {showCart && (
          <Card className="bg-primary/10 border-primary/40 p-6 mb-8">
            <h3 className="text-xl font-bold text-white mb-4">🛒 {language === "en" ? "Shopping Cart" : "Alış-Veriş Səbəti"}</h3>
            {cart.length === 0 ? (
              <p className="text-gray-400">{language === "en" ? "Your cart is empty" : "Səbətiniz boşdur"}</p>
            ) : (
              <>
                <div className="space-y-2 mb-4">
                  {cart.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-white/5 p-3 rounded">
                      <span className="text-white">{item.image} {language === "en" ? item.name : item.name === "EarthEc T-Shirt" ? "EarthEc Tişört" : item.name === "Eco Jacket" ? "Ekoloji Ceket" : item.name === "Bamboo Bracelet" ? "Bambuk Bilə" : item.name === "Eco Pen Set" ? "Ekoloji Qələm Seti" : item.name === "Recycled Notebook" ? "Geri Dönüşdürülmüş Defter" : item.name === "Logo Water Bottle" ? "Logo Su Şişəsi" : item.name === "Plant a Real Tree" ? "Həqiqi Ağac Əkit" : "Okean Təmizliyi Bağışı"}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-primary font-bold">{item.points}</span>
                        <button
                          onClick={() => removeFromCart(idx)}
                          className="text-red-400 hover:text-red-300 text-sm"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-primary/40 pt-4">
                  <div className="flex justify-between mb-4">
                    <span className="font-bold text-white">{language === "en" ? "Total" : "Cəmi"}:</span>
                    <span className={`text-2xl font-bold ${canAfford ? "text-primary" : "text-red-400"}`}>
                      {cartTotal}
                    </span>
                  </div>
                  <Button
                    onClick={checkout}
                    disabled={!canAfford}
                    className={`w-full ${canAfford ? "bg-primary text-black hover:bg-primary/90" : "bg-gray-500 text-gray-300 cursor-not-allowed"}`}
                  >
                    {canAfford ? (language === "en" ? "Checkout" : "Satın Al") : (language === "en" ? "Not enough points" : "Kifayət qədər xal yoxdur")}
                  </Button>
                </div>
              </>
            )}
          </Card>
        )}

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-primary text-black"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Rewards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {filtered.map(reward => (
            <Card
              key={reward.id}
              className={`bg-[#111] border-primary/40 hover:border-primary/60 transition-all cursor-pointer group ${
                reward.stock === 0 ? "opacity-50" : ""
              }`}
            >
              <CardContent className="p-4">
                <div className="text-6xl mb-3 group-hover:scale-110 transition-transform">{reward.image}</div>
                <h3 className="font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {language === "en" ? reward.name : reward.nameAZ || reward.name}
                </h3>
                <p className="text-sm text-gray-400 mb-4">{language === "en" ? reward.description : reward.descriptionAZ || reward.description}</p>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs text-gray-400">{reward.stock} {language === "en" ? "available" : "əlçatan"}</span>
                  <span className="text-sm px-2 py-1 bg-primary/20 text-primary rounded">
                    {reward.points}
                  </span>
                </div>

                <button
                  onClick={() => addToCart(reward)}
                  disabled={reward.stock === 0}
                  className={`w-full py-2 rounded font-bold transition-all ${
                    reward.stock === 0
                      ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                      : "bg-primary text-black hover:bg-primary/90"
                  }`}
                >
                  {reward.stock === 0 ? (language === "en" ? "Out of Stock" : "Stokda Yoxdur") : (language === "en" ? "Add to Cart" : "Səbətə Əlavə Et")}
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Impact Info */}
        <Card className="bg-primary/10 border-primary/40 p-6">
          <h3 className="text-lg font-bold text-white mb-4">💚 {language === "en" ? "Real-World Impact" : "Həqiqi Dünya Təsiri"}</h3>
          <p className="text-gray-300 mb-4">
            {language === "en"
              ? "When you redeem 'Real Impact' rewards, we directly support environmental initiatives. Plant trees, clean oceans, and make a tangible difference!"
              : "Həqiqi Təsir mükafatlarını geri aldığınızda, biz birbaşa ətraf mühit layihələrini dəstəkləyirik."}
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white/5 p-4 rounded">
              <div className="text-3xl mb-2">🌳</div>
              <div className="font-bold text-white mb-1">{language === "en" ? "Trees Planted" : "Əkilən Ağaclar"}</div>
              <div className="text-2xl text-primary">2,340</div>
            </div>
            <div className="bg-white/5 p-4 rounded">
              <div className="text-3xl mb-2">🌊</div>
              <div className="font-bold text-white mb-1">{language === "en" ? "Plastic Cleaned" : "Təmizlənmiş Plastik"}</div>
              <div className="text-2xl text-primary">1.2K kg</div>
            </div>
            <div className="bg-white/5 p-4 rounded">
              <div className="text-3xl mb-2">🌍</div>
              <div className="font-bold text-white mb-1">{language === "en" ? "CO₂ Offset" : "CO₂ Kəsilmiş"}</div>
              <div className="text-2xl text-primary">456T</div>
            </div>
          </div>
        </Card>
      </div>
    </FadeIn>
  );
}
