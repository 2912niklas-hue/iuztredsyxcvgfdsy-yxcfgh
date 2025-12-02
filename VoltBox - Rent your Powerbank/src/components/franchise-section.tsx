import { motion } from "motion/react";
import { Handshake, TrendingUp, Shield, HeadphonesIcon } from "lucide-react";

export function FranchiseSection() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Passive Einnahmen",
      description:
        "Generiere kontinuierliche Einnahmen ohne zusätzlichen Arbeitsaufwand",
    },
    {
      icon: Shield,
      title: "Bewährtes Konzept",
      description:
        "Profitiere von unserem erfolgreichen Powerbank-Sharing-System",
    },
    {
      icon: HeadphonesIcon,
      title: "Full Support",
      description:
        "Wir unterstützen dich bei Aufbau, Marketing und Betrieb",
    },
    {
      icon: Handshake,
      title: "Win-Win",
      description:
        "Deine Gäste sind zufrieden, du verdienst mit",
    },
  ];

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
            <span className="text-[#00FF66]">Partner</span> werden
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Werde Teil des VoltBox-Netzwerks und biete deinen Gästen einen
            Mehrwert, der sich auszahlt.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-black border border-[#00FF66]/20 rounded-2xl p-8 hover:border-[#00FF66] transition-all duration-300 group text-center"
            >
              <benefit.icon className="w-12 h-12 text-[#00FF66] mb-4 mx-auto group-hover:scale-110 transition-transform" />
              <h3 className="text-xl mb-2">{benefit.title}</h3>
              <p className="text-gray-400">{benefit.description}</p>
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
              src="https://images.unsplash.com/photo-1597106525363-7916ebf5b083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiYXIlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjQyMzQ1MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Bar Interior"
              className="rounded-2xl w-full shadow-2xl shadow-[#00FF66]/20"
            />
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl mb-6">
              Ideal für diese Standorte
            </h3>
            <div className="space-y-4 mb-8">
              {[
                "Bars & Clubs",
                "Restaurants & Cafés",
                "Hotels & Hostels",
                "Fitnessstudios",
                "Shopping Malls",
                "Flughäfen & Bahnhöfe",
                "Events & Festivals",
                "Co-Working Spaces",
              ].map((location, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-[#00FF66] rounded-full flex-shrink-0"></div>
                  <span className="text-gray-300">{location}</span>
                </motion.div>
              ))}
            </div>
            <button className="bg-[#00FF66] text-black px-8 py-4 rounded-full hover:bg-[#00dd55] transition-all duration-300">
              Jetzt Partner werden
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
