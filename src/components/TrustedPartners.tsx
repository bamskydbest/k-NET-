// src/components/TrustedPartners.tsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const logos: string[] = [
  "/logos/trango.png",
  "/logos/ses.png",
  "/logos/idirect.png",
  "/logos/newtec.png",
  "/logos/rhode.png",
  "/logos/enensys.png",
  "/logos/azercosmos.png",
  "/logos/spacepath.png",
  "/logos/2w.jpg",
  "/logos/abs.png",
  "/logos/african.png",
  "/logos/ayecka.png",
  "/logos/blackmagic.png",
  "/logos/cloud.png",
  "/logos/google.png",
  "/logos/harmonic.png",
  "/logos/inetvu.png",
  "/logos/ja.png",
  "/logos/kratos.png",
  "/logos/live.png",
  "/logos/nagra.png",
  "/logos/omtech.png",
  "/logos/paneda.png",
  "/logos/sencore.png",
  "/logos/st.png",
  "/logos/terresat.png",
  "/logos/vanu.png",
  "/logos/victron.png",
  "/logos/videocash.png",
  "/logos/wellav.png",
];

// Utility to shuffle array
const shuffleArray = (array: string[]) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const TrustedPartners: React.FC = () => {
  const [shuffledLogos, setShuffledLogos] = useState<string[]>(logos);

  // Shuffle every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setShuffledLogos((prev) => shuffleArray(prev));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section
      id="global-brands"
      className="relative py-16 bg-white"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto px-6 lg:px-12 text-center">
        {/* HEADER */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
          <span className="relative">
            25+ years{" "}
            <span className="bg-gradient-to-r from-[#747D85] to-[#195c8f] bg-clip-text text-transparent">
              we’ve worked
            </span>{" "}
            with global brands
            <span className="block w-24 h-1 mt-2 mx-auto bg-gradient-to-r from-[#747D85] to-[#195c8f] rounded-full"></span>
          </span>
        </h2>

        {/* LOGOS GRID */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8 lg:gap-10 place-items-center">
          <AnimatePresence>
            {shuffledLogos.map((logo, index) => (
              <motion.div
                key={logo} // key by logo so motion can track positions
                layout // 🔑 enables smooth position swapping
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="flex items-center justify-center"
              >
                <img
                  src={logo}
                  alt={`Partner logo ${index + 1}`}
                  className="h-10 sm:h-14 md:h-16 lg:h-20 object-contain transition-transform duration-300 hover:scale-110"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
};

export default TrustedPartners;
