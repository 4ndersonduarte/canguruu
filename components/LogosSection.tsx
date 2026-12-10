"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

type Logo = {
  id: string;
  name: string;
  src: string;
};

type ApiClient = {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  created_at: string;
};

const localLogos: Logo[] = [
  {
    id: "local-coracao",
    name: "Coração",
    src: "/clientes/logotipos/cora%C3%A7%C3%A3o.png",
  },
  {
    id: "local-forno",
    name: "Forno de Ouro",
    src: "/clientes/logotipos/fornodeouro.webp",
  },
  {
    id: "local-vila",
    name: "Vila Degust",
    src: "/clientes/logotipos/viladegust.webp",
  },
  {
    id: "local-canguruu",
    name: "Canguruu",
    src: "/clientes/logotipos/canguruulogo.webp",
  },
];

export default function LogosSection() {
  const [logos, setLogos] = useState<Logo[]>([]);
  const [apiError, setApiError] = useState<string | null>(null);

  const visibleLogos = useMemo(
    () => [
      ...logos,
      ...localLogos.filter(
        (local) => !logos.some(
          (logo) => logo.src === local.src || logo.src === decodeURI(local.src)
        )
      ),
    ],
    [logos]
  );

  useEffect(() => {
    let mounted = true;

    const run = async () => {
      try {
        const res = await fetch("/api/public/clients", { cache: "no-store" });
        const text = await res.text();
        let json: { clients?: ApiClient[]; error?: string } | null = null;

        try {
          json = JSON.parse(text) as { clients?: ApiClient[]; error?: string };
        } catch {
          json = null;
        }

        if (!mounted) return;

        if (!res.ok) {
          setApiError(
            json?.error ?? `Falha ao carregar logotipos (HTTP ${res.status}).`
          );
          setLogos([]);
          return;
        }

        const mapped: Logo[] = (json?.clients ?? [])
          .filter((c) => Boolean(c.logo_url))
          .map((c) => ({
            id: c.slug || c.id,
            name: c.name,
            src: c.logo_url as string,
          }));

        setLogos(mapped);
        setApiError(null);
      } catch {
        if (!mounted) return;
        setApiError("Falha ao carregar logotipos.");
        setLogos([]);
      }
    };

    run();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="relative py-12 sm:py-16 px-4 sm:px-6 max-w-none mx-auto">
      {/* Background image - responsivo */}
      <div 
        className="absolute inset-0 bg-center bg-no-repeat opacity-40 hidden sm:block"
        style={{ backgroundImage: 'url(/imagemfundo.webp)', backgroundSize: 'cover' }}
      />
      <div 
        className="absolute inset-0 bg-center bg-no-repeat opacity-40 sm:hidden"
        style={{ backgroundImage: 'url(/imagemfundo.webp)', backgroundSize: 'cover' }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl md:text-3xl font-bold mb-6"
        >
          <span className="scribble-underline">Clientes</span>
        </motion.h2>

        {apiError ? (
          <div className="text-sm text-text-secondary mb-6">
            Alguns logos ainda estão sendo atualizados. Os principais já estão por aqui.
          </div>
        ) : null}

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3">
          {visibleLogos.map((logo) => (
            <motion.div
              key={logo.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-card border border-border bg-bg/80 overflow-hidden card-glow transition-all duration-300 hover:-translate-y-1 aspect-square"
            >
              <div className="w-full h-full p-3 flex items-center justify-center">
                <img src={logo.src} alt={logo.name} className="w-full h-full object-contain" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
