import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Work", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Writing", href: "#writing" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScroll = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-0 right-0 z-50 px-4"
    >
      <div
        className={`max-w-5xl mx-auto flex items-center justify-between px-5 py-3 rounded-2xl transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm border border-black/5"
            : "bg-white/60 backdrop-blur-sm"
        }`}
      >
        {/* Logo */}
        <a href="#" onClick={(e) => handleScroll(e, "#")} className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-noir rounded-lg flex items-center justify-center">
            <span className="text-chalk font-display text-sm">MSQ</span>
          </div>
          <span className="font-body font-semibold text-sm hidden sm:block">
            MOHAMMED SAIM QUADRI
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={(e) => handleScroll(e, l.href)}
              className="group relative px-4 py-1.5 text-sm font-medium text-noir/60 hover:text-noir transition-colors"
            >
              {l.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-noir transition-all group-hover:w-6"></span>
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="mailto:mohammedsaimquadri@gmail.com"
          className="hidden md:block px-5 py-2 bg-noir text-chalk text-sm font-medium rounded-xl hover:bg-noir/80 transition-colors"
        >
          Hire Me
        </a>

        {/* Mobile Menu */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`w-5 h-0.5 bg-noir ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-5 h-0.5 bg-noir ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-5 h-0.5 bg-noir ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 max-w-5xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg"
          >
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => handleScroll(e, l.href)}
                className="block py-3 text-sm border-b last:border-0"
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}