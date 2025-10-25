import { HeroSection } from "@/components/HeroSection";
import { MissionVisionSection } from "@/components/MissionVisionSection";
import { AboutUsSection } from "@/components/AboutUsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <MissionVisionSection />
      <AboutUsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
