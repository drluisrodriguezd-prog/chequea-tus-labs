"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./logo";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#aliados", label: "Aliados" },
  { href: "/#precios", label: "Precios" },
  { href: "/#faq", label: "Preguntas" },
];

export function Nav({ variant = "transparent" }: { variant?: "transparent" | "solid" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500",
          (scrolled || variant === "solid") && "bg-ink-900/70 backdrop-blur-xl border-b border-bone-100/5"
        )}
      >
        <div className="mx-auto flex max-w-container items-center justify-between px-5 py-4 md:px-8 md:py-5">
          <Link href="/" className="group" aria-label="Inicio">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[0.78rem] uppercase tracking-[0.18em] text-bone-300 transition hover:text-bone-50"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/flow/upload"
              className="group hidden items-center gap-2 rounded-full border border-bone-100/15 bg-bone-50/5 px-4 py-2 text-[0.78rem] uppercase tracking-[0.18em] text-bone-50 transition hover:border-bone-100/30 hover:bg-bone-50/10 md:inline-flex"
            >
              Empezar
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Abrir menú"
              className="grid h-10 w-10 place-items-center rounded-full border border-bone-100/15 bg-bone-50/5 transition hover:border-bone-100/30 md:h-11 md:w-11"
            >
              <Menu className="h-4 w-4 text-bone-50" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-ink-900/90 backdrop-blur-2xl"
          >
            <div className="mx-auto flex max-w-container items-center justify-between px-5 py-4 md:px-8 md:py-5">
              <Logo />
              <button
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
                className="grid h-10 w-10 place-items-center rounded-full border border-bone-100/15 bg-bone-50/5 transition hover:border-bone-100/30 md:h-11 md:w-11"
              >
                <X className="h-4 w-4 text-bone-50" />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
              }}
              className="mx-auto flex max-w-container flex-col gap-2 px-5 pt-16 md:px-8 md:pt-24"
            >
              {[...NAV_LINKS, { href: "/flow/upload", label: "Empezar análisis" }].map((l, i) => (
                <motion.div
                  key={l.href}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="group block border-b border-bone-100/10 py-6 font-display text-4xl tracking-tightest text-bone-50 transition hover:text-accent-400 md:text-6xl"
                  >
                    <span className="mr-4 inline-block w-8 font-sans text-xs text-bone-400 tnum">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {l.label}
                    <ArrowUpRight className="ml-3 inline h-6 w-6 -translate-y-1 opacity-40 transition group-hover:translate-x-1 group-hover:-translate-y-2 group-hover:opacity-100" />
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
            <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-container flex-col gap-2 px-5 py-6 text-xs text-bone-400 md:flex-row md:items-center md:justify-between md:px-8">
              <span>Cochabamba · Bolivia</span>
              <span>contacto@chequeatuslabs.bo · +591 70000000</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
