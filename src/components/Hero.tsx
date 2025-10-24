// src/components/Hero.tsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Hero: React.FC = () => {
  // Support both lowercase .jpg and uppercase .JPG
  const slides = Array.from({ length: 13 }, (_, i) => {
    const index = i + 1;
    return [`/slide/${index}.jpg`, `/slide/${index}.JPG`];
  }).flat();

  const [current, setCurrent] = useState(0);

  // Auto-change every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden">
      {/* Slideshow background */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence>
          <motion.img
            key={slides[current]}
            src={slides[current]}
            alt={`Slide ${(current % 13) + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              // Fallback if lowercase/uppercase mismatch
              const img = e.currentTarget;
              if (img.src.endsWith(".jpg")) {
                img.src = img.src.replace(".jpg", ".JPG");
              } else if (img.src.endsWith(".JPG")) {
                img.src = img.src.replace(".JPG", ".jpg");
              }
            }}
          />
        </AnimatePresence>
      </div>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Floating shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute w-72 h-72 bg-[#747D85]/30 rounded-full blur-3xl -top-20 -left-20"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-[#195c8f]/30 rounded-full blur-3xl bottom-0 right-0"
          animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      {/* Hero text */}
      <div className="relative z-10 flex flex-col items-center justify-end h-full px-6 text-center text-white pb-24 sm:pb-32">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight max-w-4xl"
        >
          Connecting <span className="text-[#747D85]">Africa</span> with{" "}
          <span className="bg-gradient-to-r from-[#747D85] to-[#195c8f] bg-clip-text text-transparent">
            Digital Infrastructure
          </span>
        </motion.h1>

        <motion.p
          className="mt-6 text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          Resilient satellite teleport, digital broadcasting, enterprise connectivity and
          cloud solutions powering businesses.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <a
            href="#contact"
            className="bg-[#747D85] px-6 py-3 rounded-lg shadow-lg hover:scale-105 transition transform"
          >
            Get In Touch
          </a>
          <a
            href="#services"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-[#195c8f] transition"
          >
            Our Services
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
