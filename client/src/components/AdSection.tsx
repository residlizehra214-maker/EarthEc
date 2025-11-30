export function AdSection() {
  return (
    <section className="py-12 bg-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Banner Ad - Green Energy Initiative */}
        <div className="mb-8">
          <div className="w-full bg-gradient-to-r from-green-900 to-emerald-900 rounded-2xl border-2 border-primary/40 p-6 hover:shadow-[0_0_40px_rgba(0,255,127,0.3)] transition-all duration-300 cursor-pointer group">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="text-5xl">⚡</div>
                <div>
                  <p className="text-primary font-bold text-lg">GreenPower Solar</p>
                  <p className="text-white font-semibold mb-2">Install Solar in 30 Days • 40% Tax Credits</p>
                  <p className="text-gray-200 text-sm">Save up to $15,000/year on energy costs. Free consultation.</p>
                </div>
              </div>
              <button className="bg-primary text-black px-6 py-3 rounded-lg font-bold hover:bg-primary/90 transition-all group-hover:scale-105 whitespace-nowrap">
                Claim Offer →
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Ads Grid */}
        <div className="grid md:grid-cols-3 gap-4">
          {/* Ad 1 - EcoBottles */}
          <div className="bg-gradient-to-b from-blue-950 to-slate-900 rounded-2xl border-2 border-cyan-500/40 p-6 hover:shadow-[0_0_30px_rgba(0,255,127,0.2)] transition-all duration-300 cursor-pointer group overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-300" />
            <p className="text-2xl mb-3">💧</p>
            <h4 className="text-white font-bold text-lg mb-2">EcoBottle Pro</h4>
            <p className="text-gray-300 text-sm mb-4">Reusable steel bottles. Keep drinks cold for 48hrs.</p>
            <p className="text-primary font-bold text-xl mb-3">$29.99</p>
            <button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-lg font-semibold transition-all text-sm">
              Shop Now
            </button>
            <p className="text-gray-500 text-xs mt-2">+ Free eco-starter kit</p>
          </div>

          {/* Ad 2 - Carbon Offset Program */}
          <div className="bg-gradient-to-b from-emerald-950 to-slate-900 rounded-2xl border-2 border-primary/40 p-6 hover:shadow-[0_0_30px_rgba(0,255,127,0.2)] transition-all duration-300 cursor-pointer group overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-300" />
            <p className="text-2xl mb-3">🌱</p>
            <h4 className="text-white font-bold text-lg mb-2">Carbon Neutral Club</h4>
            <p className="text-gray-300 text-sm mb-4">Offset your carbon footprint automatically.</p>
            <p className="text-primary font-bold text-lg mb-3">From $9/mo</p>
            <button className="w-full bg-primary hover:bg-primary/90 text-black py-2 rounded-lg font-semibold transition-all text-sm">
              Join Now
            </button>
            <p className="text-gray-500 text-xs mt-2">30 trees planted per member</p>
          </div>

          {/* Ad 3 - EcoWardrobe */}
          <div className="bg-gradient-to-b from-amber-950 to-slate-900 rounded-2xl border-2 border-amber-600/40 p-6 hover:shadow-[0_0_30px_rgba(0,255,127,0.2)] transition-all duration-300 cursor-pointer group overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-600/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-300" />
            <p className="text-2xl mb-3">👕</p>
            <h4 className="text-white font-bold text-lg mb-2">Organic Threads</h4>
            <p className="text-gray-300 text-sm mb-4">100% organic cotton. Fair trade certified.</p>
            <p className="text-amber-400 font-bold text-xl mb-3">-25% OFF</p>
            <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg font-semibold transition-all text-sm">
              Browse Collection
            </button>
            <p className="text-gray-500 text-xs mt-2">Use code: ECO25</p>
          </div>
        </div>

        {/* Bottom Banner Ad */}
        <div className="mt-8">
          <div className="w-full bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 rounded-2xl border-2 border-purple-500/40 p-6 hover:shadow-[0_0_40px_rgba(0,255,127,0.2)] transition-all duration-300 cursor-pointer">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <p className="text-4xl">🌍</p>
                <div>
                  <p className="text-white font-bold text-lg">EarthWatch Premium</p>
                  <p className="text-gray-200 text-sm">Track your environmental impact in real-time • Mobile app included</p>
                </div>
              </div>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition-all whitespace-nowrap">
                Download App
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 pointer-events-none" />
    </section>
  );
}
