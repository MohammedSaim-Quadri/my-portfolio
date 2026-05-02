import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:mohammedsaimquadri@gmail.com?subject=Portfolio Inquiry from ${form.name}&body=${form.message}`;
    setSent(true);
  };

  return (
    <section id="contact" className="bg-chalk py-28 px-6">
      <div className="max-w-5xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-7xl mb-6"
        >
          LET'S TALK
        </motion.h2>

        <p className="text-lg text-noir/60 mb-10">
          Interested in building AI systems, collaborating on research, or exploring ideas around LLMs?
        </p>

        {/* Quick links */}
        <div className="flex gap-3 mb-10">
          <a href="mailto:mohammedsaimquadri@gmail.com" className="px-4 py-2 bg-noir text-chalk text-xs rounded-full">
            Email
          </a>
          <a href="https://linkedin.com/in/msaquadri" target="_blank" className="px-4 py-2 border border-noir/20 text-xs rounded-full">
            LinkedIn
          </a>
        </div>

        {sent ? (
          <div className="bg-noir text-chalk p-6 rounded-xl text-center">
            <p className="text-2xl mb-2">Message Sent</p>
            <p className="text-sm text-chalk/60">I'll get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input name="name" placeholder="Name" onChange={handleChange} className="w-full p-3 border rounded-xl" />
            <input name="email" placeholder="Email" onChange={handleChange} className="w-full p-3 border rounded-xl" />
            <textarea name="message" placeholder="Message" onChange={handleChange} className="w-full p-3 border rounded-xl" />
            <button className="w-full py-3 bg-noir text-chalk rounded-xl">Send Message</button>
          </form>
        )}

      </div>
    </section>
  );
}