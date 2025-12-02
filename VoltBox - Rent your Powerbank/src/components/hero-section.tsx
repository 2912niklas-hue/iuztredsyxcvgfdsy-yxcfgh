import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import heroBackgroundImage from "figma:asset/b57c127b696f533ede1379185e675dc079454732.png";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Blur Effect */}
      <div className="absolute inset-0">
        <img
          src={heroBackgroundImage}
          alt="VoltBox Station"
          className="w-full h-full object-cover blur-sm scale-105"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl mb-6 tracking-tight">
            VoltBox – Deine{" "}
            <span className="text-[#00FF66]">Powerbank-Sharing</span> Lösung
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl mb-12 text-gray-300"
        >
          Ohne App – Einfach mit Karte bezahlen. Sofort startklar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() => scrollToSection("preis")}
            className="bg-[#00FF66] text-black px-8 py-4 rounded-full hover:bg-[#00dd55] transition-all duration-300 flex items-center gap-2 group"
          >
            Starte dein Business
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollToSection("rechner")}
            className="border-2 border-[#00FF66] text-[#00FF66] px-8 py-4 rounded-full hover:bg-[#00FF66] hover:text-black transition-all duration-300"
          >
            Gewinn berechnen
          </button>
          <button
            onClick={() => scrollToSection("termin")}
            className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition-all duration-300"
          >
            Termin vereinbaren
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-[#00FF66] rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-[#00FF66] rounded-full"></div>
        </div>
      </motion.div>
    </div>
  );
}