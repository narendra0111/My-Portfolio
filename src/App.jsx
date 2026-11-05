import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import BackToTop from "./components/BackToTop";
import ScrollProgressLine from "./components/ScrollProgressLine";
import PortfolioPage from "./pages/PortfolioPage";
import NotFound from "./pages/NotFound";
import { ActiveSectionProvider } from "./context/ActiveSectionContext";

export default function App() {
  return (
    <ActiveSectionProvider>
      <div className="app">
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<PortfolioPage />} />
            <Route path="/projects" element={<PortfolioPage target="projects" />} />
            <Route path="/skills" element={<PortfolioPage target="skills" />} />
            <Route path="/certificates" element={<PortfolioPage target="certificates" />} />
            <Route path="/blog" element={<PortfolioPage target="blog" />} />
            <Route path="/resume" element={<PortfolioPage target="resume" />} />
            <Route path="/about" element={<PortfolioPage target="about" />} />
            <Route path="/contact" element={<PortfolioPage target="contact" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="footer">
          © {new Date().getFullYear()} Narendra Raghuwanshi — Built with React
        </footer>
        <BackToTop />
        <ScrollProgressLine />
      </div>
    </ActiveSectionProvider>
  );
}
