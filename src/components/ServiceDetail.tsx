// src/pages/ServiceDetail.tsx
import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { motion } from "framer-motion";
import { servicesContent } from "../data/servicesContent";
import type { ServiceId, ServiceContent } from "../data/servicesContent";

const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();

  const service: ServiceContent | null =
    serviceId && serviceId in servicesContent
      ? servicesContent[serviceId as ServiceId]
      : null;

  if (!service) {
    navigate("/");
    return null;
  }

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden text-white "
      style={{
        backgroundImage: `url(${service.illustration})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Back button */}
      <div className="container mx-auto px-4 py-6 relative z-10">
        <Link
          to="/"
          className="inline-flex items-center text-[#195c8f] transition-transform duration-300 transform hover:scale-105 font-medium"
        >
          <FaArrowLeft className="mr-2" />
          Back 
        </Link>
      </div>

      {/* Hero Section (title + subtitle) */}
      <motion.section
        className="relative flex flex-col justify-center items-center text-center h-[40vh] md:h-[50vh] px-6 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-white"
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
        >
          {service.title}
        </motion.h1>

        <motion.p
          className="mt-3 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto"
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
        >
          {service.subtitle}
        </motion.p>
      </motion.section>

      {/* Description */}
      <motion.div
        className="container mx-auto px-4 py-8 relative z-10"
        variants={fadeUpVariant}
        initial="hidden"
        animate="visible"
      >
        <p className="text-gray-200 leading-relaxed text-lg md:text-xl max-w-3xl mx-auto text-center">
          {service.description}
        </p>
      </motion.div>

      {/* Feature Cards - scattered animation then align into 2 columns */}
      <div className="container mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {service.features.map((feature, idx) => {
          const randomX = Math.random() * 250 - 125;
          const randomY = Math.random() * 250 - 125;
          const randomRotate = Math.random() * 25 - 12.5;

          return (
            <motion.div
              key={idx}
              initial={{
                opacity: 0,
                x: randomX,
                y: randomY,
                rotate: randomRotate,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                x: 0,
                y: 0,
                rotate: 0,
                scale: 1,
              }}
              transition={{
                delay: idx * 0.25, // appear one after another
                type: "spring",
                stiffness: 80,
                damping: 12,
              }}
              className="relative group bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg text-center transition-all duration-500 cursor-pointer border border-transparent hover:border-[#195C8F] hover:shadow-2xl overflow-hidden"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(25,92,143,0.25)",
              }}
            >
              <div className="absolute inset-0 bg-[#195C8F] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              <h3 className="font-semibold text-[#195C8F] group-hover:text-white text-lg mb-2 transition-colors duration-500">
                {feature.title}
              </h3>
              <p className="text-[#555] group-hover:text-gray-100 text-sm leading-relaxed transition-colors duration-500">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ServiceDetail;
