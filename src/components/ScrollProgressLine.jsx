import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import "./ScrollProgressLine.css";

export default function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="side-progress-track" aria-hidden="true">
      <motion.div
        className="side-progress-bar"
        style={{ scaleY }}
      />
    </div>
  );
}

