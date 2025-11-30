import { EcologyQuiz } from "@/components/EcologyQuiz";
import { EcoTodoList } from "@/components/EcoTodoList";
import { InteractiveMap } from "@/components/InteractiveMap";
import { EcologyNews } from "@/components/EcologyNews";
import { FadeIn } from "@/components/FadeIn";

export default function Features() {
  return (
    <div className="min-h-screen bg-background text-foreground light:bg-white light:text-black">
      <div className="py-8 px-4 text-center border-b border-white/10 light:border-black/10">
        <h1 className="text-2xl font-bold text-primary">🌍 EarthEc - All Features</h1>
      </div>
      
      <section className="py-20 bg-background light:bg-gray-50 border-t border-white/5 light:border-black/10">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-20">
              <h1 className="text-5xl md:text-6xl font-bold mb-4">✨ EarthEc Features</h1>
              <p className="text-xl text-gray-400 light:text-gray-600">Explore all amazing interactive tools</p>
            </div>
          </FadeIn>

          {/* Features Grid */}
          <div className="space-y-24">
            {/* Ecology Quiz */}
            <section className="py-12">
              <FadeIn>
                <h2 className="text-3xl font-bold text-white light:text-black mb-8">🎯 Ecology Quiz</h2>
                <p className="text-gray-400 light:text-gray-600 mb-8">Test your environmental knowledge with 10 questions!</p>
                <EcologyQuiz language="az" />
              </FadeIn>
            </section>

            {/* Todo List */}
            <section className="py-12">
              <FadeIn>
                <h2 className="text-3xl font-bold text-white light:text-black mb-8">📋 Daily Eco Tasks</h2>
                <p className="text-gray-400 light:text-gray-600 mb-8">Complete your daily environmental to-do list!</p>
                <EcoTodoList language="az" />
              </FadeIn>
            </section>

            {/* Interactive Map */}
            <section className="py-12">
              <FadeIn>
                <h2 className="text-3xl font-bold text-white light:text-black mb-8">🗺️ Global Ecology Map</h2>
                <p className="text-gray-400 light:text-gray-600 mb-8">Click on regions to learn about their ecology!</p>
                <InteractiveMap language="az" />
              </FadeIn>
            </section>

            {/* Ecology News */}
            <section className="py-12">
              <FadeIn>
                <h2 className="text-3xl font-bold text-white light:text-black mb-8">📰 Latest Ecology News</h2>
                <p className="text-gray-400 light:text-gray-600 mb-8">Stay updated with environmental developments!</p>
                <EcologyNews language="az" />
              </FadeIn>
            </section>
          </div>
        </div>
      </section>

    </div>
  );
}
