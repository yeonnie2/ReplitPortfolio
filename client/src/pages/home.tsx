import { useEffect } from "react";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ExperienceSection from "@/components/experience-section";
import PortfolioSection from "@/components/portfolio-section";
import SkillsSection from "@/components/skills-section";
import ClientLogos from "@/components/client-logos";
import Footer from "@/components/footer";

export default function Home() {
  useEffect(() => {
    // Register GSAP plugins
    if (typeof window !== 'undefined' && window.gsap) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }
  }, []);

  return (
    <main data-testid="home-page">
      <Navigation />
      <HeroSection />
      <ExperienceSection />
      <PortfolioSection />
      <SkillsSection />
      <ClientLogos />
      <Footer />
    </main>
  );
}
