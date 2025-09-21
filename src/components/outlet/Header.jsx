import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const colors = {
  electricBlue: "#1E90FF",
  deepNeonBlue: "#0A3D91",
  flashYellow: "#FFD300",
  charcoalGray: "#1A1A1A",
  softGradientNeutral: "#2E2E2E",
  textWhite: "#FFFFFF",
};

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navItem = [
    { name: "Home", slug: "/" },
    { name: "About", slug: "/about" },
    { name: "Contact", slug: "/contact" },
  ];

  useEffect(() => {
    setMenuOpen(false); 
  }, [location]);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="sticky top-0 z-50 w-full font-[Poppins] overflow-x-hidden"
      style={{
        background: "rgba(26, 26, 26, 0.4)", 
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        position: "relative",
      }}
    >
      {/* Glass shine overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(120deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)",
          pointerEvents: "none", 
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8  flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="JWL Logo"
            className="w-20 h-20 object-contain  drop-shadow-lg"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-lg font-bold items-center">
          {navItem.map((item) => (
            <Link key={item.name} to={item.slug} className="relative group">
              <span
                className="transition-colors text-[#0A3D91] hover:text-[#1E90FF]"
                
              >
                {item.name}
              </span>
              <span
                className="absolute left-0 -bottom-1 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
                style={{ backgroundColor: colors.electricBlue }}
              ></span>
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden text-2xl ml-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          style={{ color: colors.flashYellow }}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col gap-4 md:hidden px-6 pb-6 text-sm font-semibold overflow-x-hidden"
            style={{
              background: "rgba(46, 46, 46, 0.6)",
              backdropFilter: "blur(15px) saturate(160%)",
              WebkitBackdropFilter: "blur(15px) saturate(160%)",
              borderTop: "1px solid rgba(255,255,255,0.15)",
              color: colors.textWhite,
              borderRadius: "0 0 1rem 1rem", 
            }}
          >
            {navItem.map((item) => (
              <Link
                key={item.name}
                to={item.slug}
                className="border-b py-2 transition-colors"
                style={{
                  borderColor: "rgba(255,255,255,0.1)",
                }}
              >
                {item.name}
              </Link>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Header;
