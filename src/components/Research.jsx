import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const slideLeft = {
  hidden: { opacity: 0, x: -60 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const slideRight = {
  hidden: { opacity: 0, x: 60 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

import { useState } from "react";

function PipelineDiagram() {
  const [active, setActive] = useState("Orchestrator");

  const steps = [
    { name: "Input", desc: "Clinical data input (Images + EMR records)" },
    { name: "VLM", desc: "VLM processes medical imagery for diagnosis" },
    { name: "RAG", desc: "Retrieves relevant medical context from EMR + KB" },
    { name: "Orchestrator", desc: "Routes reasoning across system modules" },
    { name: "Safety", desc: "Validates outputs against clinical protocols" },
    { name: "Output", desc: "Final diagnosis + treatment recommendations" },
  ];

  return (
    <div className="mb-24">

      {/* PIPELINE */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
        {steps.map((step, i) => (
          <React.Fragment key={step.name}>

            <motion.div
              onClick={() => setActive(step.name)}
              whileHover={{ scale: 1.08 }}
              className={`px-4 py-2 rounded-full text-xs font-mono cursor-pointer border transition-all
                ${
                  active === step.name
                    ? "bg-black text-white border-black shadow-md"
                    : "bg-white border-black/20 text-black/70 hover:border-black"
                }`}
            >
              {step.name}
            </motion.div>

            {i < steps.length - 1 && (
              <motion.div
                animate={{
                  opacity: active === step.name ? 1 : 0.3,
                }}
                className="text-black/40 text-sm"
              >
                →
              </motion.div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* DETAILS PANEL */}
      <motion.div
        key={active}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl mx-auto border border-black/10 rounded-2xl p-6 bg-white shadow-sm"
      >
        <p className="text-xs font-mono text-gray-500 mb-2">
          {active.toUpperCase()}
        </p>

        <p className="text-gray-700 text-sm leading-relaxed">
          {steps.find((s) => s.name === active)?.desc}
        </p>
      </motion.div>

      {/* EVALUATION LOOP */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center mt-6 text-xs font-mono text-black/50"
      >
        ↓ Evaluation Engine (LLM-as-a-Judge · Safety Scoring)
      </motion.div>

    </div>
  );
}

export default function Research() {
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      className="bg-[#e8e8e3] py-32 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <motion.div variants={fadeUp} className="mb-16">
          <p className="text-sm font-mono text-gray-500 mb-2">
            RESEARCH · SYSTEM DESIGN · AI SAFETY
          </p>

          <h2 className="font-display text-7xl leading-none mb-6">
            Medi-Gemma
          </h2>

          <p className="text-xl text-gray-700 max-w-3xl leading-relaxed">
            Multimodal Clinical Decision Support System combining Vision-Language Models,
            Agentic RAG, and deterministic safety pipelines to enable reliable medical AI.
          </p>
        </motion.div>

        {/* MAIN GRID */}
        <PipelineDiagram />
        <div className="grid md:grid-cols-2 gap-16">

          {/* LEFT SIDE */}
          <motion.div variants={slideLeft}>

            <h3 className="text-lg font-semibold mb-4">System Architecture</h3>

            <motion.ul
              variants={fadeUp}
              className="space-y-3 text-gray-700 text-sm mb-10"
            >
              <li>• Fine-tuned LLaVA VLM for wound diagnosis (~4k images)</li>
              <li>• Agentic RAG pipeline combining EMR + visual context</li>
              <li>• Clinical Orchestrator routing between reasoning modules</li>
              <li>• Deterministic Protocol Engine for treatment validation</li>
              <li>• Safety Verifier blocking hallucinated outputs</li>
            </motion.ul>

            <h3 className="text-lg font-semibold mb-4">Evaluation Framework</h3>

            <motion.ul
              variants={fadeUp}
              className="space-y-3 text-gray-700 text-sm"
            >
              <li>• LLM-as-a-Judge evaluation pipeline (Claude Opus)</li>
              <li>• 7-dimension scoring: accuracy, safety, reasoning, clarity</li>
              <li>• Binary safety overrides for critical failures</li>
              <li>• Automated benchmarking across multiple VLMs</li>
              <li>• Targeted ablation testing and model profiling</li>
            </motion.ul>

          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div variants={slideRight} className="space-y-10">

            {/* HIGHLIGHT BLOCK */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="border border-black/10 rounded-2xl p-6 bg-white shadow-sm hover:shadow-xl hover-lift "
            >
              <p className="text-xs font-mono text-gray-500 mb-2">
                KEY DIFFERENTIATOR
              </p>
              <p className="text-lg font-medium leading-relaxed">
                Designed a hybrid AI + rule-based architecture to prevent hallucinations
                from reaching clinical decision stages.
              </p>
            </motion.div>

            {/* METRICS */}
            <div className="grid grid-cols-2 gap-6">

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-3xl font-display tracking-tight">63/63</p>
                <p className="text-xs text-gray-500 uppercase">
                  Benchmark Pass
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-3xl font-display tracking-tight">0</p>
                <p className="text-xs text-gray-500 uppercase">
                  Critical Failures
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-3xl font-display tracking-tight">4+</p>
                <p className="text-xs text-gray-500 uppercase">
                  VLMs Evaluated
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-3xl font-display tracking-tight">7</p>
                <p className="text-xs text-gray-500 uppercase">
                  Evaluation Dimensions
                </p>
              </motion.div>

            </div>

            {/* IMPACT */}
            <motion.div variants={fadeUp}>
              <p className="text-sm font-mono text-gray-500 mb-2">
                IMPACT
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">
                Bridges the gap between AI research and real-world healthcare deployment by 
                combining probabilistic AI models with deterministic safety systems — 
                enabling trustworthy clinical decision support.
              </p>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}