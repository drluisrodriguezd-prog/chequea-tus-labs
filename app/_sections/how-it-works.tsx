"use client";

import { Reveal } from "@/components/reveal";
import { Upload, FileSignature, QrCode, Sparkles, Stethoscope } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: Upload,
    title: "Sube tu laboratorio",
    body:
      "Cargas el PDF o foto de tu análisis y describes en pocas líneas qué sientes. Aceptamos resultados de cualquier laboratorio del país.",
  },
  {
    n: "02",
    icon: FileSignature,
    title: "Consentimiento informado",
    body:
      "Lees y aceptas un consentimiento conforme a la Ley 3131 boliviana: entiendes que es orientación, no diagnóstico.",
  },
  {
    n: "03",
    icon: QrCode,
    title: "Pago por QR",
    body:
      "Escaneas un QR con la app de tu banco (BCP, Unión, Mercantil, BNB, FIE) y pagas 50 Bs. Confirmamos en segundos.",
  },
  {
    n: "04",
    icon: Sparkles,
    title: "Interpretación visual",
    body:
      "Nuestra IA clínica te entrega una lectura por biomarcador con gráficos, rangos, riesgos y recomendaciones priorizadas.",
  },
  {
    n: "05",
    icon: Stethoscope,
    title: "Referencia médica",
    body:
      "Si hay hallazgos relevantes, te conectamos con un especialista aliado en Cochabamba o te orientamos a urgencias.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative border-t border-bone-100/10 bg-ink-800">
      <div className="mx-auto max-w-container px-5 py-28 md:px-8 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
              Cómo funciona
            </p>
            <p className="mt-3 font-mono text-xs text-bone-400">02 / 05</p>
            <h2 className="mt-10 font-display text-[clamp(2rem,4.5vw,4rem)] font-[450] leading-[1.05] tracking-tightest text-bone-50">
              Cinco pasos. <span className="italic">Sin papeleo.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone-300">
              Diseñado para personas que quieren entender sus resultados sin esperar
              días para una consulta. Transparente, respetuoso y con todos los
              cuidados éticos.
            </p>
          </Reveal>

          <ol className="md:col-span-8">
            {STEPS.map((s, idx) => (
              <Reveal key={s.n} delay={idx * 0.05}>
                <li className="group grid grid-cols-[auto_1fr] gap-6 border-b border-bone-100/10 py-10 md:gap-10 md:py-14">
                  <div className="flex flex-col items-start gap-6">
                    <span className="font-mono text-xs text-bone-400 tnum">{s.n}</span>
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-bone-100/15 bg-bone-50/5 transition group-hover:border-accent-400/50 group-hover:bg-accent-400/10">
                      <s.icon className="h-5 w-5 text-bone-100" strokeWidth={1.5} />
                    </span>
                  </div>
                  <div className="pt-1">
                    <h3 className="font-display text-2xl tracking-tighter2 text-bone-50 md:text-3xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-bone-300 md:text-base">
                      {s.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
