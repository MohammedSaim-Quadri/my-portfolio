import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import confetti from "canvas-confetti";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const triggerConfetti = () => {
  const duration = 1500;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
    });

    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  frame();
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    const res = await fetch("https://formspree.io/f/mbdwogya", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (res.ok) {
      setSent(true);
      e.target.reset();
      setTimeout(() => {
        triggerConfetti();
      }, 200);
    }

    setLoading(false);
  };

  

  return (
    <section id="contact" className="bg-chalk py-28 px-6">
      <div className="max-w-5xl mx-auto">

        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-7xl mb-6"
        >
          LET'S TALK
        </motion.h2>

        <p className="text-lg text-noir/60 mb-10 max-w-lg leading-relaxed">
          Interested in building AI systems, collaborating on research, or exploring ideas around LLMs and evaluation?
          Let’s connect.
        </p>

        {/* Quick links */}
        <div className="flex gap-3 mb-10">
          <a
            href="mailto:mohammedsaimquadri@gmail.com"
            className="px-4 py-2 bg-noir text-chalk text-xs rounded-full"
          >
            Email
          </a>

          <a
            href="https://linkedin.com/in/msaquadri"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-noir/20 text-xs rounded-full"
          >
            LinkedIn
          </a>
        </div>

        {/* SUCCESS STATE */}
        {sent ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-noir text-chalk p-8 rounded-2xl text-center"
          >
            <p className="text-3xl font-display mb-3">
              Message Sent
            </p>
            <p className="text-chalk/60 text-sm">
              Thanks — I’ll get back to you soon.
            </p>
          </motion.div>
        ) : (
          /* FORM */
          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full p-3 border rounded-xl"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full p-3 border rounded-xl"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              required
              rows="5"
              className="w-full p-3 border rounded-xl"
            />

            <input type="hidden" name="_subject" value="Portfolio Message" />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-noir text-chalk rounded-xl hover:bg-noir/80 transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}

      </div>
    </section>
  );
}