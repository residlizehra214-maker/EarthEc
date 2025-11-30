import { Leaf, Instagram, Facebook, Twitter, Code } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-primary">
            <Leaf className="h-6 w-6" />
            <span className="text-xl font-bold font-display tracking-wide">EarthEc</span>
          </div>

          <div className="text-gray-500 text-sm">
            © 2025 EarthEc — Bütün hüquqlar qorunur.
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
