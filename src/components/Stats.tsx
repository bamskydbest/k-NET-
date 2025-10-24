// src/components/Stats.tsx
import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaSmile,
  FaBroadcastTower,
  FaBuilding,
  FaFolderOpen,
} from "react-icons/fa";

interface CounterProps {
  from: number;
  to: number;
  duration?: number;
  suffix?: string;
  repeatDelay?: number;
}

const Counter: React.FC<CounterProps> = ({
  from,
  to,
  duration = 2,
  suffix = "",
  repeatDelay = 3000,
}) => {
  const [count, setCount] = useState(from);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let frame: number;
    let startTime: number | null = null;

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const value = Math.floor(from + (to - from) * progress);
      setCount(value);

      if (progress < 1) {
        frame = requestAnimationFrame(animateCount);
      } else {
        setTimeout(() => {
          startTime = null;
          frame = requestAnimationFrame(animateCount);
        }, repeatDelay);
      }
    };

    frame = requestAnimationFrame(animateCount);

    return () => cancelAnimationFrame(frame);
  }, [isInView, from, to, duration, repeatDelay]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 6 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="text-2xl sm:text-3xl font-extrabold mb-1"
    >
      {count}
      {suffix}
    </motion.span>
  );
};

const statsData = [
  { icon: <FaSmile size={40} />, label: "Happy Clients", value: 1000 },
  { icon: <FaBroadcastTower size={40} />, label: "MRIID Sites", value: 50 },
  { icon: <FaBuilding size={40} />, label: "Sister Companies", value: 7 },
  { icon: <FaFolderOpen size={40} />, label: "Portfolio Projects", value: 10 },
];

const Stats: React.FC = () => {
  return (
    <section
      id="achievements"
      className="relative py-14 bg-gradient-to-br from-[#0a1a2f] via-[#0f223a] to-[#133b2d] text-white "
    >
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-10"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our <span className="text-[#747D85]">Achievements</span>
        </motion.h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {statsData.map((s, i) => (
            <motion.div
              key={i}
              className="bg-white/5 rounded-xl p-6 flex flex-col items-center justify-center shadow-md relative overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 12,
                delay: i * 0.2,
              }}
            >
              <motion.div
                className="text-[#747D85] mb-3"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 1.5 + i * 0.2,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
              >
                {s.icon}
              </motion.div>

              <Counter from={0} to={s.value} suffix="+" duration={2} repeatDelay={3000} />

              <motion.p
                className="text-gray-300 text-sm sm:text-base font-medium mt-1"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.2 }}
              >
                {s.label}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
