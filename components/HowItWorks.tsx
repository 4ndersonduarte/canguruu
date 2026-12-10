"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Você conta o que está acontecendo",
      description: "Pode ser uma promoção, um site que está faltando ou uma ideia que ainda está meio solta.",
    },
    {
      number: "02",
      title: "A gente organiza a ideia",
      description: "Entendemos o momento da sua empresa e pensamos no que faz sentido agora — sem empurrar coisa desnecessária.",
    },
    {
      number: "03",
      title: "Colocamos para funcionar",
      description: "Criamos, ajustamos e deixamos tudo pronto para você usar no dia a dia.",
    },
  ];

  return (
    <section id="como-funciona" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="rounded-[2rem] bg-primary text-secondary p-6 sm:p-10 lg:p-12 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-secondary/70 mb-3">Como funciona</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-[1] tracking-[-0.04em]">
              A gente começa pela conversa.
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-secondary/70 md:text-right">Sem complicação.</p>
        </div>

        <motion.ol
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 border-t border-secondary/25"
        >
          {steps.map((step, index) => (
            <motion.li
              key={step.number}
              variants={item}
              className={`pt-6 sm:pt-8 pb-2 md:min-h-[230px] ${index < steps.length - 1 ? "md:border-r md:border-secondary/25 md:pr-8" : ""} ${index > 0 ? "md:pl-8" : ""}`}
            >
              <span className="font-mono text-xs text-secondary/60">[{step.number}]</span>
              <h3 className="font-display text-xl sm:text-2xl font-semibold mt-7 mb-3 tracking-[-0.02em]">{step.title}</h3>
              <p className="text-secondary/75 text-sm leading-relaxed max-w-[34ch]">{step.description}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
