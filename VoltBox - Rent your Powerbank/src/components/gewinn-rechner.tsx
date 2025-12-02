import { useState } from "react";
import { motion } from "motion/react";
import { TrendingUp, Euro } from "lucide-react";

export function GewinnRechner() {
  const [ausleihenProTag, setAusleihenProTag] = useState(10);
  const [preisProAusleihe, setPreisProAusleihe] = useState(3);

  // Berechnungen
  const monatlicheAusleihen = ausleihenProTag * 30;
  const monatlicheEinnahmen = monatlicheAusleihen * preisProAusleihe;
  const jahresEinnahmen = monatlicheEinnahmen * 12;

  return (
    <section id="rechner" className="py-24 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl mb-6">
            <span className="text-[#00FF66]">Gewinnrechner</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Berechne dein individuelles Umsatzpotenzial mit VoltBox
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#0a0a0a] border border-[#00FF66]/20 rounded-3xl p-8 md:p-10"
          >
            <h3 className="text-2xl mb-8">Deine Parameter</h3>

            <div className="space-y-8">
              {/* Ausleihen pro Tag */}
              <div>
                <label className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-[#00FF66]" />
                  <span>Ausleihen pro Tag</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  step="1"
                  value={ausleihenProTag}
                  onChange={(e) => setAusleihenProTag(Number(e.target.value))}
                  className="w-full h-2 bg-[#1a1a1a] rounded-lg appearance-none cursor-pointer accent-[#00FF66]"
                  style={{
                    background: `linear-gradient(to right, #00FF66 0%, #00FF66 ${
                      ((ausleihenProTag - 1) / (50 - 1)) * 100
                    }%, #1a1a1a ${
                      ((ausleihenProTag - 1) / (50 - 1)) * 100
                    }%, #1a1a1a 100%)`,
                  }}
                />
                <div className="flex justify-between mt-2">
                  <span className="text-sm text-gray-400">1</span>
                  <span className="text-[#00FF66]">{ausleihenProTag}</span>
                  <span className="text-sm text-gray-400">50</span>
                </div>
              </div>

              {/* Preis pro Ausleihe */}
              <div>
                <label className="flex items-center gap-2 mb-4">
                  <Euro className="w-5 h-5 text-[#00FF66]" />
                  <span>Preis pro Ausleihe (€)</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={preisProAusleihe}
                  onChange={(e) => setPreisProAusleihe(Number(e.target.value))}
                  className="w-full h-2 bg-[#1a1a1a] rounded-lg appearance-none cursor-pointer accent-[#00FF66]"
                  style={{
                    background: `linear-gradient(to right, #00FF66 0%, #00FF66 ${
                      ((preisProAusleihe - 1) / (10 - 1)) * 100
                    }%, #1a1a1a ${
                      ((preisProAusleihe - 1) / (10 - 1)) * 100
                    }%, #1a1a1a 100%)`,
                  }}
                />
                <div className="flex justify-between mt-2">
                  <span className="text-sm text-gray-400">1 €</span>
                  <span className="text-[#00FF66]">{preisProAusleihe} €</span>
                  <span className="text-sm text-gray-400">10 €</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-[#00FF66] to-[#00dd55] rounded-3xl p-8 md:p-10 text-black">
              <h3 className="text-2xl mb-4">Monatlicher Gewinn</h3>
              <div className="text-5xl md:text-6xl">
                {monatlicheEinnahmen.toLocaleString()} €
              </div>
              <p className="mt-2 text-black/70">
                Bei {monatlicheAusleihen} Ausleihen pro Monat
              </p>
            </div>

            <div className="bg-[#0a0a0a] border-2 border-[#00FF66] rounded-3xl p-8 md:p-10">
              <h3 className="text-2xl mb-4">Jährlicher Gewinn</h3>
              <div className="text-5xl md:text-6xl text-[#00FF66]">
                {jahresEinnahmen.toLocaleString()} €
              </div>
              <p className="mt-2 text-gray-400">
                Bei {(monatlicheAusleihen * 12).toLocaleString()} Ausleihen pro
                Jahr
              </p>
            </div>

            <div className="bg-[#1a1a1a] rounded-2xl p-6">
              <p className="text-sm text-gray-400 text-center">
                💡 Hinweis: Die echten Werte basieren auf Standortqualität,
                Lage und Besucherfrequenz. Diese Berechnung dient als
                Orientierung.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
