"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { y: 24, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const services = [
  {
    label: "Artes, Flyers & Campanhas",
    mono: "[Para divulgar o que está acontecendo]",
    description:
      "A gente organiza suas ofertas e transforma o que você quer comunicar em peças fáceis de entender e de compartilhar.",
    examples: "Ex: promoções, encartes, combos, cardápios e campanhas",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h10M7 11h6M7 15h10" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 3h12a2 2 0 012 2v14l-4-2-4 2-4-2-4 2V5a2 2 0 012-2z" />
      </svg>
    ),
  },
  {
    label: "Identidade Visual",
    mono: "[Para sua marca ter um jeito reconhecível]",
    description:
      "Criamos uma base visual que ajuda sua empresa a parecer a mesma em todos os lugares, do cartão ao Instagram.",
    examples: "Ex: logo, cores, cardápios, templates e destaques",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    label: "Sites & Soluções Digitais",
    mono: "[Para as pessoas encontrarem você]",
    description:
      "Montamos sites, catálogos e sistemas que explicam seu negócio e facilitam o próximo passo do cliente.",
    examples: "Ex: site, catálogo, cardápio online e gestão",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 7h-4M14 11h-4" />
      </svg>
    ),
  },
  {
    label: "Edição de Vídeo & Motion",
    mono: "[Para uma ideia ganhar movimento]",
    description:
      "Pegamos uma gravação, uma promoção ou uma ideia e ajudamos a transformar isso em um vídeo que dá vontade de assistir.",
    examples: "Ex: reels, anúncios, vídeos de produtos e motion",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="o-que-faco" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 border-b border-border pb-8 mb-0">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary mb-3">O que fazemos</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-[-0.04em]">
            <span className="scribble-underline">Um ponto de partida.</span>
          </h2>
        </motion.div>
        <p className="max-w-xs text-text-secondary text-sm leading-relaxed md:text-right">
          Para tirar uma ideia do papel ou deixar o dia a dia mais organizado.
        </p>
      </div>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 md:grid-cols-2"
      >
        {services.map((s, index) => (
          <motion.div
            key={s.label}
            variants={item}
            className="group border-b border-border md:border-r p-6 sm:p-8 min-h-[250px] flex flex-col justify-between transition-colors duration-300 hover:bg-secondary hover:text-bg md:[&:nth-child(even)]:border-r-0"
          >
            <div>
              <div className="flex items-start justify-between mb-8">
                <div className="text-primary group-hover:text-primary transition-colors">{s.icon}</div>
                <span className="font-mono text-xs text-text-secondary group-hover:text-bg/60 transition-colors">
                  0{index + 1}
                </span>
              </div>
              <h3 className="font-display font-semibold text-xl sm:text-2xl mb-3 tracking-[-0.02em]">{s.label}</h3>
            </div>
            <p className="text-text-secondary group-hover:text-bg/70 text-sm leading-relaxed max-w-[42ch] transition-colors">{s.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
