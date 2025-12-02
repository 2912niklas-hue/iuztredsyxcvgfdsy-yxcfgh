import { motion } from "motion/react";
import { Check } from "lucide-react";
import powerbankImage from "figma:asset/a1add731ddf9296406320d4a589b504f75564a46.png";
import stationImage from "figma:asset/9fa0a7d895c30ad88721619c407436fc4261e831.png";

export function ProduktSection() {
  return (
    <section className="py-24 px-4 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl mb-6">
            Das <span className="text-[#00FF66]">VoltBox</span> System
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Premium-Qualität für maximale Kundenzufriedenheit
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Station */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-black border-2 border-[#00FF66]/20 rounded-3xl overflow-hidden hover:border-[#00FF66] transition-all duration-300 group"
          >
            <div className="p-8">
              <div className="aspect-square bg-white rounded-2xl flex items-center justify-center mb-6 overflow-hidden p-8">
                <img
                  src={stationImage}
                  alt="VoltBox Station"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-3xl mb-4">VoltBox Station</h3>
              <p className="text-gray-400 mb-6">
                Die intelligente Ladestation mit 8 Powerbanks – perfekt für
                jeden Standort
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#00FF66] flex-shrink-0" />
                  <span className="text-gray-300">8 Powerbanks inklusive</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#00FF66] flex-shrink-0" />
                  <span className="text-gray-300">
                    Kartenzahlung integriert
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#00FF66] flex-shrink-0" />
                  <span className="text-gray-300">Plug & Play Setup</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#00FF66] flex-shrink-0" />
                  <span className="text-gray-300">
                    Premium Design mit LED-Display
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Powerbank */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-black border-2 border-[#00FF66]/20 rounded-3xl overflow-hidden hover:border-[#00FF66] transition-all duration-300 group"
          >
            <div className="p-8">
              <div className="aspect-square bg-white rounded-2xl flex items-center justify-center mb-6 overflow-hidden p-8">
                <img
                  src={powerbankImage}
                  alt="VoltBox Powerbank"
                  className="w-3/4 h-3/4 object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-3xl mb-4">VoltBox Powerbank</h3>
              <p className="text-gray-400 mb-6">
                Hochwertige Powerbank mit allen gängigen Anschlüssen für jedes
                Smartphone
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#00FF66] flex-shrink-0" />
                  <span className="text-gray-300">10.000 mAh Kapazität</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#00FF66] flex-shrink-0" />
                  <span className="text-gray-300">
                    Lightning, USB-C & Micro-USB
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#00FF66] flex-shrink-0" />
                  <span className="text-gray-300">LED-Ladestandsanzeige</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#00FF66] flex-shrink-0" />
                  <span className="text-gray-300">
                    Kompaktes Premium-Design
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-[#00FF66]/10 to-transparent border border-[#00FF66]/20 rounded-3xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl text-[#00FF66] mb-2">
                100%
              </div>
              <p className="text-gray-300">Ohne App – nur Kartenzahlung</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl text-[#00FF66] mb-2">8</div>
              <p className="text-gray-300">Powerbanks pro Station</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl text-[#00FF66] mb-2">
                24/7
              </div>
              <p className="text-gray-300">Verfügbar für deine Kunden</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
