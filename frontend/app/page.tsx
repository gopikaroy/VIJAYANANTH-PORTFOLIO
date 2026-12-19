import { siteContent } from "@/content/data";
import { Navbar } from "@/components/Navbar";
import { MarqueeBand } from "@/components/MarqueeBand";
import { HeroSection } from "@/sections/HeroSection";
import { StatsSection } from "@/sections/StatsSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { AboutSection } from "@/sections/AboutSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { ContactSection } from "@/sections/ContactSection";
import { Footer } from "@/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative overflow-x-clip">
        <HeroSection />
        <StatsSection />
        <MarqueeBand items={siteContent.marquees.afterHero} className="my-12 sm:my-16" />
        <ProjectsSection />
        <MarqueeBand items={siteContent.marquees.afterProjects} reverse className="my-6" />
        <AboutSection />
        <SkillsSection />
        <MarqueeBand items={siteContent.marquees.afterSkills} className="my-6" />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
