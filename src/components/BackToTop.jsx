import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useActiveSection } from "../context/ActiveSectionContext";
import "./BackToTop.css";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { scrollToSection } = useActiveSection();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setVisible(scrollY > 400);

      if (docHeight > 0) {
        const progress = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (scrollProgress / 100) * circumference;

  return (
    <button
      className="back-to-top-btn"
      onClick={() => scrollToSection("home")}
      aria-label="Scroll to top"
      title="Back to top"
    >
      <svg className="progress-ring" width="44" height="44">
        <circle
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="2.5"
          fill="transparent"
          r={radius}
          cx="22"
          cy="22"
        />
        <circle
          className="progress-ring-fill"
          stroke="var(--accent, #00b4ff)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="22"
          cy="22"
          style={{
            strokeDasharray: circumference,
            strokeDashoffset,
          }}
        />
      </svg>
      <ArrowUp size={16} className="back-to-top-icon" />
    </button>
  );
}

