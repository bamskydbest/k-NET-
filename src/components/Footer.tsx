import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setMessage({ type: "error", text: "Please enter your email." });
      setTimeout(() => setMessage(null), 4000);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://k-net-backend.onrender.com/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage({ type: "success", text: data.message || "Subscribed successfully!" });
        setEmail("");
      } else {
        setMessage({ type: "error", text: data.error || "Something went wrong." });
      }
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Server error. Please try again later." });
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  const columnVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.2, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <footer className="bg-gradient-to-br from-[#0a1a2f] via-[#0f223a] to-[#133b2d] text-white  overflow-x-hidden">
      <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-16">
        {/* Logo & Description */}
        <motion.div custom={0} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={columnVariants}>
          <img src="/knetdark-logo.png" alt="K-NET" className="h-10" />
          <p className="mt-4 text-[#747D85] max-w-sm">
            K-NET provides resilient infrastructure and digital solutions across Ghana and West Africa.
          </p>
        </motion.div>

        {/* Social Media */}
        <motion.div custom={1} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={columnVariants}>
          <h4 className="font-semibold mb-4 ml-2">Follow Us</h4>
          <div className="flex gap-4">
            {[
              { icon: <FaFacebookF size={20} />, link: "https://www.facebook.com/knetafrica/" },
              { icon: <FaInstagram size={20} />, link: "https://www.instagram.com/knetghana" },
              { icon: <FaLinkedinIn size={20} />, link: "https://www.linkedin.com/company/knet-ghana/" },
              { icon: <FaYoutube size={20} />, link: "https://www.youtube.com/@knetghana4228" },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform"
                whileHover={{ scale: 1.2, color: "#195c8f" }} // updated hover to blue
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Newsletter Subscription */}
        <motion.div custom={2} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={columnVariants}>
          <h4 className="font-semibold mb-4">Subscribe</h4>
          <p className="text-[#747D85] mb-2">Get the latest updates from K-NET.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="w-full sm:w-auto p-2 rounded text-white focus:outline-none border border-[#747D85] flex-1 bg-white/10"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
            <motion.button
              type="submit"
              className="bg-gradient-to-r from-[#747D85] to-[#195c8f] text-white px-4 py-2 rounded transition-transform"
              whileHover={{ scale: 1.05 }}
              disabled={loading}
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </motion.button>
          </form>
          {message && (
            <p className={`mt-2 text-sm ${message.type === "success" ? "text-green-400" : "text-red-400"}`}>
              {message.text}
            </p>
          )}
        </motion.div>

        {/* Contact Info */}
        <motion.div custom={3} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={columnVariants}>
          <h4 className="font-semibold mb-4">Contact</h4>
          <p className="text-[#747D85]">No.12 Roman Ridge St, Accra, Ghana</p>
          <p className="text-[#747D85] mt-2">info@knetgh.com</p>
          <p className="text-[#747D85] mt-2">+233 302 769 306</p>
          <p className="text-[#747D85] mt-2">+233 302 769 445</p>

        </motion.div>
      </div>

      <div className="bg-white/10 text-[#747D85] text-sm py-4 text-center">
        © {new Date().getFullYear()} K-NET. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
