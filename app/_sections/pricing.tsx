"use client";

import { Reveal } from "@/components/reveal";
import { Check } from "lucide-react";
import Link from "next/link";

const INCLUDED = [
  "Interpretación completa por biomarcador",
  "Visualización con gráficos y rangos",
  "Recomendaciones priorizadas",
  "Sugerencia de especialista aliado",
  "Reporte PDF descargable",
  "Consulta de seguimiento por WhatsApp (7 días)",
];

export function Pricing() {
  return (
    <section id="precios" className="relative border-t border-bone-100/10 bg-ink-900">
      <div className="mx-auto max-w-container px-5 py-28 md:px-8 md:py-40">
        <div className="grid items-start gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
              Precio
            </p>
            <p className="mt-3 font-mono text-xs text-bone-400">05 / 05</p>
            <h2 className="mt-10 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-[450] leading-[1.05] tracking-tightest text-bone-50">
              Un precio. <span className="italic">Sin suscripciones.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-bone-300">
              Pagas por análisis. Sin planes mensuales, sin tarjetas guardadas,
              sin cobros automáticos. Solo pagas cuando lo necesitas.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-bone-100/15 bg-gradient-to-br from-bone-50/[0.04] to-bone-50/[0.01] p-8 md:p-12">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-400/10 blur-3xl" />

              <div className="relative flex items-start justify-between gap-6">
                <div>
                  <p className="text-[0.7rem] uppercase tracking-[0.22em] text-accent-400">
                    Análisis Único
                  </p>
                  <div className="mt-6 flex items-baseline gap-3">
                    <span className="font-display text-7xl font-[450] tracking-tightest text-bone-50 tnum md:text-8xl">
                      50
                    </span>
                    <span className="text-2xl text-bone-300">Bs</span>
                  </div>
                  <p className="mt-3 text-sm text-bone-300">
                    Aprox. 7,20 USD · IVA incluido
                  </p>
                </div>
                <span className="hidden rounded-full border border-bone-100/15 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-bone-300 md:inline-block">
                  Pago QR
                </span>
              </div>

              <div className="rule my-10" />

              <ul className="grid gap-4 sm:grid-cols-2">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-bone-200">
                    <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-accent-400/15 text-accent-400">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/flow/upload"
                className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-bone-50 px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-ink-900 transition hover:bg-bone-100 active:scale-[0.99] md:w-auto md:px-10"
              >
                Empezar mi análisis →
              </Link>

              <p className="mt-4 text-[0.7rem] text-bone-400">
                Pago seguro · BCP · Banco Unión · Mercantil · BNB · FIE · Tigo Money
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
