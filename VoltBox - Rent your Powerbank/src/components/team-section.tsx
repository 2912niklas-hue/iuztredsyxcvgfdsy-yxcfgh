import { motion } from "motion/react";
import { Linkedin, Mail } from "lucide-react";
import velianImage from "figma:asset/1fee7cdc87a4b783a048f12c985396b61011b341.png";
import berndImage from "figma:asset/151d652d9bd199d1102e8c6ff95b7a711e5cb5cd.png";

export function TeamSection() {
  const team = [
    {
      name: "Velian Bantchev",
      role: "Geschäftsführer & Founder",
      image: velianImage,
      description: "Visionär und Gründer von VoltBox",
      email: "vbantchev@getvoltbox.de",
      linkedin: "Velian Bantchev",
    },
    {
      name: "Bernd Lapuse",
      role: "Business Angel",
      image: berndImage,
      description: "Strategischer Investor und Berater",
      email: null,
      linkedin: null,
    },
  ];

  return (
    <section className="py-24 px-4 bg-black" id="team">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl mb-6">
            Unser <span className="text-[#00FF66]">Team</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Die Menschen hinter VoltBox – Innovation trifft auf Expertise
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-[#0a0a0a] border-2 border-[#00FF66]/20 rounded-3xl overflow-hidden hover:border-[#00FF66] transition-all duration-300">
                {/* Photo Area */}
                <div className="aspect-square bg-gradient-to-br from-[#00FF66]/10 to-[#0a0a0a] flex items-center justify-center relative overflow-hidden">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-8">
                      <div className="w-32 h-32 mx-auto bg-[#00FF66]/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <span className="text-5xl text-[#00FF66]">
                          {member.name.charAt(0)}
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm">Foto wird hinzugefügt</p>
                    </div>
                  )}
                </div>

                {/* Info Area */}
                <div className="p-8">
                  <h3 className="text-2xl md:text-3xl mb-2">{member.name}</h3>
                  <p className="text-[#00FF66] mb-4">{member.role}</p>
                  <p className="text-gray-400 mb-6">{member.description}</p>

                  {/* Social Links */}
                  {(member.linkedin || member.email) && (
                    <div className="flex gap-4">
                      {member.linkedin && (
                        <a
                          href={`https://www.linkedin.com/in/${member.linkedin.toLowerCase().replace(" ", "-")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 border border-[#00FF66]/30 rounded-full flex items-center justify-center hover:bg-[#00FF66] hover:text-black transition-all duration-300"
                        >
                          <Linkedin className="w-5 h-5" />
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="w-10 h-10 border border-[#00FF66]/30 rounded-full flex items-center justify-center hover:bg-[#00FF66] hover:text-black transition-all duration-300"
                        >
                          <Mail className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-6">
            Werde Teil unserer Erfolgsgeschichte
          </p>
          <button className="border-2 border-[#00FF66] text-[#00FF66] px-8 py-4 rounded-full hover:bg-[#00FF66] hover:text-black transition-all duration-300">
            Kontakt aufnehmen
          </button>
        </motion.div>
      </div>
    </section>
  );
}