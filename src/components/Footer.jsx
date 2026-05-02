import React from "react";

export default function Footer() {
  return (
    <footer className="bg-noir text-chalk py-10 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <p className="text-chalk/40 text-sm mb-4">
          Building reliable AI systems · Bridging research and production
        </p>

        <div className="flex justify-center gap-6 mb-6">
          <a href="https://github.com/MohammedSaim-Quadri" className="text-sm hover:text-white">GitHub</a>
          <a href="https://linkedin.com/in/msaquadri" className="text-sm hover:text-white">LinkedIn</a>
          <a href="https://medium.com/@mohammedsaimquadri" className="text-sm hover:text-white">Medium</a>
        </div>

        <p className="text-xs text-chalk/20 mb-4">
          © {new Date().getFullYear()} · Built with React + Framer Motion
        </p>

        <a href="#" className="text-xs text-chalk/30 hover:text-chalk">
          Back to top ↑
        </a>

      </div>
    </footer>
  );
}