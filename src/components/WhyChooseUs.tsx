// src/components/WhyChooseUs.tsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaNetworkWired,
  FaCloud,
  FaSatelliteDish,
  FaUsersCog,
} from "react-icons/fa";

const images = [
  "/server-man.jpg",
  "/server-mann.jpg",
  "/server-woman.jpg",
  "/server.jpg",
];

const WhyChooseUs: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000); // every 4 seconds
    return () => clearInterval(interval);
  }, []);

  // determine current and next image for each side
  const leftImg = images[index];
  const rightImg = images[(index + 1) % images.length];

  return (
    <section
      id="why-choose-us"
      className="relative py-20 bg-gradient-to-br from-[#0a1a2f] via-[#0f223a] to-[#133b2d] text-white overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold relative inline-block"
          >
            Why{" "}
            <span className="text-[#747D85]">Choose</span>{" "}
            <span className="bg-gradient-to-r from-[#747D85] to-[#195c8f] bg-clip-text text-transparent">
              Us
            </span>
            <motion.span
              className="block h-1 bg-[#747D85] rounded-full mt-3 mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: "60%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            />
          </motion.h2>
        </div>

        {/* First row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 mb-20">
          {/* Image (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden rounded-2xl shadow-lg relative h-[350px]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={leftImg}
                src={leftImg}
                alt="Why choose us"
                className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 1 }}
              />
            </AnimatePresence>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-3xl font-semibold mb-4">
              Pushing the limits of what's possible.
            </h3>
            <p className="text-gray-300 leading-relaxed">
              K-NET’s business solutions offer unrivalled levels of reliability,
              performance, customer service and value. We have state-of-the-art
              infrastructure and tremendous knowledge in telecommunication and
              broadcasting solutions. Our Satellite teleport covers all over
              Ghana as well as West & Central Africa. We deliver world-class
              telecoms services comparable to any telecom services to be found
              anywhere in the world.
            </p>
          </motion.div>
        </div>

        {/* Second row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-3xl font-semibold mb-4">
              24/7 Support
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              We have a Networks Operation Centre with highly skilled network
              engineers ensuring 99.5% uptime with fast & efficient
              troubleshooting.
            </p>

            {/* Icons */}
            <div className="flex flex-wrap gap-4 mt-4">
              {[FaNetworkWired, FaCloud, FaSatelliteDish, FaUsersCog].map(
                (Icon, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.15, rotate: 8 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 10,
                    }}
                    className="w-14 h-14 flex items-center justify-center rounded-full bg-[#747D85]/20 text-[#747D85] text-xl shadow-md"
                  >
                    <Icon />
                  </motion.div>
                )
              )}
            </div>
          </motion.div>

          {/* Image (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden rounded-2xl shadow-lg relative h-[350px]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={rightImg}
                src={rightImg}
                alt="Why choose us team"
                className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 1 }}
              />
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
