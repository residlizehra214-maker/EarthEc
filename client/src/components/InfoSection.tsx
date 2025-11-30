import { FadeIn } from "./FadeIn";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TreeDeciduous, Droplets, Wind, Recycle, Sun, Sprout, Globe, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

const BentoCard = ({ title, desc, icon: Icon, className, delay }: any) => (
  <FadeIn delay={delay} className={cn("h-full", className)}>
    <Card className="h-full bg-[#111] border-white/5 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(0,255,127,0.15)] group overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <CardHeader>
        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-black transition-all duration-300 text-primary">
          <Icon className="w-6 h-6" />
        </div>
        <CardTitle className="text-xl font-bold text-white group-hover:text-primary transition-colors">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-400 leading-relaxed text-sm md:text-base">{desc}</p>
      </CardContent>
      
      {/* Decorative Icon Background */}
      <Icon className="absolute -bottom-8 -right-8 w-32 h-32 text-white/5 group-hover:text-primary/5 transition-colors duration-500 rotate-12" />
    </Card>
  </FadeIn>
);

export function InfoSection({ language = "az" }: { language?: "az" | "en" }) {
  return (
    <section id="info" className="py-32 bg-black relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <FadeIn>
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 font-display tracking-tight">
              {language === "en" ? "Our Ecological " : "Ekoloji "}<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-500">{language === "en" ? "Mission" : "Missiyamız"}</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-xl font-light">
              {language === "en" ? "Every step we take toward a sustainable future matters." : "Daha dayanıqlı bir gələcək üçün atdığımız hər addım vacibdir."}
            </p>
          </div>
        </FadeIn>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          
          {/* Large Featured Card */}
          <div className="md:col-span-2 lg:col-span-2 row-span-2">
            <FadeIn delay={0.1} className="h-full">
              <Card className="h-full bg-[#161616] border-white/10 hover:border-primary/50 transition-all duration-500 group relative overflow-hidden flex flex-col justify-center p-8">
                 <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
                 <div className="relative z-10">
                   <Globe className="w-16 h-16 text-primary mb-6" />
                   <h3 className="text-4xl font-bold text-white mb-4 leading-tight">Qlobal İstiləşməyə <br/>Son Qoyaq</h3>
                   <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                     Planetimizin temperaturu artır. Buzlaqlar əriyir, dəniz səviyyəsi qalxır. 
                     Biz birlikdə hərəkət edərək bu prosesi yavaşlada və gələcəyimizi xilas edə bilərik.
                   </p>
                   <div className="flex gap-4">
                     <div className="flex flex-col">
                       <span className="text-3xl font-bold text-white">1.5°C</span>
                       <span className="text-sm text-gray-500">Hədəf Temperatur</span>
                     </div>
                     <div className="w-px h-12 bg-white/10" />
                     <div className="flex flex-col">
                       <span className="text-3xl font-bold text-white">0%</span>
                       <span className="text-sm text-gray-500">Karbon Emissiyası</span>
                     </div>
                   </div>
                 </div>
              </Card>
            </FadeIn>
          </div>

          <BentoCard 
            title="Meşələrin Qorunması" 
            desc="Meşələr dünyamızın ağciyərləridir. Karbon emissiyasını azaldır."
            icon={TreeDeciduous}
            delay={0.2}
          />
          <BentoCard 
            title="Su Ehtiyatları" 
            desc="Təmiz su həyatın mənbəyidir. İsraf etməyək."
            icon={Droplets}
            delay={0.3}
          />
          <BentoCard 
            title="Təmiz Hava" 
            desc="Sənaye tullantılarını azaltmaq vacibdir."
            icon={Wind}
            delay={0.4}
          />
          <BentoCard 
            title="Təkrar Emal" 
            desc="Tullantıları azaltmaq üçün təkrar emal şərtdir."
            icon={Recycle}
            delay={0.5}
          />
          
          {/* Wide Card */}
          <div className="md:col-span-3 lg:col-span-2">
            <FadeIn delay={0.6} className="h-full">
              <Card className="h-full bg-[#111] border-white/5 hover:border-primary/50 transition-all duration-500 group relative overflow-hidden flex items-center p-6">
                <div className="flex-1 relative z-10">
                  <div className="flex items-center gap-3 mb-2">
                    <Sun className="w-6 h-6 text-yellow-500" />
                    <h3 className="text-xl font-bold text-white">Bərpa Olunan Enerji</h3>
                  </div>
                  <p className="text-gray-400">Günəş və külək enerjisi gələcəyimizdir. Tükənməz enerji mənbələrinə keçid edək.</p>
                </div>
                <div className="w-24 h-24 rounded-full bg-yellow-500/10 flex items-center justify-center ml-4">
                   <Sun className="w-12 h-12 text-yellow-500 animate-[spin_10s_linear_infinite]" />
                </div>
              </Card>
            </FadeIn>
          </div>

           <BentoCard 
            title="Ekoloji Kənd" 
            desc="Torpağın bərəkətini qoruyaq."
            icon={Sprout}
            delay={0.7}
          />

        </div>
      </div>
    </section>
  );
}
