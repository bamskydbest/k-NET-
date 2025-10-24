// src/App.tsx
import React, { useState, useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Industries from "./components/WhyChooseUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ServiceDetail from "./components/ServiceDetail";
import Testimonials from "./components/TrustedPartners";
import ScrollToTop from "./components/ScrollToTop";
import Stats from "./components/Stats";
import Loader from "./components/Loader";

function scrollToHash() {
  if (window.location.hash) {
    const id = window.location.hash.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      // wait for React to render
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }
}


const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const isFirstLoad = useRef(true);

  // ✅ Dark mode logic
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  // ✅ Loader logic
useEffect(() => {
  const hasHash = !!window.location.hash;

  // ✅ Skip loader entirely if current URL has a hash (#)
  if (hasHash) {
    setLoading(false);

    // ⏳ wait until after render before scrolling
    setTimeout(() => {
      scrollToHash();
    }, 500);

    return;
  }

  // ✅ Show loader once on first load (no hash)
  if (isFirstLoad.current) {
    isFirstLoad.current = false;
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }

  // ✅ Show loader only on full route change (not hash)
  setLoading(true);
  const timer = setTimeout(() => setLoading(false), 1200);
  return () => clearTimeout(timer);
}, [location.pathname]);


  if (loading) {
    return <Loader />;
  }

  return (
    <div className="font-sans transition-colors duration-300 bg-white dark:bg-knet-blue text-black dark:text-white">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Services />
              <Industries />
              <Testimonials />
              <Stats />
              <Contact />
              <ScrollToTop />
            </>
          }
        />
        <Route path="/services/:serviceId" element={<ServiceDetail />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
