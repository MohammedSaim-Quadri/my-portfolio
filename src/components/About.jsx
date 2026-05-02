import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "3.83", label: "GPA at NJIT" },
  { value: "RAG", label: "Production Systems" },
  { value: "LLMs", label: "Evaluation & Fine-Tuning" },
  { value: "Multimodal", label: "AI Pipelines" },
  { value: "CI/CD", label: "ML Deployment" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="bg-noir py-28 px-6">
      <div className="h-24 bg-gradient-to-b from-[#e8e8e3] to-black" />
      <div className="max-w-5xl mx-auto">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-xs tracking-[0.2em] uppercase text-chalk/30 mb-8"
        >
          About
        </motion.p>

        {/* Big heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[13vw] sm:text-[9vw] md:text-8xl leading-none text-chalk mb-16"
        >
          ABOUT
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-chalk text-xl font-body leading-relaxed mb-6">
              I build AI systems that are not just intelligent but also reliable.
            </p>

            <p className="text-chalk/70 text-base leading-relaxed mb-6">
              My work focuses on LLM systems, Agentic RAG pipelines, and multimodal AI. 
              I design end-to-end architectures that integrate retrieval, reasoning, and real-world data — 
              from research prototypes to production deployments.
            </p>

            <p className="text-chalk/70 text-base leading-relaxed mb-6">
              What differentiates my approach is a strong emphasis on evaluation. 
              I analyze hallucination behavior, benchmark model performance, and design systems 
              that operate under real-world constraints — especially in high-stakes domains like healthcare and enterprise automation.
            </p>

            <p className="text-chalk/50 text-sm leading-relaxed">
              I’m particularly interested in bridging the gap between cutting-edge AI research and scalable systems 
              that people can actually trust.
            </p>

            <div className="mt-10 flex gap-4 flex-wrap">
              <a
                href="https://linkedin.com/in/msaquadri"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 bg-chalk text-noir text-sm font-medium rounded-xl hover:bg-chalk/80 transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/MohammedSaim-Quadri"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 border border-chalk/20 text-chalk text-sm font-medium rounded-xl hover:border-chalk/50 transition-colors"
              >
                GitHub ↗
              </a>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-px bg-chalk/10 rounded-2xl overflow-hidden border border-chalk/10"
          >
            {stats.map((s, i) => (
              <div key={i} className="bg-noir p-8 hover:bg-white/5 transition-colors">
                <p className="font-display text-5xl text-chalk mb-2">{s.value}</p>
                <p className="text-chalk/40 text-xs font-mono uppercase tracking-widest leading-tight">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      <div className="h-24 bg-gradient-to-b from-black to-[#f5f5f0]" />
    </section>
  );
}
