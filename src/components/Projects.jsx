import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* =========================
   PROJECT DATA
========================= */
const projects = [
  {
    id: 1,
    label: "Featured Product",
    title: "ScoutIQ",
    subtitle: "Agentic RAG SaaS Platform",
    description:
      "Production-grade AI recruitment platform using Agentic RAG, semantic search, and LLM pipelines.",
    details: [
      "Built modular FastAPI + Streamlit architecture with LLM backend",
      "Integrated Qdrant vector DB for semantic resume ranking",
      "Implemented batched LLM inference → 40% cost reduction",
      "Achieved 43% faster responses via optimized pipeline",
      "Designed Firebase auth + RBAC + tier-based access",
      "Integrated Gumroad payments + webhook automation",
      "Built analytics + usage tracking system",
      "Implemented caching (24h TTL) + retry logic for 99.9% uptime",
    ],
    impact: [
      { metric: "40%", detail: "Cost Reduction" },
      { metric: "43%", detail: "Latency Reduction" },
      { metric: "99.9%", detail: "Uptime" },
    ],
    tech: [
      "FastAPI",
      "Llama-3",
      "Qdrant",
      "Firebase",
      "Streamlit",
      "Docker",
    ],
    image: "/images/scoutiq.png",
    featured: true,
  },

  {
    id: 2,
    label: "Research / ML",
    title: "Intrusion Detection System",
    subtitle: "Explainable AI + MLOps Benchmarking",
    description:
      "Reproducible IDS system analyzing the 'Accuracy Paradox' using XGBoost vs CNN+LSTM.",
    details: [
      "Built full ML pipeline with ingestion, transformation, training, evaluation",
      "Achieved 98.43% accuracy but exposed 0% recall issue (accuracy paradox)",
      "XGBoost achieved 19.5× higher throughput vs deep learning model",
      "Implemented SHAP for explainability and failure analysis",
      "Designed reproducible pipeline with Docker + modular architecture",
      "Implemented Optuna-based hyperparameter tuning",
    ],
    impact: [
      { metric: "98.4%", detail: "Accuracy" },
      { metric: "19.5×", detail: "Throughput Gain" },
      { metric: "0%", detail: "Critical Recall (Insight)" },
    ],
    tech: ["XGBoost", "TensorFlow", "Optuna", "SHAP", "Docker"],
    image: "/images/ids.png",
    featured: false,
  },

  {
    id: 3,
    label: "AI Systems",
    title: "GenCodeRAG",
    subtitle: "Code Generation with RAG",
    description:
      "AI code generation system using GitHub repositories as contextual knowledge via RAG.",
    details: [
      "Built end-to-end RAG pipeline using GitHub scraping + vector DB",
      "Extracted functions using AST + heuristic parsing",
      "Stored embeddings in Qdrant for semantic retrieval",
      "Enriched prompts with real-world code before LLM generation",
      "Improved code quality using retrieval-grounded generation",
      "Integrated HuggingFace LLM (DeepSeek-V3) for inference",
    ],
    impact: [
      { metric: "RAG", detail: "Grounded Generation" },
      { metric: "Multi-lang", detail: "Code Support" },
      { metric: "End-to-End", detail: "Pipeline" },
    ],
    tech: [
      "Qdrant",
      "HuggingFace",
      "SentenceTransformers",
      "Streamlit",
      "Python",
    ],
    image: "/images/rag.png",
    featured: false,
  },

  {
    id: 4,
    label: "MLOps",
    title: "Network Security Pipeline",
    subtitle: "End-to-End ML System",
    description:
      "Production-grade MLOps pipeline for phishing detection with CI/CD and cloud integration.",
    details: [
      "Built modular pipeline: ingestion → validation → transformation → training",
      "Integrated MLflow + DagsHub for experiment tracking",
      "Deployed models via FastAPI + Docker",
      "Used AWS S3 for model registry and artifact storage",
      "Implemented CI/CD using GitHub Actions",
      "Built batch prediction pipeline for real-world inference",
    ],
    impact: [
      { metric: "CI/CD", detail: "Automated Pipeline" },
      { metric: "Cloud", detail: "AWS Integration" },
      { metric: "MLflow", detail: "Tracking" },
    ],
    tech: ["FastAPI", "AWS", "Docker", "MLflow", "MongoDB"],
    image: "/images/mlops.png",
    featured: false,
  },
  {
    id: 5,
    label: "Automation",
    title: "CLO/PLO System",
    subtitle: "Academic Workflow Automation",
    description:
      "AI-powered system for automating academic evaluation workflows.",
    details: [
      "Reduced report generation time from hours to minutes",
      "Built drag-and-drop GUI for non-technical users",
      "Integrated AI-generated insights",
      "Designed secure licensing with Firebase",
      "Packaged as standalone desktop app",
    ],
    tech: ["Python", "Firebase", "Tkinter"],
    image: "/images/clo.png",
    featured: false,
  },
];



