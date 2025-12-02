import { motion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";
import stationImage from "figma:asset/9f91becc7f207fe0543375a0e67bb1ee226fdd8f.png";

export function PreisSection() {
  const features = [
    "8 Powerbanks inklusive",
    "App-Anbindung & Dashboard",
    "CE-Zertifizierung",
    "24/7 Support",
    "Sofort betriebsbereit",
    "Kostenlose Software-Updates",
    "Wartung & Garantie",
    "Marketing-Materialien",
  ];

  return (
    <section id="preis" className="py-24 px-4 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl mb-6">
            Werde selbstständig mit <span className="text-[#00FF66]">VoltBox</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Einmalige Investition, unbegrenztes Potenzial. Vereinbare einen Termin und starte dein eigenes Business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src={stationImage}
              alt="VoltBox Station"
              className="rounded-2xl w-full shadow-2xl shadow-[#00FF66]/20"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-black border-2 border-[#00FF66] rounded-3xl p-10"
          >
            <div className="mb-8">
              <div className="text-5xl md:text-7xl mb-4">
                990<span className="text-[#00FF66]">€</span>
              </div>
              <p className="text-gray-400">
                Einmalige Investition – kein Abo, keine versteckten Kosten
              </p>
            </div>

            <div className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <Check className="w-6 h-6 text-[#00FF66] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-200">{feature}</span>
                </motion.div>
              ))}
            </div>

            <button
              onClick={() => {
                const element = document.getElementById("termin");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="w-full bg-[#00FF66] text-black py-4 rounded-full hover:bg-[#00dd55] transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Termin vereinbaren & kaufen
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Paketpreise */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-black border border-[#00FF66]/30 rounded-2xl p-8 hover:border-[#00FF66] transition-all duration-300">
            <h3 className="text-2xl mb-2">Starter</h3>
            <p className="text-3xl mb-4">
              990<span className="text-[#00FF66]">€</span>
            </p>
            <p className="text-gray-400">1 VoltBox-Station</p>
          </div>
          <div className="bg-black border-2 border-[#00FF66] rounded-2xl p-8 transform scale-105">
            <div className="bg-[#00FF66] text-black px-3 py-1 rounded-full inline-block mb-2">
              BELIEBT
            </div>
            <h3 className="text-2xl mb-2">Business</h3>
            <p className="text-3xl mb-4">
              2.790<span className="text-[#00FF66]">€</span>
            </p>
            <p className="text-gray-400">3 VoltBox-Stationen · Spare 180 €</p>
          </div>
          <div className="bg-black border border-[#00FF66]/30 rounded-2xl p-8 hover:border-[#00FF66] transition-all duration-300">
            <h3 className="text-2xl mb-2">Enterprise</h3>
            <p className="text-3xl mb-4">
              4.450<span className="text-[#00FF66]">€</span>
            </p>
            <p className="text-gray-400">5 VoltBox-Stationen · Spare 500 €</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}