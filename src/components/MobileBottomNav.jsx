import React, { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutGrid,
  Briefcase,
  Code2,
  Award,
  BookOpen,
  FileText,
  User,
  Mail,
} from "lucide-react";
import "./MobileBottomNav.css";

const navItems = [
  { label: "Home", to: "/", icon: LayoutGrid },
  { label: "Projects", to: "/projects", icon: Briefcase },
  { label: "Skills", to: "/skills", icon: Code2 },
  { label: "Certificates", to: "/certificates", icon: Award },
  { label: "Blog", to: "/blog", icon: BookOpen },
  { label: "Resume", to: "/resume", icon: FileText },
  { label: "About Me", to: "/about", icon: User },
  { label: "Contact", to: "/contact", icon: Mail },
];

export default function MobileBottomNav() {
  const location = useLocation();
  const activeItemRef = useRef(null);

  // Auto-scroll the active item into view when route changes
  useEffect(() => {
    if (activeItemRef.current) {
      activeItemRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [location.pathname]);

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.to === "/"
            ? location.pathname === "/"
            : location.pathname.startsWith(item.to);

        return (
          <NavLink
            key={item.to}
            to={item.to}
            ref={isActive ? activeItemRef : null}
            className={({ isActive }) =>
              `bottom-nav-item ${isActive ? "active" : ""}`
            }
          >
            <div className="bottom-nav-icon">
              <Icon size={20} strokeWidth={isActive ? 2.4 : 1.8} />
            </div>
            <span className="bottom-nav-label">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