/* =========================
   PROJECT CARD COMPONENT
========================= */
function ProjectCard({ project, index, setActiveProject }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      onClick={() => {
              setActiveProject(project);
              setActiveTab("overview"); // reset tab
            }}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.15,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`project-card group cursor-pointer hover-lift shadow-sm ${
        project.featured ? "md:col-span-2" : ""
      }`}
    >
      {/* IMAGE */}
      <div
        className={`relative overflow-hidden bg-[#e8e8e3] ${
          project.featured ? "h-72 md:h-80" : "h-52"
        }`}
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* label */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur text-noir text-xs font-mono px-3 py-1 rounded-full">
            {project.label}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-6 md:p-8">
        <h3 className="font-display text-3xl md:text-4xl text-noir mb-1">
          {project.title.toUpperCase()}
        </h3>
        <p className="text-noir/40 text-sm font-mono mb-4">
          {project.subtitle}
        </p>

        <p className="text-noir/70 text-sm leading-relaxed mb-6">
          {project.description}
        </p>
        <ul className="text-xs text-noir/60 space-y-1 mb-6">
          {project.details?.map((d, i) => (
            <li key={i}>• {d}</li>
          ))}
        </ul>

        {/* TECH */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="tech-badge">
              {t}
            </span>
          ))}
        </div>

        {/* IMPACT */}
        <div className="flex gap-6">
          {project.impact?.map((imp, i) => (
            <div key={i}>
              <p className="font-display text-xl text-noir">
                {imp.metric}
              </p>
              <p className="text-noir/40 text-xs font-mono uppercase">
                {imp.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* =========================
   MAIN PROJECTS COMPONENT
========================= */
export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [activeProject, setActiveProject] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <section id="projects" className="bg-chalk py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* TITLE */}
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="font-display text-[13vw] sm:text-[9vw] md:text-8xl leading-none text-noir mb-16"
        >
          PROJECTS
        </motion.h2>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              setActiveProject={setActiveProject}
            />
          ))}
        </div>
      </div>

      {/* =========================
          MODAL
      ========================= */}
      {activeProject && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveProject(null)}
        >
          <motion.div
            className="bg-white rounded-2xl max-w-3xl w-full p-8"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* TITLE */}
            <h2 className="text-3xl font-display mb-4">
              {activeProject.title}
            </h2>

            {/* TABS */}
            <div className="flex gap-4 mb-6 text-sm font-mono">
              {["overview", "architecture", "impact"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1 rounded-full border transition ${
                    activeTab === tab
                      ? "bg-black text-white"
                      : "border-black/20 text-black/60"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* CONTENT */}
            <div className="min-h-[160px]">
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <p className="text-gray-600 mb-4">
                    {activeProject.description}
                  </p>

                  <ul className="text-sm text-gray-700 space-y-1">
                    {activeProject.details?.map((d, i) => (
                      <li key={i}>• {d}</li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {activeTab === "architecture" && (
                <motion.div
                  key="architecture"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <p className="text-gray-600 mb-4">
                    System built using:
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {activeProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 border border-black/20 rounded-full text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "impact" && (
                <motion.div
                  key="impact"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="flex gap-6 flex-wrap">
                    {activeProject.impact?.map((imp, i) => (
                      <div key={i}>
                        <p className="text-2xl font-display">
                          {imp.metric}
                        </p>
                        <p className="text-xs text-gray-500 uppercase">
                          {imp.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* CTA */}
            <div className="mt-8 flex justify-between items-center">
              <a
                href={activeProject.github}
                target="_blank"
                rel="noreferrer"
                className="text-sm underline"
              >
                View on GitHub →
              </a>

              <button
                onClick={() => setActiveProject(null)}
                className="text-sm text-gray-500"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}