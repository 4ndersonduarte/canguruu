"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-[1.02fr_.98fr] gap-4 sm:gap-6 items-stretch"
      >
        <motion.div
          variants={item}
          className="rounded-[2rem] bg-secondary text-bg p-7 sm:p-10 lg:p-12 min-h-[500px] flex flex-col justify-between overflow-hidden relative"
        >
          <div className="relative z-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary mb-8">
              Design, conteúdo e tecnologia.
            </p>
            <h1 className="font-display text-[2.9rem] sm:text-5xl lg:text-[4.35rem] font-bold leading-[0.98] tracking-[-0.04em] max-w-[11ch]">
              Seu negócio tem o que mostrar.
            </h1>
          </div>
          <div className="relative z-10 mt-12">
            <p className="text-bg/70 text-sm sm:text-base leading-relaxed mb-6 max-w-[38ch]">
              A gente ajuda a organizar isso — com artes, sites e sistemas que fazem sentido para você.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#trabalhos"
                className="font-mono inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-secondary font-medium border border-border hover:shadow-glow hover:-translate-y-0.5 transition-all w-full sm:w-fit"
              >
                Ver o que já fizemos
              </a>
              <a
                href="#contato"
                className="font-mono inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-bg/30 text-bg font-medium hover:bg-bg hover:text-secondary transition-all w-full sm:w-fit"
              >
                Vamos conversar
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div variants={item} className="grid grid-cols-2 gap-3 sm:gap-4 min-h-[500px]">
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="row-span-2 rounded-[2rem] overflow-hidden bg-primary relative min-h-[500px]"
          >
            <img
              src="/trabalhos/canguruu.webp"
              alt="Projeto visual da Canguruu"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-secondary/80 to-transparent pt-20">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bg/70">Projeto em destaque</span>
              <p className="font-display text-lg font-semibold text-bg mt-1">Canguruu</p>
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="rounded-[2rem] overflow-hidden bg-[#e9d9c8] min-h-[240px]"
          >
            <img
              src="/trabalhos/forno.webp"
              alt="Projeto Forno"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="rounded-[2rem] overflow-hidden bg-[#d8e5dc] min-h-[240px]"
          >
            <img
              src="/trabalhos/dilab.webp"
              alt="Projeto Dilab"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
