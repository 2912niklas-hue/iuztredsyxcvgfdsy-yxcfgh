import { motion } from "motion/react";
import { Battery, CreditCard, RotateCcw, Zap } from "lucide-react";
import stationImage from "figma:asset/9fa0a7d895c30ad88721619c407436fc4261e831.png";

export function WasIstVoltBox() {
  const features = [
    {
      icon: CreditCard,
      title: "Ohne App",
      description: "Einfach mit Karte bezahlen – keine App erforderlich",
    },
    {
      icon: Battery,
      title: "Ausleihen",
      description: "Powerbank entnehmen und direkt loslegen",
    },
    {
      icon: Zap,
      title: "Laden",
      description: "Unterwegs aufladen – überall und jederzeit",
    },
    {
      icon: RotateCcw,
      title: "Zurückgeben",
      description: "An jeder VoltBox-Station zurückstecken",
    },
  ];

  return (
    <section className="py-24 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl mb-6">
            Was ist <span className="text-[#00FF66]">VoltBox</span>?
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            VoltBox ist die moderne Powerbank-Sharing-Station für Clubs, Bars,
            Restaurants, Kiosks, Fitnessstudios und mehr. Ohne App – einfach mit
            Karte bezahlen. Deine Gäste laden ihr Smartphone auf und geben die
            Powerbank an jeder Station zurück.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#0a0a0a] border border-[#00FF66]/20 rounded-2xl p-8 hover:border-[#00FF66] transition-all duration-300 group"
            >
              <feature.icon className="w-12 h-12 text-[#00FF66] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <img
              src={stationImage}
              alt="VoltBox Station"
              className="rounded-2xl w-full shadow-2xl shadow-[#00FF66]/20"
            />
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl mb-6">
              Die perfekte Lösung für dein Business
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-[#00FF66] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-300">
                  Erhöhe die Verweildauer deiner Gäste
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-[#00FF66] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-300">
                  Generiere zusätzliche Einnahmen ohne Aufwand
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-[#00FF66] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-300">
                  Moderne Technologie für zufriedene Kunden
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-[#00FF66] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-300">
                  Plug & Play – sofort einsatzbereit
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}