import React from "react";
import { motion } from "framer-motion";

const articles = [
  {
    title: "The Vanishing Gradient Problem",
    tag: "Deep Learning",
  },
  {
    title: "Backpropagation and the Chain Rule",
    tag: "Deep Learning",
  },
  {
    title: "Multi-Layer Perceptron (ANN)",
    tag: "Neural Networks",
  },
  {
    title: "Anomaly Detection: Finding the Needle",
    tag: "ML Systems",
  },
  {
    title: "DBSCAN: Clustering Without Limits",
    tag: "Unsupervised Learning",
  },
  {
    title: "XGBoost: Gradient Boosting Explained",
    tag: "Ensemble Methods",
  },
];

export default function Writing() {
  return (
    <section className="bg-noir text-chalk py-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="mb-16">
          <p className="text-xs font-mono text-chalk/40 mb-2">
            WRITING · KNOWLEDGE BUILDING
          </p>
          <p className="text-chalk/40 text-sm">
            20+ articles · Covering ML → Deep Learning (ongoing series)
            </p>

          <h2 className="font-display text-7xl leading-none mb-6">
            From First Principles to AI Systems
          </h2>

          <p className="text-chalk/70 max-w-3xl leading-relaxed">
            I’m building a structured series that starts from core machine learning 
            concepts and progresses toward modern AI systems. Each article focuses 
            on breaking down complex ideas into intuitive explanations — 
            building a strong foundation before moving into advanced topics like LLMs and multimodal AI.
          </p>
        </div>

        {/* PROGRESSION STRIP */}
        <div className="flex flex-wrap gap-3 mb-16 text-xs font-mono text-chalk/50">
          <span>Foundations</span>
          <span>→</span>
          <span>ML Algorithms</span>
          <span>→</span>
          <span>Unsupervised Learning</span>
          <span>→</span>
          <span>Ensemble Methods</span>
          <span>→</span>
          <span>Deep Learning</span>
          <span>→</span>
          <span>(Next: LLM Systems)</span>
        </div>

        {/* ARTICLES GRID */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">

          {articles.map((a, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="border border-chalk/10 rounded-xl p-5 bg-white/5 hover:bg-white/10 transition hover-lift"
            >
              <p className="text-xs font-mono text-chalk/40 mb-2">
                {a.tag}
              </p>

              <p className="text-sm leading-relaxed">
                {a.title}
              </p>
            </motion.div>
          ))}

        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://medium.com/@mohammedsaimquadri"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-chalk/30 px-6 py-3 rounded-full text-sm hover:bg-chalk hover:text-black transition"
          >
            Read Full Series on Medium →
          </a>
        </div>

      </div>
    </section>
  );
}