// src/components/ScrollToTop.tsx
import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Define which sections are considered "dark"
  const darkSections = ["hero", "why-choose-us", "global-brands"]; // add any section IDs with dark backgrounds

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);

      // Determine if the button is over a dark section
      const buttonY = window.innerHeight - 80; // roughly bottom-6
      const sections = document.querySelectorAll("section");
      let dark = false;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const id = section.getAttribute("id");
        if (rect.top <= buttonY && rect.bottom >= buttonY) {
          if (id && darkSections.includes(id)) {
            dark = true;
          }
        }
      });

      setIsDark(dark);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // run initially
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.3 }}
          className="fixed right-6 bottom-6 z-50 p-4 rounded-full shadow-lg transition-colors duration-300 transform hover:scale-110"
          style={{
            backgroundColor: isDark ? "#ffffff" : "#083b78",
            color: isDark ? "#083b78" : "#ffffff",
          }}
          aria-label="Scroll to top"
        >
          <FaArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
