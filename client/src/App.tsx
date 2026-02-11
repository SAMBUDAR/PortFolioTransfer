import Navbar from "./components/Navbar";
import Hero3D from "./components/Hero3D";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import ContactSection from "./components/ContactSection";
import MusicToggle from "./components/MusicToggle";
import "@fontsource/inter";

function App() {
  return (
    <div className="relative min-h-screen bg-[var(--dark-bg)]">
      <Navbar />
      <Hero3D />

      <div className="relative z-10">
        <AboutSection />

        <div className="w-full max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[var(--neon-blue)]/20 to-transparent" />
        </div>

        <SkillsSection />

        <div className="w-full max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[var(--neon-purple)]/20 to-transparent" />
        </div>

        <ProjectsSection />

        <div className="w-full max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[var(--neon-blue)]/20 to-transparent" />
        </div>

        <ExperienceSection />

        <div className="w-full max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[var(--neon-purple)]/20 to-transparent" />
        </div>

        <ContactSection />
      </div>

      <MusicToggle />
    </div>
  );
}

export default App;
