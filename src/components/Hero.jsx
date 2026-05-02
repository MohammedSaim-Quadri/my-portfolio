import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 80]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#e8e8e3] flex items-center justify-center">

      {/* ROLE TEXT */}
      <div className="absolute left-10 top-[25%] z-30 hidden md:block">
        <p className="text-noir/60 text-sm leading-relaxed">
          AI/ML Engineer · Building Reliable AI Systems
          <br />
          LLMs · RAG · Multimodal AI · Production ML
        </p>
      </div>

      {/* SCROLLING NAME */}
      <div className="absolute inset-0 flex items-center overflow-hidden z-0">
        <motion.div
          style={{ willChange: "transform" }}
          className="flex gap-24 whitespace-nowrap"
          animate={{ x: "-50%" }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <h1
              key={i}
              className="font-display text-[22vw] text-noir tracking-tighter"
            >
              MOHAMMED SAIM QUADRI
            </h1>
          ))}
        </motion.div>
      </div>

      {/* PROFILE IMAGE */}
      <div className="absolute bottom-0 w-full flex justify-center z-20">
        <motion.img
          src="/images/profile.png"
          alt="profile"
          style={{ y }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-[85vh] object-contain pointer-events-none select-none 
                     drop-shadow-[0_25px_80px_rgba(0,0,0,0.25)]"
        />
      </div>

      {/* SCROLL TEXT */}
      <div className="absolute bottom-10 right-10 text-sm text-noir/40 z-30">
        Scroll ↓
      </div>
      {/* GRADIENT FADE TO NEXT SECTION */}
      <div className="absolute bottom-0 left-0 w-full h-32 
  bg-gradient-to-b from-transparent to-black/5 
  z-10 pointer-events-none" />

    </section>
  );
}