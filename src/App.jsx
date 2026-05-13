import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { WHITE, BLACK } from "./constants/index.ts";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import EducationSection from "./components/EducationSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import ContactSection from "./components/ContactSection";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import Loader from "./components/Loader.jsx";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const App = () => {
  const heroReady = useRef(null);
  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    });
    if (typeof window !== "undefined") {
      document.body.style.overflow = "hidden";
    }
  });

  return (
    <>
      <Loader
        onComplete={() => {
          document.body.style.overflow = "";
          heroReady.current?.();
        }}
      />
      <div id="smooth-wrapper" style={{ zIndex: 2 }}>
        <div id="smooth-content">
          <main
            style={{
              background: WHITE,
              color: BLACK,
              overflowX: "hidden",
              position: "relative",
              zIndex: 20,
            }}
          >
            <HeroSection onReadyRegister={(fn) => (heroReady.current = fn)} />
            <AboutSection />
            <EducationSection />
            <ProjectsSection />
            <SkillsSection />
          </main>
          <ContactSection />
        </div>
      </div>
    </>
  );
};

export default App;
