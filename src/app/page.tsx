import ExperienceSection from "./components/experience";
import EducationSection from "./components/education";
import HowIWorkSection from "./components/how-i-work";
import Header from "./components/header";
import Hero from "./components/hero";
import AboutSection from "./components/about";
import SkillsSection from "./components/skills";
import VideoBanner from "./components/video-banner";
import ProjectsSection from "./components/projects";
import MyWorkSection from "./components/my-work";
import Footer from "./components/footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAF7F2] overflow-x-clip selection:bg-[#8B5CF6] selection:text-white">
      <Header />
      <Hero />
      <AboutSection />
      <SkillsSection />
      <VideoBanner />
      <ExperienceSection />
      <EducationSection />
      <HowIWorkSection />
      <MyWorkSection />
      <ProjectsSection />
      <Footer />
    </main>
  );
}
