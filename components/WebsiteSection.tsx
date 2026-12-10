"use client";

import { motion } from "framer-motion";

export default function WebsiteSection() {
  return (
    <section id="seu-site" aria-labelledby="website-title" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center rounded-card border border-border bg-bg p-5 sm:p-8"
      >
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-text-secondary mb-4">Seu site</p>
          <h2 id="website-title" className="font-display text-2xl md:text-3xl font-bold leading-tight mb-5">Um lugar só seu para apresentar a empresa.</h2>
          <p className="text-text-secondary leading-relaxed mb-6">Serviços, endereço, horários e contato em um só lugar.</p>
          <a href="#contato" className="font-mono inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-btn bg-primary text-secondary font-medium border border-border hover:shadow-glow hover:-translate-y-0.5 transition-all w-full sm:w-fit">Conversar sobre um site</a>
        </motion.div>
        <motion.figure
          initial={{ opacity: 0, x: 16, scale: 0.98 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <img
            src="/site-mockup-canguruu.png"
            alt="Mockup realista do site Canguruu em um notebook e um celular."
            width={1600}
            height={1200}
            loading="lazy"
            decoding="async"
            className="w-full aspect-[4/3] object-cover rounded-[1.5rem]"
          />
        </motion.figure>
      </motion.div>
    </section>
  );
}
