import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const SECTION_IDS = [
  "home",
  "projects",
  "skills",
  "certificates",
  "blog",
  "resume",
  "about",
  "contact",
];

const ActiveSectionContext = createContext({
  activeSection: "home",
  setActiveSection: () => {},
  scrollToSection: () => {},
});

export function ActiveSectionProvider({ children }) {
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();
  const navigate = useNavigate();
  const isProgrammaticScroll = useRef(false);
  const scrollTimeoutRef = useRef(null);

  const scrollToSection = useCallback(
    (id) => {
      // If we are on an error/unknown route like /404, navigate back to home with hash
      const cleanPath = location.pathname.replace(/^\/+|\/+$/g, "");
      const isKnownRoute =
        cleanPath === "" || SECTION_IDS.includes(cleanPath);

      if (!isKnownRoute) {
        navigate(`/#${id}`);
        return;
      }

      const targetId = id || "home";
      const el = document.getElementById(targetId);

      isProgrammaticScroll.current = true;
      setActiveSection(targetId);

      if (targetId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }

      if (window.history && window.history.replaceState) {
        window.history.replaceState(
          null,
          "",
          targetId === "home" ? "/" : `#${targetId}`
        );
      }

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 850);
    },
    [location.pathname, navigate]
  );

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (isProgrammaticScroll.current) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollHeight = document.documentElement.scrollHeight;
          const clientHeight = document.documentElement.clientHeight;
          const scrollY = window.scrollY || window.pageYOffset;

          // If scrolled to bottom of page, activate last section
          if (scrollY + clientHeight >= scrollHeight - 60) {
            setActiveSection("contact");
            ticking = false;
            return;
          }

          // Offset line below sticky navbar
          const triggerY = scrollY + 160;
          let current = SECTION_IDS[0];

          for (const id of SECTION_IDS) {
            const el = document.getElementById(id);
            if (el) {
              const top = el.offsetTop;
              if (triggerY >= top) {
                current = id;
              }
            }
          }

          setActiveSection(current);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  // Handle browser back/forward buttons (hash changes)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && SECTION_IDS.includes(hash)) {
        scrollToSection(hash);
      } else if (!hash) {
        scrollToSection("home");
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [scrollToSection]);

  return (
    <ActiveSectionContext.Provider
      value={{ activeSection, setActiveSection, scrollToSection }}
    >
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function useActiveSection() {
  return useContext(ActiveSectionContext);
}

