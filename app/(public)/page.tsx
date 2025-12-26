import HeroSection from "@/components/sections/hero.section";
import OffersSection from "@/components/sections/offers.section";
import ProgramsSection from "@/components/sections/programs.section";
import StartNowSection from "@/components/sections/start-now.section";

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <ProgramsSection />
      <OffersSection />
      <StartNowSection />
    </div>
  );
};

export default HomePage;