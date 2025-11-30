import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "./FadeIn";

interface NewsItem {
  id: number;
  title: string;
  summary: string;
  category: string;
  icon: string;
  date: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: "Renewable Energy Breaks Record",
    summary: "Solar and wind power generated 50% of Europe's electricity this year! ⚡",
    category: "Energy",
    icon: "⚡",
    date: "Today"
  },
  {
    id: 2,
    title: "Ocean Cleanup Project Expands",
    summary: "New technology removes 30 tons of plastic from oceans weekly! 🌊",
    category: "Ocean",
    icon: "🌊",
    date: "Yesterday"
  },
  {
    id: 3,
    title: "Reforestation Milestone Reached",
    summary: "1 billion trees planted globally in 2024! 🌳",
    category: "Forest",
    icon: "🌳",
    date: "2 days ago"
  },
  {
    id: 4,
    title: "Electric Vehicles Lead Global Sales",
    summary: "EVs now account for 20% of new car sales worldwide! 🚗",
    category: "Transport",
    icon: "🚗",
    date: "3 days ago"
  },
  {
    id: 5,
    title: "Carbon Capture Technology Advances",
    summary: "New method removes CO2 10x faster than before! 💚",
    category: "Climate",
    icon: "💚",
    date: "4 days ago"
  },
  {
    id: 6,
    title: "Sustainable Fashion Brands Thrive",
    summary: "Eco-friendly clothing market grows by 40% annually! 👕",
    category: "Fashion",
    icon: "👕",
    date: "5 days ago"
  }
];

export function EcologyNews({ language = "en" }: { language?: "en" | "az" }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [news, setNews] = useState(newsData);

  useEffect(() => {
    if (selectedCategory === "All") {
      setNews(newsData);
    } else {
      setNews(newsData.filter(item => item.category === selectedCategory));
    }
  }, [selectedCategory]);

  const categories = ["All", "Energy", "Ocean", "Forest", "Transport", "Climate", "Fashion"];

  return (
    <FadeIn>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">
          📰 {language === "en" ? "Ecology News" : "Ekoloji Xəbərləri"}
        </h2>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-primary text-black"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
              data-testid={`news-filter-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {news.map((item) => (
            <Card key={item.id} className="bg-[#111] border-primary/40 hover:border-primary/60 transition-all cursor-pointer group">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl">{item.icon}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="text-lg font-bold text-white group-hover:text-primary transition-all">
                        {item.title}
                      </h3>
                      <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.summary}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-gray-400 mt-8 text-sm">
          {language === "en"
            ? "✨ Stay updated with the latest environmental developments!"
            : "✨ Ən yeni ətraf mühit xəbərlərinə ayaqdan üz tutun!"}
        </p>
      </div>
    </FadeIn>
  );
}
