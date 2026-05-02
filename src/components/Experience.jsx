import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
const experiences = [
  {
    role: "Research Assistant",
    org: "NJIT — PID Lab",
    period: "Feb 2026 – April 2026",
    location: "Newark, NJ",

    bullets: [
      "Engineered ML regression models on high-dimensional Motion Capture (MoCap) data for clinical rehabilitation systems",
      "Built feature extraction pipelines converting biomechanical signals into structured ML-ready datasets",
      "Designed cross-validation frameworks across diverse motion datasets to improve model robustness",
      "Established reliability benchmarks for real-world healthcare deployment",
    ],

    impact: [
      { metric: "Clinical AI", detail: "Healthcare Application" },
      { metric: "High-Dim", detail: "Signal Processing" },
      { metric: "Robust", detail: "Model Validation" },
    ],

    tags: [
      "ML Systems",
      "Feature Engineering",
      "Signal Processing",
      "Healthcare AI",
      "Python",
    ],
  },

  {
    role: "Software Developer & Research Intern",
    org: "ApTSi",
    period: "Feb 2023 – July 2024",
    location: "Burlington, MA (Remote)",

    bullets: [
      "Built LLM-powered enterprise systems using Llama-3 + LangChain for production workflows",
      "Improved retrieval accuracy by 42% through prompt optimization and fine-tuning strategies",
      "Architected multimodal NLP pipelines (OCR + Whisper ASR) — increased automation throughput by 45%",
      "Reduced manual engineering effort by 60% via no-code backend generation system",
      "Containerized ML pipelines using Docker & Kubernetes for reproducible deployments",
      "Improved system reliability by 30% through unit + integration testing pipelines",
      "Designed ETL workflows for large-scale unstructured data processing",
    ],

    impact: [
      { metric: "+42%", detail: "Retrieval Accuracy" },
      { metric: "+45%", detail: "Automation Throughput" },
      { metric: "-60%", detail: "Manual Effort" },
      { metric: "+30%", detail: "Reliability" },
    ],

    tags: [
      "LLMs",
      "LangChain",
      "Multimodal AI",
      "Docker",
      "Kubernetes",
      "ETL",
      "Testing",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="bg-[#e8e8e3] py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.p
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="font-mono text-xs tracking-[0.2em] uppercase text-noir/30 mb-8"
        >
          Experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[13vw] sm:text-[9vw] md:text-8xl leading-none text-noir mb-16"
        >
          CAREER
        </motion.h2>

        <div className="space-y-px">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white rounded-2xl p-8 md:p-10 mb-4 border border-black/5 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-body font-semibold text-xl text-noir mb-1">{exp.role}</h3>
                  <p className="font-display text-3xl text-noir/20 tracking-wide">{exp.org.toUpperCase()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-mono text-noir/50">{exp.period}</p>
                  <p className="text-xs text-noir/30 mt-1">{exp.location}</p>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {exp.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3 text-sm text-noir/70 leading-relaxed">
                    <span className="text-noir/20 mt-1 flex-shrink-0">→</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tags.map((t) => (
                  <span key={t} className="tech-badge">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
