import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import MissionVisionSection from "@/components/sections/MissionVisionSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import PersonnelSection from "@/components/sections/PersonnelSection";
import EquipmentSection from "@/components/sections/EquipmentSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ContactSection from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <HeroSection />
      <AboutSection />
      <MissionVisionSection />
      <ExpertiseSection />
      <PersonnelSection />
      <EquipmentSection />
      <ProcessSection />
      <ContactSection />
    </main>
  );
};

export default Index;
