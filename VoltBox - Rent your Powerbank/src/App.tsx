import { Navigation } from "./components/navigation";
import { HeroSection } from "./components/hero-section";
import { WasIstVoltBox } from "./components/was-ist-voltbox";
import { ProduktSection } from "./components/produkt-section";
import { PreisSection } from "./components/preis-section";
import { GewinnRechner } from "./components/gewinn-rechner";
import { FranchiseSection } from "./components/franchise-section";
import { TeamSection } from "./components/team-section";
import { TerminSection } from "./components/termin-section";
import { GallerySection } from "./components/gallery-section";
import { KontaktSection } from "./components/kontakt-section";
import { Footer } from "./components/footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <HeroSection />
      <WasIstVoltBox />
      <ProduktSection />
      <PreisSection />
      <GewinnRechner />
      <FranchiseSection />
      <TeamSection />
      <TerminSection />
      <GallerySection />
      <KontaktSection />
      <Footer />
    </div>
  );
}
