// src/components/Services.tsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { servicesContent } from "../data/servicesContent";

interface Service {
  title: string;
  subtitle?: string;
  description: string;
  illustration: string;
  features: (string | Record<string, unknown>)[];
}

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, when: "beforeChildren" },
  },
};

const contentVariants: Variants = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Services: React.FC = () => {
  // Safe cast for readonly entries
  const services = Object.entries(servicesContent) as unknown as [string, Service][];

  return (
    <section
      id="services"
      className="relative py-0 bg-gradient-to-br from-[#0a1a2f] via-[#0f223a] to-[#133b2d] text-white overflow-x-hidden"
    >
      <div className="container mx-auto px-0">
        {/* Header */}
        <motion.div
          className="text-center py-16 px-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
         <h2
  className="
    text-3xl sm:text-4xl md:text-5xl 
    font-bold 
    leading-tight 
    tracking-tight 
    flex flex-wrap justify-center gap-2
  "
>
  <span className="whitespace-nowrap">Our</span>
  <span className="text-[#747D85] whitespace-nowrap">Services</span>
  <span className="bg-gradient-to-r from-[#747D85] to-[#195C8F] bg-clip-text text-transparent whitespace-nowrap">
    Portfolio
  </span>
</h2>

          <motion.span
            className="block h-1 bg-[#747D85] rounded-full mt-4 mx-auto w-1/3"
            initial={{ width: 0 }}
            whileInView={{ width: "33%" }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          />
        </motion.div>

        {/* Service Rows */}
        <div className="flex flex-col gap-0">
          {services.map(([slug, s], index) => {
            const isImageLeft = index % 2 === 0;

            const contentBlock = (
              <motion.div
                className="w-full lg:w-1/2 p-6 sm:p-10 flex flex-col justify-center bg-gradient-to-r from-[#0f223a]/80 to-[#0a1a2f]/80"
                variants={contentVariants}
              >
                <h3 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">
                  <span className="bg-gradient-to-r from-[#747D85] to-[#195C8F] bg-clip-text text-transparent">
                    {s.title}
                  </span>
                </h3>
                {s.subtitle && (
                  <p className="text-[#747D85] mb-2 sm:mb-4">{s.subtitle}</p>
                )}
                <p className="text-gray-400 mb-2 sm:mb-4">{s.description}</p>
                <ul className="list-disc list-inside text-gray-400 mb-2 sm:mb-4 space-y-1">
                  {s.features.map((f, i) => (
                    <li key={i}>
                      {typeof f === "string"
                        ? f
                        : "title" in f
                        ? (f as any).title
                        : JSON.stringify(f)}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/services/${slug}`}
                  className="inline-block bg-[#747D85] hover:bg-[#195C8F] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-lg font-medium transition-colors"
                >
                  Learn More
                </Link>
              </motion.div>
            );

            const imageBlock = (
              <motion.div
                variants={imageVariants}
                className="w-full lg:w-1/2 h-96 sm:h-[500px] md:h-[550px] lg:h-[600px] relative"
              >
                <img
                  src={s.illustration}
                  alt={s.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            );

            return (
             <motion.div
  key={slug}
  className={`flex flex-col ${
    isImageLeft ? "lg:flex-row" : "lg:flex-row-reverse"
  } w-full`}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  variants={containerVariants}
>
  {imageBlock}
  {contentBlock}
</motion.div>

            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
