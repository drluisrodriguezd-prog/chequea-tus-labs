"use client";

import { Reveal } from "@/components/reveal";

export function Manifesto() {
  return (
    <section id="manifesto" className="relative border-t border-bone-100/10 bg-ink-900">
      <div className="mx-auto max-w-container px-5 py-28 md:px-8 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
              Nuestra promesa
            </p>
            <p className="mt-3 font-mono text-xs text-bone-400">01 / 05</p>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-9">
            <p className="font-display text-[clamp(1.6rem,3.4vw,3rem)] font-[450] leading-[1.18] tracking-tighter2 text-bone-100">
              En Bolivia, recibir un análisis y entenderlo no debería tomar días.
              Convertimos resultados en{" "}
              <span className="italic text-bone-50">orientación clara</span>,
              entregada en minutos — con el respeto que merece tu autonomía y
              la prudencia que exige tu salud.
            </p>

            <div className="mt-12 grid gap-10 border-t border-bone-100/10 pt-10 md:grid-cols-3">
              <Stat number="< 2 min" label="Interpretación promedio" />
              <Stat number="50 Bs" label="Pago único por análisis" />
              <Stat number="24/7" label="Disponible desde tu casa" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <p className="font-display text-4xl tracking-tightest text-bone-50 tnum md:text-5xl">
        {number}
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-bone-400">{label}</p>
    </div>
  );
}
