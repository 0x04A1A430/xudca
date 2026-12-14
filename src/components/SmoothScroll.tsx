import React, { useEffect } from "react";

/**
 * Enables native smooth scrolling for anchor navigation without hijacking
 * wheel/touch input (which tends to break on mobile).
 */
const SmoothScroll: React.FC = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "smooth";

    return () => {
      root.style.scrollBehavior = previous;
    };
  }, []);

  return null;
};

export default SmoothScroll;
