"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { whatsappLink } from "@/lib/contact";

const planOptions = ["Essencial · R$ 400/mês", "Canguruu+ · R$ 800/mês", "Ainda não sei o que preciso"];
const steps = [
  { title: "Você conta o que precisa", description: "Pode ser uma ideia ou uma dúvida." },
  { title: "A gente pensa junto", description: "Encontramos um caminho possível." },
  { title: "Se fizer sentido, começamos", description: "Combinamos os próximos passos." },
];
const fieldClass = "w-full px-4 py-3 rounded-btn bg-bg border border-border text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary";
const buttonClass = "font-mono inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-btn font-medium border border-border hover:shadow-glow hover:-translate-y-0.5 transition-all";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", company: "", email: "", message: "", plan: "Preciso de orientação" });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = [
      "Olá! Quero conversar sobre o meu negócio com a Canguruu.",
      "",
      `Nome: ${formData.name.trim()}`,
      formData.company.trim() && `Empresa: ${formData.company.trim()}`,
      formData.email.trim() && `E-mail: ${formData.email.trim()}`,
      `Interesse: ${formData.plan}`,
      formData.message.trim() && `\n${formData.message.trim()}`,
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contato" aria-labelledby="contact-title" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-70px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-card border border-border bg-bg overflow-hidden"
      >
        <div className="h-1.5 bg-primary" aria-hidden="true" />
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 sm:p-8 lg:p-10 flex flex-col"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-text-secondary mb-4">Vamos conversar</p>
            <h2 id="contact-title" className="font-display text-2xl md:text-3xl font-bold leading-tight mb-4">
              Quer conversar sobre o seu negócio?
            </h2>
            <p className="text-text-secondary text-sm leading-relaxed mb-8">
              Conte o que você precisa. A gente começa por aí.
            </p>
            <ol className="space-y-6 mb-8">
              {steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span className="font-mono text-xs bg-primary text-secondary rounded-btn w-9 h-9 shrink-0 flex items-center justify-center" aria-hidden="true">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-base font-semibold mb-1">{step.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 sm:p-8 lg:p-10 border-t lg:border-t-0 lg:border-l border-border"
          >
            <h3 className="font-display text-xl font-semibold mb-2">Me conta um pouco?</h3>
            <p id="contact-help" className="text-sm text-text-secondary leading-relaxed mb-6">Você revisa a mensagem antes de enviar.</p>
            <form onSubmit={handleSubmit} aria-describedby="contact-help" className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="font-mono text-xs text-text-secondary block mb-2">Seu nome <span aria-hidden="true">*</span></label>
                  <input id="name" name="name" type="text" required pattern=".*\S.*" autoComplete="name" value={formData.name} onChange={handleChange} className={fieldClass} placeholder="Como podemos te chamar?" />
                </div>
                <div>
                  <label htmlFor="company" className="font-mono text-xs text-text-secondary block mb-2">Empresa (opcional)</label>
                  <input id="company" name="company" type="text" autoComplete="organization" value={formData.company} onChange={handleChange} className={fieldClass} placeholder="Nome do seu negócio" />
                </div>
              </div>
              <fieldset>
                <legend className="font-mono text-xs text-text-secondary mb-2">Qual plano faz sentido para você?</legend>
                <div className="space-y-2">
                  {planOptions.map((plan) => (
                    <label key={plan} className={`flex items-center gap-3 p-3 rounded-btn border cursor-pointer transition-colors ${formData.plan === plan ? "border-primary bg-[rgba(255,212,0,0.08)]" : "border-border"}`}>
                      <input type="radio" name="plan" value={plan} checked={formData.plan === plan} onChange={handleChange} className="h-4 w-4 accent-[#ffd400] shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" />
                      <span className="font-mono text-xs sm:text-sm">{plan}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="email" className="font-mono text-xs text-text-secondary block mb-2">E-mail (opcional)</label>
                <input id="email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} className={fieldClass} placeholder="seu@email.com" />
              </div>
              <div>
                <label htmlFor="message" className="font-mono text-xs text-text-secondary block mb-2">O que sua empresa precisa? (opcional)</label>
                <textarea id="message" name="message" rows={3} value={formData.message} onChange={handleChange} className={`${fieldClass} resize-y min-h-24`} placeholder="Artes para divulgar ofertas, um site, uma comunicação mais organizada..." />
              </div>
              <button type="submit" className={`${buttonClass} w-full bg-primary text-secondary`}>Continuar no WhatsApp <span aria-hidden="true">↗</span></button>
              <p className="text-xs text-text-secondary leading-relaxed">Você poderá revisar a mensagem no WhatsApp antes de enviar. * Nome obrigatório.</p>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
