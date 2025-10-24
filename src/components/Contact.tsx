import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactForm>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<null | "sending" | "sent" | "error" | "incomplete" | "invalidEmail" | "invalidName">(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const validateName = (name: string) => /^[A-Za-z\s]{2,}$/.test(name.trim());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check for empty fields first
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("incomplete");
      return;
    }

    // Validate name
    if (!validateName(form.name)) {
      setStatus("invalidName");
      return;
    }

    // Validate email format
    if (!validateEmail(form.email)) {
      setStatus("invalidEmail");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("https://k-net-backend.onrender.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error("Error response:", errorData);
        throw new Error(errorData.message || "Network error");
      }

      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Fetch error:", err);
      setStatus("error");
    }
  };

  useEffect(() => {
    if (
      status === "sent" ||
      status === "error" ||
      status === "incomplete" ||
      status === "invalidEmail" ||
      status === "invalidName"
    ) {
      const timer = setTimeout(() => setStatus(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const containerVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="contact" className="container mx-auto px-4 py-4 overflow-x-hidden">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">Contact Us</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <motion.div
          className="bg-gradient-to-br from-[#0a1a2f] via-[#0f223a] to-[#133b2d] p-8 rounded-lg shadow-lg text-white"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <motion.div variants={itemVariants}>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded bg-white/10 placeholder-white text-white focus:ring-2 focus:ring-[#747D85] outline-none"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                type="email"
                placeholder="Email"
                className="w-full p-3 rounded bg-white/10 placeholder-white text-white focus:ring-2 focus:ring-[#747D85] outline-none"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                placeholder="Message"
                rows={5}
                className="w-full p-3 rounded bg-white/10 placeholder-white text-white focus:ring-2 focus:ring-[#747D85] outline-none resize-none"
              />
            </motion.div>

            <motion.button
              type="submit"
              className="bg-gradient-to-r from-[#747D85] to-[#195c8f] text-white font-semibold px-6 py-3 rounded shadow-lg hover:scale-105 transition-transform"
              variants={itemVariants}
              whileHover={{ scale: 1.05, rotate: [0, 2, -2, 0] }}
              transition={{ duration: 0.4 }}
            >
              Send Message
            </motion.button>

            {/* Status messages */}
            {status === "sending" && <p className="text-sm text-white/70">Sending...</p>}
            {status === "sent" && <p className="text-sm text-green-400">✅ Message sent. Thank you!</p>}
            {status === "error" && (
              <p className="text-sm text-red-400">❌ Error sending message. Please try again.</p>
            )}
            {status === "incomplete" && (
              <p className="text-sm text-yellow-400">⚠️ Please fill in all fields before submitting.</p>
            )}
            {status === "invalidEmail" && (
              <p className="text-sm text-yellow-400">⚠️ Please enter a valid email address (e.g. name@example.com).</p>
            )}
            {status === "invalidName" && (
              <p className="text-sm text-yellow-400">⚠️ Name must contain only letters and be at least 2 characters.</p>
            )}
          </form>
        </motion.div>

        {/* Right side illustration */}
        <div className="hidden lg:flex items-center justify-center overflow-hidden">
          <motion.img
            src="/customer.jpg"
            alt="Contact Illustration"
            className="max-w-full h-auto rounded-lg shadow-lg"
            animate={{ y: [0, -20, 0], rotate: [0, 2, -2, 0], scale: [1, 1.05, 1, 1.05] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
