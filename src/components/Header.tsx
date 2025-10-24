// src/components/Header.tsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";
import { Link } from "react-router-dom";

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}

const NavLink: React.FC<{
  href?: string;
  children: React.ReactNode;
  activeSection?: string;
  section?: string;
  dropdown?: { label: string; href: string }[];
}> = ({ href, children, activeSection, section, dropdown }) => {
  const [open, setOpen] = useState(false);
  const isActive =
    activeSection === section
      ? "text-[#195c8f] relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-[#747D85]"
      : "text-[#195c8f] hover:text-[#747D85]";

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Only handle internal anchor links
    if (!href?.startsWith("#")) return;

    const isHomePage = window.location.pathname === "/";
    if (!isHomePage) {
      // Navigate back to home and preserve hash
      e.preventDefault();
      window.location.href = `/${href}`;
    }
  };

  return (
    <div
      className="relative group"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {dropdown ? (
        <a
          href={href}
          className={`transition-transform transform hover:scale-105 relative flex items-center gap-1 cursor-pointer ${isActive}`}
        >
          {children}
          <HiChevronDown
            className={`w-4 h-4 ml-1 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </a>
      ) : href?.startsWith("#") ? (
        <a
          href={href}
          onClick={handleAnchorClick}
          className={`transition-transform transform hover:scale-105 relative flex items-center gap-1 cursor-pointer ${isActive}`}
        >
          {children}
        </a>
      ) : (
        <Link
          to={href || "#"}
          className={`transition-transform transform hover:scale-105 relative flex items-center gap-1 cursor-pointer ${isActive}`}
        >
          {children}
        </Link>
      )}

      {dropdown && (
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 mt-3 w-56 bg-white dark:bg-black rounded-lg shadow-xl z-30"
            >
              {dropdown.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="block px-5 py-3 text-sm text-[#195c8f] hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
};


const Header: React.FC<HeaderProps> = ({}) => {
  const [open, setOpen] = useState(false);
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const [showCTA, setShowCTA] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = [
      "hero",
      "services",
      "why-choose-us",
      "global-brands",
      "achievements",
      "contact",
    ];
    const handleScroll = () => {
      let current = "hero";
      for (const id of sections) {
        const section = document.getElementById(id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);

      const hero = document.querySelector("#hero");
      if (hero) {
        const heroBottom = hero.getBoundingClientRect().bottom;
        setShowCTA(heroBottom < 0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const services = [
    { label: "Satellite Teleport", href: "/services/satellite-teleport" },
    { label: "Digital Broadcasting", href: "/services/digital-broadcasting" },
    { label: "NSP • ISP • VSAT", href: "/services/nsp-isp-vsat" },
    { label: "IoT Solutions", href: "/services/iot-solutions" },
    { label: "Rural Telephony", href: "/services/rural-telephony" },
    { label: "Solar Power Systems", href: "/services/solar-power-systems" },
    { label: "Cloud & Hosting", href: "/services/cloud-and-hosting" },
  ];

  return (
    <header className="sticky top-0 z-40 transition-colors duration-300 shadow-sm bg-white dark:bg-black">
      <div className="container mx-auto px-4 py-3 flex items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <img src="/knetdark-logo.png" alt="K-NET" className="h-10 w-auto" />
        </div>

        {/* Desktop nav with increased spacing */}
        <nav className="hidden md:flex items-center gap-9 ml-auto mr-20">
          <NavLink href="#hero" section="hero" activeSection={activeSection}>
            Home
          </NavLink>

          <NavLink
            href="#services"
            section="services"
            activeSection={activeSection}
            dropdown={services}
          >
            Services
          </NavLink>

          <NavLink
            href="#why-choose-us"
            section="why-choose-us"
            activeSection={activeSection}
          >
            Why Choose Us
          </NavLink>
          <NavLink
            href="#global-brands"
            section="global-brands"
            activeSection={activeSection}
          >
            Global Brands
          </NavLink>
          <NavLink
            href="#achievements"
            section="achievements"
            activeSection={activeSection}
          >
            Achievements
          </NavLink>
          <NavLink
            href="#contact"
            section="contact"
            activeSection={activeSection}
          >
            Contact
          </NavLink>

          {showCTA && (
            <a
              className="ml-3 inline-block px-4 py-2 rounded bg-[#747D85] text-white shadow-lg hover:bg-[#5d656d] hover:scale-105 transition-transform duration-300"
              href="#contact"
            >
              Get In Touch
            </a>
          )}
        </nav>

        {/* Mobile toggle */}
<div className="md:hidden flex items-center gap-2 ml-auto">
  <button
    aria-label="Toggle menu"
    onClick={() => setOpen(!open)}
    className="p-2 transition-transform duration-300"
  >
    {open ? (
      // X / Close icon
      <motion.svg
        key="close"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#195c8f"
        strokeWidth="2"
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: 90, opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 18L18 6M6 6l12 12"
        />
      </motion.svg>
    ) : (
      // Hamburger icon
      <motion.svg
        key="menu"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#195c8f"
        strokeWidth="2"
        initial={{ rotate: 90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: -90, opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 6h16M4 12h16M4 18h16"
        />
      </motion.svg>
    )}
  </button>
</div>

      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden bg-white dark:bg-black shadow-lg"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-4 space-y-4">
              <a
                href="#hero"
                className={`block ${
                  activeSection === "hero"
                    ? "text-[#747D85] underline"
                    : "text-[#195c8f]"
                }`}
                onClick={() => setOpen(false)}
              >
                Home
              </a>

              {/* Dropdown for mobile */}
              <div>
                <button
                  className="w-full flex justify-between items-center text-[#195c8f] py-2"
                  onClick={() => setServiceMenuOpen((prev) => !prev)}
                >
                  <a href="#services" className="flex-1 text-left">
                    Services
                  </a>
                  <HiChevronDown
                    className={`w-5 h-5 ml-1 transition-transform ${
                      serviceMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {serviceMenuOpen && (
                  <div className="pl-4 space-y-3 mt-2">
                    {services.map((s) => (
                      <Link
                        key={s.href}
                        to={s.href}
                        className="block text-sm text-[#195c8f] hover:text-[#747D85]"
                        onClick={() => setOpen(false)}
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="#why-choose-us"
                className={`block ${
                  activeSection === "why-choose-us"
                    ? "text-[#747D85] underline"
                    : "text-[#195c8f]"
                }`}
                onClick={() => setOpen(false)}
              >
                Why Choose Us
              </a>
              <a
                href="#global-brands"
                className={`block ${
                  activeSection === "global-brands"
                    ? "text-[#747D85] underline"
                    : "text-[#195c8f]"
                }`}
                onClick={() => setOpen(false)}
              >
                Global Brands
              </a>
              <a
                href="#achievements"
                className={`block ${
                  activeSection === "achievements"
                    ? "text-[#747D85] underline"
                    : "text-[#195c8f]"
                }`}
                onClick={() => setOpen(false)}
              >
                Achievements
              </a>
              <a
                href="#contact"
                className={`block ${
                  activeSection === "contact"
                    ? "text-[#747D85] underline"
                    : "text-[#195c8f]"
                }`}
                onClick={() => setOpen(false)}
              >
                Contact
              </a>

              {showCTA && (
                <a
                  className="inline-block mt-2 px-4 py-2 rounded bg-[#747D85] text-white hover:bg-[#5d656d] hover:scale-105 transition-transform duration-300"
                  href="#contact"
                  onClick={() => setOpen(false)}
                >
                  Get In Touch
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
