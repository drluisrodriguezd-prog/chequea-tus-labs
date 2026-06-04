"use client";

import { Reveal } from "@/components/reveal";
import { motion } from "framer-motion";
import { Activity, Droplets, Heart, ShieldAlert, Sparkles, Beaker } from "lucide-react";

export function Demo() {
  return (
    <section className="relative overflow-hidden border-t border-bone-100/10 bg-ink-900">
      <div className="mx-auto max-w-container px-5 py-28 md:px-8 md:py-40">
        <div className="grid items-center gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
              Resultado de ejemplo
            </p>
            <p className="mt-3 font-mono text-xs text-bone-400">03 / 05</p>
            <h2 className="mt-10 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-[450] leading-[1.05] tracking-tightest text-bone-50">
              Tus valores <span className="italic">en contexto</span>, no en jerga.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-bone-300">
              Cada biomarcador con su rango de referencia, su comportamiento histórico
              cuando lo tenemos, y una explicación en lenguaje accesible. Sin asustar.
              Sin minimizar.
            </p>

            <ul className="mt-10 space-y-5 text-sm text-bone-200">
              {[
                { icon: Activity, text: "Lectura por biomarcador con rangos clínicos." },
                { icon: ShieldAlert, text: "Alertas claras cuando un valor exige atención inmediata." },
                { icon: Sparkles, text: "Recomendaciones priorizadas: estilo de vida, control, consulta." },
                { icon: Beaker, text: "Compatible con hemograma, perfil lipídico, hepático, renal, tiroideo y más." },
              ].map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <f.icon className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" strokeWidth={1.5} />
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-7">
            <ReportCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ReportCard() {
  const markers = [
    { name: "Glucosa", val: 108, unit: "mg/dL", min: 70, max: 100, status: "warn" as const },
    { name: "Hemoglobina", val: 14.6, unit: "g/dL", min: 13.5, max: 17.5, status: "ok" as const },
    { name: "Colesterol LDL", val: 158, unit: "mg/dL", min: 0, max: 130, status: "warn" as const },
    { name: "Creatinina", val: 0.92, unit: "mg/dL", min: 0.7, max: 1.3, status: "ok" as const },
    { name: "TSH", val: 4.8, unit: "µUI/mL", min: 0.4, max: 4.0, status: "warn" as const },
  ];

  return (
    <div className="glass relative overflow-hidden rounded-3xl p-6 md:p-9">
      <div className="absolute inset-0 -z-10 opacity-50 sweep" />
      <div className="flex items-center justify-between border-b border-bone-100/10 pb-5">
        <div className="flex items-center gap-3">
          <Heart className="h-4 w-4 text-accent-400" strokeWidth={1.5} />
          <p className="text-xs uppercase tracking-[0.2em] text-bone-200">
            Reporte · L.A.B. · 28.05.2026
          </p>
        </div>
        <p className="font-mono text-[0.65rem] tracking-widest text-bone-400">#CL-0428</p>
      </div>

      <h3 className="mt-6 font-display text-2xl tracking-tighter2 text-bone-50 md:text-3xl">
        Tu salud, leída en 5 puntos.
      </h3>

      <div className="mt-8 space-y-5">
        {markers.map((m, i) => (
          <Marker key={m.name} {...m} delay={i * 0.08} />
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-accent-400/20 bg-accent-400/[0.04] p-5">
        <p className="text-[0.7rem] uppercase tracking-[0.2em] text-accent-400">
          Recomendación
        </p>
        <p className="mt-2 text-sm leading-relaxed text-bone-100">
          Tus valores sugieren controlar la ingesta de carbohidratos refinados y agendar
          una consulta de endocrinología en las próximas 4 semanas. Sin signos de urgencia.
        </p>
      </div>
    </div>
  );
}

function Marker({
  name,
  val,
  unit,
  min,
  max,
  status,
  delay,
}: {
  name: string;
  val: number;
  unit: string;
  min: number;
  max: number;
  status: "ok" | "warn" | "danger";
  delay: number;
}) {
  const range = max - min;
  const display = Math.min(Math.max(val, min - range * 0.2), max + range * 0.2);
  const pos = ((display - (min - range * 0.2)) / (range * 1.4)) * 100;
  const okLeft = (range * 0.2) / (range * 1.4) * 100;
  const okRight = okLeft + (range / (range * 1.4)) * 100;

  const tone =
    status === "ok"
      ? "text-ok border-ok/30 bg-ok/5"
      : status === "warn"
      ? "text-warn border-warn/30 bg-warn/5"
      : "text-danger border-danger/30 bg-danger/5";

  const label =
    status === "ok" ? "En rango" : status === "warn" ? "Levemente alto" : "Atención";

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-bone-100">{name}</span>
        <span className="tnum text-bone-200">
          <span className="font-display text-xl tracking-tighter2 text-bone-50">{val}</span>
          <span className="ml-1 text-xs text-bone-400">{unit}</span>
        </span>
      </div>

      <div className="relative mt-2 h-1.5 w-full rounded-full bg-bone-100/5">
        <div
          className="absolute top-0 h-full rounded-full bg-bone-100/10"
          style={{ left: `${okLeft}%`, width: `${okRight - okLeft}%` }}
        />
        <motion.span
          initial={{ left: 0 }}
          whileInView={{ left: `${pos}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: delay + 0.15, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-ink-900 ${
            status === "ok" ? "bg-ok" : status === "warn" ? "bg-warn" : "bg-danger"
          }`}
        />
      </div>

      <div className="mt-1.5 flex items-center justify-between text-[0.65rem] uppercase tracking-[0.18em]">
        <span className="text-bone-500/50 tnum">
          {min}–{max} {unit}
        </span>
        <span className={`rounded-full border px-2 py-0.5 ${tone}`}>{label}</span>
      </div>
    </motion.div>
  );
}
