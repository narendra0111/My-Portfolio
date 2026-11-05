import React, { useEffect } from "react";
import Home from "./Home";
import Projects from "./Projects";
import SkillNetwork from "./Skills";
import Certificates from "./Certificates";
import Blog from "./Blog";
import Resume from "./Resume";
import About from "./About";
import Contact from "./Contact";
import { useActiveSection, SECTION_IDS } from "../context/ActiveSectionContext";

export default function PortfolioPage({ target }) {
  const { scrollToSection } = useActiveSection();

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const initialTarget = target || (hash && SECTION_IDS.includes(hash) ? hash : null);

    if (initialTarget && SECTION_IDS.includes(initialTarget)) {
      const timer = setTimeout(() => {
        scrollToSection(initialTarget);
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [target, scrollToSection]);

  return (
    <div className="portfolio-content">
      <Home />
      <Projects />
      <SkillNetwork />
      <Certificates />
      <Blog />
      <Resume />
      <About />
      <Contact />
    </div>
  );
}

