import { motion } from "framer-motion";

export function Marquee() {
  return (
    <div className="py-8 bg-primary text-black overflow-hidden flex relative z-20 border-y border-black">
      <motion.div
        className="flex whitespace-nowrap font-display font-black text-4xl md:text-6xl tracking-tighter uppercase"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
      >
        <span className="mx-8">PLANETİMİZİ QORUYAQ</span> • 
        <span className="mx-8">GƏLƏCƏYİ XİLAS ET</span> • 
        <span className="mx-8">DAHA YAŞIL DÜNYA</span> • 
        <span className="mx-8">TƏBİƏTİ SEV</span> • 
        <span className="mx-8">EKO HƏYAT</span> • 
        <span className="mx-8">PLANETİMİZİ QORUYAQ</span> • 
        <span className="mx-8">GƏLƏCƏYİ XİLAS ET</span> • 
        <span className="mx-8">DAHA YAŞIL DÜNYA</span> • 
        <span className="mx-8">TƏBİƏTİ SEV</span> • 
        <span className="mx-8">EKO HƏYAT</span> • 
      </motion.div>
    </div>
  );
}
