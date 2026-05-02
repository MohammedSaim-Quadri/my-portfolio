import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Research from "./components/Research";
import Writing from "./components/Writings";
import Philosophy from "./components/Philosophy";
import "./index.css";
import { motion } from "framer-motion";

export default function App() {
  useEffect(() => {
    document.title = "Mohammed Saim — AI/ML Engineer";
  }, []);

  return (
    <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1.2 }}
  className="bg-chalk text-noir font-body"
>
  <Navbar />

  <Hero />

  <div className="section-divider" />
  <Research />

  <div className="section-divider" />
  <About />

  <Projects />

  <div className="section-divider" />
  <Experience />

  <div className="section-divider" />
  <Skills />

  <div className="section-divider" />
  <Philosophy />

  <Writing />

  <Contact />
  <Footer />
</motion.div>
  );
}