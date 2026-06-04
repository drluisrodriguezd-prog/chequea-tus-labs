"use client";

import { Reveal } from "@/components/reveal";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-bone-100/10 bg-ink-900">
      <div className="orb pointer-events-none absolute left-1/2 top-1/2 h-[80vw] w-[80vw] -translate-x-1/2 -translate-y-1/2 opacity-60" />

      <div className="relative mx-auto max-w-container px-5 py-32 text-center md:px-8 md:py-48">
        <Reveal>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
            Tu próximo paso
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mx-auto mt-8 max-w-4xl font-display text-[clamp(2.5rem,7vw,6rem)] font-[450] leading-[0.98] tracking-tightest text-bone-50">
            Entiende tu salud <br />
            <span className="italic">en cinco minutos.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-xl text-balance text-base leading-relaxed text-bone-300 md:text-lg">
            50 bolivianos. Sin papeleo. Sin esperas. Solo claridad.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 md:flex-row md:gap-3">
            <Link
              href="/flow/upload"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-bone-50 px-10 py-5 text-sm font-medium uppercase tracking-[0.18em] text-ink-900 shadow-[0_24px_80px_-20px_rgba(241,236,226,0.5)] transition hover:bg-bone-100 active:scale-[0.98]"
            >
              Empezar análisis · 50 Bs
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="mailto:contacto@chequeatuslabs.bo"
              className="text-sm uppercase tracking-[0.18em] text-bone-300 underline-offset-8 transition hover:text-bone-50 hover:underline"
            >
              Hablar con un humano →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
