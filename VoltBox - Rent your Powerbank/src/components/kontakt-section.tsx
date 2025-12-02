import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, Instagram, Music } from "lucide-react";

export function KontaktSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    betreff: "",
    nachricht: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Nachricht gesendet! Wir melden uns in Kürze.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="kontakt" className="py-24 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl mb-6">
            <span className="text-[#00FF66]">Kontakt</span> & Support
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Wir sind für dich da! Kontaktiere uns bei Fragen oder Anregungen.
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
            <h3 className="text-2xl mb-6">Schreib uns eine Nachricht</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block mb-2">Name</label>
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

              <div>
                <label className="block mb-2">E-Mail</label>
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

              <div>
                <label className="block mb-2">Betreff</label>
                <input
                  type="text"
                  name="betreff"
                  value={formData.betreff}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1a1a1a] border border-[#00FF66]/20 rounded-xl px-4 py-3 focus:border-[#00FF66] focus:outline-none transition-colors"
                  placeholder="Worum geht es?"
                />
              </div>

              <div>
                <label className="block mb-2">Nachricht</label>
                <textarea
                  name="nachricht"
                  value={formData.nachricht}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-[#1a1a1a] border border-[#00FF66]/20 rounded-xl px-4 py-3 focus:border-[#00FF66] focus:outline-none transition-colors resize-none"
                  placeholder="Deine Nachricht an uns..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#00FF66] text-black py-4 rounded-full hover:bg-[#00dd55] transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Nachricht senden
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Phone */}
            <div className="bg-[#0a0a0a] border border-[#00FF66]/20 rounded-3xl p-8 hover:border-[#00FF66] transition-all duration-300">
              <Phone className="w-8 h-8 text-[#00FF66] mb-4" />
              <h3 className="text-xl mb-2">Telefon</h3>
              <a
                href="tel:+4915758858936"
                className="text-gray-300 hover:text-[#00FF66] transition-colors"
              >
                +49 157 58858936
              </a>
              <p className="text-sm text-gray-500 mt-2">Mo-Fr: 09:00 - 18:00</p>
            </div>

            {/* Email */}
            <div className="bg-[#0a0a0a] border border-[#00FF66]/20 rounded-3xl p-8 hover:border-[#00FF66] transition-all duration-300">
              <Mail className="w-8 h-8 text-[#00FF66] mb-4" />
              <h3 className="text-xl mb-2">E-Mail</h3>
              <a
                href="mailto:info@getvoltbox.de"
                className="text-gray-300 hover:text-[#00FF66] transition-colors"
              >
                info@getvoltbox.de
              </a>
              <p className="text-sm text-gray-500 mt-2">
                Support & Allgemeine Anfragen
              </p>
            </div>

            {/* Address */}
            <div className="bg-[#0a0a0a] border border-[#00FF66]/20 rounded-3xl p-8 hover:border-[#00FF66] transition-all duration-300">
              <MapPin className="w-8 h-8 text-[#00FF66] mb-4" />
              <h3 className="text-xl mb-2">Adresse</h3>
              <p className="text-gray-300">
                Velian Bantchev Solutions
                <br />
                Geschäftsführer: Velian Bantchev
                <br />
                www.getvoltbox.de
              </p>
            </div>

            {/* Social Media */}
            <div className="bg-gradient-to-br from-[#00FF66] to-[#00dd55] rounded-3xl p-8 text-black">
              <h3 className="text-xl mb-4">Folge uns</h3>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/voltbox.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-black/20 rounded-full flex items-center justify-center hover:bg-black/40 transition-all"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="https://tiktok.com/@voltbox.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-black/20 rounded-full flex items-center justify-center hover:bg-black/40 transition-all"
                >
                  <Music className="w-6 h-6" />
                </a>
              </div>
              <p className="mt-4 text-black/70">
                @voltbox.de – Deine Powerbank-Sharing Lösung
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}