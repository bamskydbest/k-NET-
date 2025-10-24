// src/components/Loader.tsx
import React from "react";
import { motion } from "framer-motion";
import knetLogo from "/knetdark-logo.png";

const Loader: React.FC = () => {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-white dark:bg-black z-50"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.img
        src={knetLogo}
        alt="K-NET Logo"
        className="w-36 h-36 object-contain" // ⬆️ slightly larger and more visible
        animate={{
          y: [0, -25, 0], // ⬆️ smooth bounce effect
        }}
        transition={{
          duration: 1.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
};

export default Loader;
