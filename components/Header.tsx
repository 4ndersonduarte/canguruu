"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTheme } from "@/hooks/useTheme";

const navLinks = [
  { href: "#trabalhos", label: "Trabalhos" },
  { href: "#o-que-faco", label: "O que fazemos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const { isDark } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => setMobileOpen(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);
  
  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 isolate glass border-b border-border/40"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a href="#" onClick={closeMobileMenu} className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <img 
            src={isDark ? "/logolight.svg" : "/ocanguruu.svg"} 
            alt="Canguruu" 
            className="h-12 sm:h-16 w-auto"
          />
        </a>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden lg:flex items-center gap-1 rounded-full border border-border/60 bg-bg/60 p-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-xs text-text-secondary hover:bg-secondary hover:text-bg transition-colors"
            >
              {link.label}
            </a>
          ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              mobileOpen
                ? "border-secondary bg-secondary text-bg"
                : "border-border/60 text-text-primary hover:bg-secondary hover:text-bg"
            }`}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            <span className="sr-only">{mobileOpen ? "Fechar menu" : "Abrir menu"}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {mobileOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
          
          <a
            href="#contato"
            className="font-mono text-xs sm:text-sm px-3.5 sm:px-4 py-2.5 rounded-full bg-primary text-secondary font-medium border border-border hover:shadow-glow hover:-translate-y-0.5 transition-all"
          >
            Vamos conversar
          </a>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Fechar menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={closeMobileMenu}
              className="lg:hidden absolute left-1/2 top-[calc(100%+0.5rem)] z-40 h-[calc(100vh-5.5rem)] w-screen -translate-x-1/2 bg-secondary/20 cursor-default"
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden absolute left-3 right-3 top-[calc(100%+0.5rem)] z-[60] rounded-[1.5rem] border border-border/60 bg-bg p-2 shadow-2xl"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="block rounded-xl px-4 py-3 text-sm text-text-secondary hover:bg-secondary hover:text-bg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
