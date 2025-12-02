import { useState } from "react";
import { motion } from "motion/react";
import { Calendar, Clock, Mail, Phone, User, Building } from "lucide-react";

export function TerminSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    telefon: "",
    firma: "",
    datum: "",
    uhrzeit: "",
    nachricht: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form handling logic would go here
    alert("Vielen Dank! Wir melden uns in Kürze bei dir.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="termin" className="py-24 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl mb-6">
            <span className="text-[#00FF66]">Termin</span> vereinbaren
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Buche jetzt ein kostenloses Beratungsgespräch und erfahre, wie
            VoltBox dein Business bereichern kann.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#0a0a0a] border border-[#00FF66]/20 rounded-3xl p-8 md:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-[#00FF66]" />
                  <span>Name</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1a1a1a] border border-[#00FF66]/20 rounded-xl px-4 py-3 focus:border-[#00FF66] focus:outline-none transition-colors"
                  placeholder="Dein Name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="flex items-center gap-2 mb-2">
                  <Mail className="w-4 h-4 text-[#00FF66]" />
                  <span>E-Mail</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1a1a1a] border border-[#00FF66]/20 rounded-xl px-4 py-3 focus:border-[#00FF66] focus:outline-none transition-colors"
                  placeholder="deine@email.de"
                />
              </div>

              {/* Telefon */}
              <div>
                <label className="flex items-center gap-2 mb-2">
                  <Phone className="w-4 h-4 text-[#00FF66]" />
                  <span>Telefon</span>
                </label>
                <input
                  type="tel"
                  name="telefon"
                  value={formData.telefon}
                  onChange={handleChange}
                  className="w-full bg-[#1a1a1a] border border-[#00FF66]/20 rounded-xl px-4 py-3 focus:border-[#00FF66] focus:outline-none transition-colors"
                  placeholder="+49 123 456789"
                />
              </div>

              {/* Firma */}
              <div>
                <label className="flex items-center gap-2 mb-2">
                  <Building className="w-4 h-4 text-[#00FF66]" />
                  <span>Firma / Standort</span>
                </label>
                <input
                  type="text"
                  name="firma"
                  value={formData.firma}
                  onChange={handleChange}
                  className="w-full bg-[#1a1a1a] border border-[#00FF66]/20 rounded-xl px-4 py-3 focus:border-[#00FF66] focus:outline-none transition-colors"
                  placeholder="Dein Unternehmen"
                />
              </div>

              {/* Datum und Uhrzeit */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-[#00FF66]" />
                    <span>Datum</span>
                  </label>
                  <input
                    type="date"
                    name="datum"
                    value={formData.datum}
                    onChange={handleChange}
                    className="w-full bg-[#1a1a1a] border border-[#00FF66]/20 rounded-xl px-4 py-3 focus:border-[#00FF66] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Nachricht */}
              <div>
                <label className="mb-2 block">Nachricht (optional)</label>
                <textarea
                  name="nachricht"
                  value={formData.nachricht}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-[#1a1a1a] border border-[#00FF66]/20 rounded-xl px-4 py-3 focus:border-[#00FF66] focus:outline-none transition-colors resize-none"
                  placeholder="Erzähle uns etwas über deinen Standort..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#00FF66] text-black py-4 rounded-full hover:bg-[#00dd55] transition-all duration-300"
              >
                Termin anfragen
              </button>
            </form>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-[#00FF66] to-[#00dd55] rounded-3xl p-8 md:p-10 text-black">
              <h3 className="text-2xl mb-4">Warum ein Gespräch?</h3>
              <div className="space-y-3">
                <p>✓ Individuelle Beratung für deinen Standort</p>
                <p>✓ Umsatzpotenzial gemeinsam analysieren</p>
                <p>✓ Alle Fragen zu VoltBox klären</p>
                <p>✓ Perfekte Platzierung & Installation besprechen</p>
              </div>
            </div>

            <div className="bg-[#0a0a0a] border border-[#00FF66]/20 rounded-3xl p-8 md:p-10">
              <h3 className="text-2xl mb-6">Direkter Kontakt</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-[#00FF66] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-gray-400 mb-1">Telefon</p>
                    <a
                      href="tel:+4915758858936"
                      className="text-[#00FF66] hover:underline"
                    >
                      +49 157 58858936
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-[#00FF66] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-gray-400 mb-1">E-Mail</p>
                    <a
                      href="mailto:info@getvoltbox.de"
                      className="text-[#00FF66] hover:underline"
                    >
                      info@getvoltbox.de
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#0a0a0a] border border-[#00FF66]/20 rounded-3xl p-8 md:p-10">
              <h3 className="text-2xl mb-4">Verfügbarkeit</h3>
              <div className="space-y-2 text-gray-300">
                <p className="text-[#00FF66]">24/7 erreichbar</p>
                <p className="text-sm text-gray-400">Wir melden uns schnellstmöglich bei dir zurück</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}