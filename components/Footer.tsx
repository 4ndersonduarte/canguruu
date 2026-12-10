"use client";

const socialLinks = [
  { 
    href: "https://instagram.com/ocanguruu", 
    label: "Instagram Canguruu",
    username: "@ocanguruu",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.405a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/>
      </svg>
    )
  },
];

const toolLogos = [
  { src: "/ferramentas/flutter.webp", alt: "Flutter", className: "h-16 w-16" },
  { src: "/ferramentas/supabase.webp", alt: "Supabase", className: "h-16 w-16" },
  { src: "/ferramentas/photoshop.webp", alt: "Adobe Photoshop", className: "h-7 w-7" },
  { src: "/ferramentas/after.webp", alt: "Adobe After Effects", className: "h-7 w-7" },
  { src: "/ferramentas/android.webp", alt: "Android", className: "h-12 w-12" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <p className="font-display text-2xl font-bold tracking-[-0.04em]">Canguruu</p>
            <p className="text-text-secondary text-sm mt-2 max-w-[32ch]">
              Design, conteúdo e tecnologia para deixar sua empresa mais clara.
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-text-secondary hover:text-secondary transition-colors"
                aria-label={link.label}
              >
                <span className="w-5 h-5">{link.icon}</span>
                <span className="font-mono text-xs">{link.username} ↗</span>
              </a>
            ))}
            <div className="flex items-center gap-3 opacity-60">
              {toolLogos.map((t) => (
                <img
                  key={t.alt}
                  src={t.src}
                  alt={t.alt}
                  className={`${t.className} object-contain grayscale max-h-7 max-w-7`}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border/60 mt-8 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span className="font-mono text-text-secondary text-[10px] uppercase tracking-[0.16em]">
            Made with cuidado & café.
          </span>
          <p className="text-text-secondary text-xs">© {currentYear} Canguruu</p>
        </div>
      </div>
    </footer>
  );
}
