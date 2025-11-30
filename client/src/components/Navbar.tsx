import { useState, useEffect } from "react";
import { Menu, X, Leaf, Globe, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { useLogin } from "@/context/LoginContext";

interface NavbarProps {
  language?: "en" | "az";
}

export function Navbar({ language = "az" }: NavbarProps = {}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, setLocation] = useLocation();
  const { setIsLoginOpen } = useLogin();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navLabels = language === "en" 
    ? ["Garden", "Info", "Calculator", "Quiz", "Games", "Map", "Contact", "Rewards"]
    : ["Bağça", "Məlumat", "Kalkulyator", "Quiz", "Oyunlar", "Xəritə", "Əlaqə", "Mükafatlar"];
  
  const navItems = [
    { label: navLabels[0], path: language === "en" ? "/en/garden" : "/garden" },
    { label: navLabels[1], path: language === "en" ? "/en/info" : "/info" },
    { label: navLabels[2], path: language === "en" ? "/en/calculator" : "/calculator" },
    { label: navLabels[3], path: language === "en" ? "/en/quiz" : "/quiz" },
    { label: navLabels[4], path: language === "en" ? "/en/games" : "/games" },
    { label: navLabels[5], path: language === "en" ? "/en/map" : "/map" },
    { label: navLabels[6], path: language === "en" ? "/en/contact" : "/contact" },
    { label: navLabels[7], path: language === "en" ? "/en/rewards" : "/rewards" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/90 backdrop-blur-md py-4 border-b border-primary/20" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-primary cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Leaf className="h-8 w-8" />
          <span className="text-2xl font-bold font-display tracking-wide">EarthEc</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item: any, i: number) => (
            <button
              key={i}
              onClick={() => {
                if (item.path) {
                  setLocation(item.path);
                }
              }}
              className="text-white/90 hover:text-primary transition-colors font-medium text-lg relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
          
          {/* Login Button */}
          {!isLoggedIn && (
            <button
              onClick={() => setIsLoginOpen(true)}
              className="flex items-center gap-2 text-primary hover:text-primary/80 font-bold transition-colors border-l border-white/20 pl-8"
            >
              <LogIn className="w-5 h-5" />
              {language === "en" ? "Login" : "Daxil Ol"}
            </button>
          )}

          {/* Language Switcher */}
          <div className="flex items-center gap-2 border-l border-white/20 pl-8">
            <Globe className="w-5 h-5 text-white/70" />
            <button
              onClick={() => setLocation(language === "en" ? "/" : "/en")}
              className="bg-primary/20 hover:bg-primary/40 text-primary font-bold py-1 px-3 rounded-full transition-all text-sm"
            >
              {language === "en" ? "AZ" : "EN"}
            </button>
          </div>

          <Button className="bg-primary text-black hover:bg-primary/80 font-bold rounded-full px-6 hover:scale-105 transition-transform">
            {language === "en" ? "Get Started" : "İndi Başla"}
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[70px] bg-black/95 backdrop-blur-xl z-40 p-6 flex flex-col gap-6 animate-in slide-in-from-right-10 duration-300">
          {navItems.map((item: any, idx: number) => (
            <button
              key={idx}
              onClick={() => {
                if (item.path) {
                  setLocation(item.path);
                }
                setIsMobileMenuOpen(false);
              }}
              className="text-white/80 hover:text-primary transition-colors text-2xl font-bold text-left border-b border-white/10 pb-4"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {item.label}
            </button>
          ))}
          
          {/* Mobile Login Button */}
          {!isLoggedIn && (
            <button
              onClick={() => {
                setIsLoginOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-xl font-bold border-b border-white/10 pb-4"
              style={{ animationDelay: `${(navItems.length + 1) * 50}ms` }}
            >
              <LogIn className="w-5 h-5" />
              {language === "en" ? "Login" : "Daxil Ol"}
            </button>
          )}
          
          <button
            onClick={() => setLocation(language === "en" ? "/" : "/en")}
            className="flex items-center gap-2 text-white/80 hover:text-primary transition-colors text-xl font-bold border-b border-white/10 pb-4"
          >
            <Globe className="w-5 h-5" />
            {language === "en" ? "Azərbaycanca" : "English"}
          </button>
        </div>
      )}
    </nav>
  );
}
