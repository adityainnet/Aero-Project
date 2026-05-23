import HeroSection from "../sections/HeroSection";
import ProgramsSection from "../sections/ProgramsSection";
import FleetSection from "../sections/FleetSection";
import StatsSection from "../sections/StatsSection";
import TestimonialsSection from "../sections/TestimonialsSection";
import CTASection from "../sections/CTASection";

/**
 * Home page — all sections assembled.
 * Phase 3 : HeroSection
 * Phase 4 : ProgramsSection
 * Phase 5 : FleetSection
 * Phase 6 : StatsSection
 * Phase 7 : TestimonialsSection
 * Phase 8 : CTASection  (Footer lives in MainLayout)
 */
const Home = () => {
  return (
    <main className="w-full flex flex-col">
      <HeroSection />
      <ProgramsSection />
      <FleetSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
};

export default Home;
