import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  {
    label: "AI Systems",
    skills: [
      "RAG",
      "Agentic Systems",
      "Multi-Agent Systems",
      "LLMs",
      "LangChain",
      "LangGraph",
    ],
  },
  {
    label: "LLM Engineering",
    skills: [
      "Fine-Tuning (LoRA/QLoRA)",
      "Prompt Engineering",
      "Chain-of-Thought",
      "Embeddings",
      "HuggingFace",
    ],
  },
  {
    label: "AI Evaluation",
    skills: [
      "LLM Evaluation",
      "LLM-as-a-Judge",
      "Hallucination Analysis",
      "Model Benchmarking",
      "Automated Testing",
    ],
  },
  {
    label: "Multimodal AI",
    skills: [
      "VLMs",
      "Multimodal RAG",
      "OCR + ASR Pipelines",
      "Image + Text Models",
    ],
  },
  {
    label: "Machine Learning",
    skills: [
      "PyTorch",
      "TensorFlow",
      "XGBoost",
      "Anomaly Detection",
      "Time Series",
      "Feature Engineering",
    ],
  },
  {
    label: "Backend & Systems",
    skills: [
      "FastAPI",
      "Flask",
      "Spring Boot",
      "REST APIs",
      "System Design",
    ],
  },
  {
    label: "Data & Infrastructure",
    skills: [
      "Pandas",
      "NumPy",
      "Qdrant",
      "PostgreSQL",
      "MongoDB",
      "ETL Pipelines",
      "MLflow",
    ],
  },
  {
    label: "Cloud & DevOps",
    skills: [
      "AWS",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "GitHub Actions",
      "Linux",
    ],
  },
  {
    label: "Testing & Reliability",
    skills: [
      "PyTest",
      "Unit Testing",
      "Integration Testing",
      "Model Validation",
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="bg-noir py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.p
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="font-mono text-xs tracking-[0.2em] uppercase text-chalk/30 mb-8"
        >
          Capabilities
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[13vw] sm:text-[9vw] md:text-8xl leading-none text-chalk mb-16"
        >
          SKILLS
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white/5 rounded-2xl p-7 border border-chalk/10 hover:border-chalk/20 transition-colors"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-chalk/40 mb-5">
                {cat.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span
                    key={s}
                    className={`inline-flex items-center px-3 py-1 text-xs font-mono rounded-full border transition-all cursor-default
                          ${
                            [
                              "RAG",
                              "LLMs",
                              "LLM Evaluation",
                              "LLM-as-a-Judge",
                              "Agentic Systems",
                              "Fine-Tuning (LoRA/QLoRA)",
                              "FastAPI",
                              "Docker",
                              "AWS",
                            ].includes(s)
                              ? "border-white text-white"
                              : "border-chalk/15 text-chalk/70 hover:border-chalk/40 hover:text-chalk"
                          }
                        `}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-2xl border border-chalk/10 p-7 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-chalk/30 mb-2">
              Certifications
            </p>
            <div className="space-y-2">
                <p className="text-chalk text-sm font-medium">
                  TensorFlow Developer Certificate — DeepLearning.AI
                </p>
                <p className="text-chalk/70 text-sm">
                  Data Science, ML, DL & NLP Bootcamp — Udemy
                </p>
              </div>
          </div>
          <a
            href="https://linkedin.com/in/msaquadri"
            target="_blank"
            rel="noreferrer"
            className="flex-shrink-0 px-5 py-2.5 border border-chalk/20 text-chalk text-sm rounded-xl hover:border-chalk/50 transition-colors font-body"
          >
            View Profile ↗
          </a>
        </motion.div>
      </div>
    </section>
  );
}
