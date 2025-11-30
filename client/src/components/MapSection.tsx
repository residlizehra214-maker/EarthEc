import { FadeIn } from "./FadeIn";

export function MapSection({ language = "az" }: { language?: "az" | "en" }) {
  const isEn = language === "en";

  return (
    <section id="map" className="py-24 bg-black relative">
      <div className="container mx-auto px-4">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
              {isEn ? "Global Impact Map" : "Qlobal Təsir"} <span className="text-primary">{isEn ? "Map" : "Xəritəsi"}</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              {isEn ? "Explore ecological projects and initiatives around the world" : "Dünyanın yaşıl zonalarını və qorunan ərazilərini kəşf edin."}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="w-full h-[500px] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(139,69,19,0.3)] border-4 border-[#8B4513]/30 relative group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d39454356.12833682!2d-29.986877280810316!3d10.663544664949855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1snational%20parks!5e1!3m2!1sen!2saz!4v1732831234567!5m2!1sen!2saz" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(90%)' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[0.3] hover:grayscale-0 transition-all duration-700"
              data-testid="map-iframe"
            />
            <div className="absolute inset-0 pointer-events-none border-4 border-[#8B4513]/20 rounded-2xl shadow-inner"></div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
