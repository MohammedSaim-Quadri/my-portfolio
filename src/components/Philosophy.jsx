import React from "react";
import { motion } from "framer-motion";

const principles = [
  {
    title: "Reliability over raw intelligence",
    desc: "A slightly less powerful model that behaves predictably is more valuable than a highly capable one that fails unpredictably.",
  },
  {
    title: "Evaluation is part of the system",
    desc: "LLM evaluation is not an afterthought. It is a core component — shaping how systems are designed, tested, and deployed.",
  },
  {
    title: "Hybrid systems > pure AI",
    desc: "Combining probabilistic models with deterministic logic creates systems that are both intelligent and trustworthy.",
  },
  {
    title: "Design for real-world constraints",
    desc: "Latency, cost, failure modes, and edge cases matter as much as accuracy in production systems.",
  },
  {
    title: "Bridge research and production",
    desc: "The goal is not just to experiment with new models — but to make them usable, scalable, and reliable in real environments.",
  },
];

export default function Philosophy() {
  return (
    <section className="bg-[#e8e8e3] py-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="mb-16">
          <p className="text-sm font-mono text-gray-500 mb-2">
            ENGINEERING PHILOSOPHY
          </p>

          <h2 className="font-display text-7xl leading-none">
            How I Think About AI Systems
          </h2>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-10">

          {principles.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="border border-black/10 rounded-2xl p-6 bg-white shadow-sm hover:shadow-xl transition-all hover-lift"
            >
              <h3 className="text-lg font-semibold mb-3">
                {p.title}
              </h3>

              <p className="text-sm text-gray-700 leading-relaxed">
                {p.desc}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}