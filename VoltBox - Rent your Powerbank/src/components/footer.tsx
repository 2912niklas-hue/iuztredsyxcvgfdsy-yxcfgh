import { Battery } from "lucide-react";
import logoImage from "figma:asset/a69088bcb103fef1b18837a3735fac0ad0b7a9e7.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-[#00FF66]/20 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logoImage} alt="VoltBox" className="w-32" />
            </div>
            <p className="text-gray-400 text-sm">
              Die moderne Powerbank-Sharing-Lösung für dein Business.
            </p>
          </div>

          {/* Produkt */}
          <div>
            <h4 className="mb-4">Produkt</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="#preis"
                  className="hover:text-[#00FF66] transition-colors"
                >
                  VoltBox kaufen
                </a>
              </li>
              <li>
                <a
                  href="#rechner"
                  className="hover:text-[#00FF66] transition-colors"
                >
                  Gewinnrechner
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00FF66] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00FF66] transition-colors">
                  Technologie
                </a>
              </li>
            </ul>
          </div>

          {/* Partner */}
          <div>
            <h4 className="mb-4">Partner</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-[#00FF66] transition-colors">
                  Partner werden
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00FF66] transition-colors">
                  Franchise
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00FF66] transition-colors">
                  Standorte
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00FF66] transition-colors">
                  Success Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Unternehmen */}
          <div>
            <h4 className="mb-4">Unternehmen</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-[#00FF66] transition-colors">
                  Über uns
                </a>
              </li>
              <li>
                <a
                  href="#kontakt"
                  className="hover:text-[#00FF66] transition-colors"
                >
                  Kontakt
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00FF66] transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00FF66] transition-colors">
                  Karriere
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#00FF66]/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} Velian Bantchev Solutions. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="text-gray-400 hover:text-[#00FF66] transition-colors"
            >
              Impressum
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#00FF66] transition-colors"
            >
              Datenschutz
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#00FF66] transition-colors"
            >
              AGB
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}