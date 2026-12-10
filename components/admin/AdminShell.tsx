"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type IconName = "dashboard" | "users" | "work" | "category" | "menu" | "close" | "logout";

type NavItem = {
  href: string;
  label: string;
  icon: IconName;
};

const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "Visão geral",
    items: [{ href: "/admin/dashboard", label: "Dashboard", icon: "dashboard" }],
  },
  {
    label: "Conteúdo",
    items: [
      { href: "/admin/clients", label: "Clientes", icon: "users" },
      { href: "/admin/works", label: "Trabalhos", icon: "work" },
      { href: "/admin/categories", label: "Categorias", icon: "category" },
    ],
  },
];

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "dashboard":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "work":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M8 4V2h8v2M3 10h18M10 10v2h4v-2" />
        </svg>
      );
    case "category":
      return (
        <svg {...common}>
          <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      );
    case "logout":
      return (
        <svg {...common}>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <path d="M16 17l5-5-5-5M21 12H9" />
        </svg>
      );
  }
}

function isItemActive(pathname: string, href: string) {
  return pathname === href || (href !== "/admin/dashboard" && pathname.startsWith(`${href}/`));
}

function AdminSidebar({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const onLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin");
  };

  return (
    <aside
      className={
        mobile
          ? "fixed inset-y-0 left-0 z-50 flex w-[286px] flex-col border-r border-border/40 bg-bg p-5 shadow-2xl lg:hidden"
          : "sticky top-0 hidden h-screen w-[270px] shrink-0 flex-col border-r border-border/40 bg-bg p-5 lg:flex"
      }
    >
      <div className="flex items-center justify-between gap-3 px-2 pb-8">
        <Link href="/admin/dashboard" onClick={onNavigate} className="flex items-center gap-3">
          <img src="/canguruu.svg" alt="Canguruu" className="h-11 w-11 object-contain" />
          <span>
            <span className="block font-display text-xl font-bold leading-none">Canguruu</span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              Área administrativa
            </span>
          </span>
        </Link>

        {mobile ? (
          <button
            type="button"
            onClick={onNavigate}
            className="rounded-btn border border-border/50 p-2 text-text-secondary transition-colors hover:bg-secondary hover:text-bg"
            aria-label="Fechar menu"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        ) : null}
      </div>

      <nav className="flex-1 space-y-7 overflow-y-auto" aria-label="Navegação administrativa">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-text-secondary">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const active = isItemActive(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center gap-3 rounded-btn border px-3 py-3 text-sm font-medium transition-all ${
                      active
                        ? "border-border bg-primary text-secondary shadow-glow"
                        : "border-transparent text-text-secondary hover:border-border/40 hover:bg-secondary/5 hover:text-text-primary"
                    }`}
                  >
                    <Icon name={item.icon} className="h-[18px] w-[18px] shrink-0" />
                    <span>{item.label}</span>
                    {active ? <span className="ml-auto h-1.5 w-1.5 rounded-full bg-secondary" /> : null}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-6 border-t border-border/30 pt-5">
        <div className="mb-3 flex items-center gap-3 rounded-card border border-border/40 bg-secondary/[0.03] p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-bg">
            A
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Administrador</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary">Acesso interno</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-btn border border-border/40 px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-border hover:bg-secondary hover:text-bg"
        >
          <Icon name="logout" className="h-[18px] w-[18px]" />
          Sair
        </button>
      </div>
    </aside>
  );
}

export default function AdminShell({
  title,
  children,
}: Readonly<{ title: string; children: React.ReactNode }>) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <main className="min-h-screen bg-bg">
      <div className="min-h-screen lg:flex">
        <AdminSidebar />

        {mobileOpen ? (
          <>
            <button
              type="button"
              className="fixed inset-0 z-40 bg-secondary/35 backdrop-blur-[2px] lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
            />
            <AdminSidebar mobile onNavigate={() => setMobileOpen(false)} />
          </>
        ) : null}

        <section className="min-w-0 flex-1">
          <header className="border-b border-border/30 bg-bg/75 backdrop-blur-nav">
            <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 sm:px-6 lg:py-6">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="rounded-btn border border-border/50 p-2 text-text-secondary transition-colors hover:bg-secondary hover:text-bg lg:hidden"
                aria-label="Abrir menu"
                aria-expanded={mobileOpen}
              >
                <Icon name="menu" className="h-5 w-5" />
              </button>
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">Canguruu / Admin</p>
                <h1 className="font-display text-2xl font-bold md:text-3xl">
                  <span className="scribble-underline">{title}</span>
                </h1>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">{children}</div>
        </section>
      </div>
    </main>
  );
}
