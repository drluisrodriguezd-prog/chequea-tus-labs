"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Brain,
  CheckCircle2,
  Download,
  HeartPulse,
  Info,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { StepIndicator } from "@/components/step-indicator";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";

type Status = "ok" | "warn" | "danger";

type Marker = {
  key: string;
  name: string;
  category: string;
  val: number;
  unit: string;
  min: number;
  max: number;
  status: Status;
  explain: string;
  trend?: number[]; // last 6 values (simulated history)
};

const MARKERS: Marker[] = [
  {
    key: "glucosa",
    name: "Glucosa en ayunas",
    category: "Metabólico",
    val: 108,
    unit: "mg/dL",
    min: 70,
    max: 100,
    status: "warn",
    explain:
      "Tu glucosa está levemente por encima del rango normal. No es diabetes, pero sí una señal de prediabetes que conviene controlar con dieta y actividad física.",
    trend: [92, 95, 99, 102, 105, 108],
  },
  {
    key: "hba1c",
    name: "Hemoglobina A1c",
    category: "Metabólico",
    val: 5.9,
    unit: "%",
    min: 4.0,
    max: 5.6,
    status: "warn",
    explain:
      "Refleja tu glucosa promedio de los últimos 3 meses. El valor sugiere prediabetes (5.7–6.4%). Es reversible con cambios en estilo de vida.",
    trend: [5.4, 5.5, 5.7, 5.7, 5.8, 5.9],
  },
  {
    key: "ldl",
    name: "Colesterol LDL",
    category: "Cardiovascular",
    val: 158,
    unit: "mg/dL",
    min: 0,
    max: 130,
    status: "warn",
    explain:
      "El colesterol 'malo' está sobre lo recomendado. Aumenta el riesgo cardiovascular a mediano plazo. Reducible con dieta mediterránea y ejercicio aeróbico.",
    trend: [140, 145, 150, 152, 155, 158],
  },
  {
    key: "hdl",
    name: "Colesterol HDL",
    category: "Cardiovascular",
    val: 52,
    unit: "mg/dL",
    min: 40,
    max: 100,
    status: "ok",
    explain: "Tu colesterol 'bueno' está en rango protector. Mantenlo con ejercicio regular.",
    trend: [48, 49, 50, 51, 52, 52],
  },
  {
    key: "trig",
    name: "Triglicéridos",
    category: "Cardiovascular",
    val: 178,
    unit: "mg/dL",
    min: 0,
    max: 150,
    status: "warn",
    explain:
      "Levemente elevados. Reducir azúcar refinado, alcohol y harinas blancas suele normalizarlos en 8–12 semanas.",
    trend: [160, 165, 168, 170, 175, 178],
  },
  {
    key: "hb",
    name: "Hemoglobina",
    category: "Hematológico",
    val: 14.6,
    unit: "g/dL",
    min: 13.5,
    max: 17.5,
    status: "ok",
    explain: "Tu hemoglobina está en rango. No hay signos de anemia.",
    trend: [14.2, 14.3, 14.5, 14.5, 14.6, 14.6],
  },
  {
    key: "tsh",
    name: "TSH",
    category: "Tiroideo",
    val: 4.8,
    unit: "µUI/mL",
    min: 0.4,
    max: 4.0,
    status: "warn",
    explain:
      "Levemente alta. Puede indicar hipotiroidismo subclínico. Recomendable confirmar con T4 libre y consulta endocrinológica.",
    trend: [3.2, 3.5, 3.9, 4.2, 4.5, 4.8],
  },
  {
    key: "creat",
    name: "Creatinina",
    category: "Renal",
    val: 0.92,
    unit: "mg/dL",
    min: 0.7,
    max: 1.3,
    status: "ok",
    explain: "Función renal preservada. Sin alarmas.",
    trend: [0.9, 0.91, 0.92, 0.91, 0.92, 0.92],
  },
  {
    key: "alt",
    name: "ALT (TGP)",
    category: "Hepático",
    val: 32,
    unit: "U/L",
    min: 0,
    max: 40,
    status: "ok",
    explain: "Enzima hepática en rango. Sin signos de inflamación hepática.",
    trend: [28, 29, 30, 31, 31, 32],
  },
];

const RECOMMENDATIONS = [
  {
    priority: "Alta",
    tone: "warn" as const,
    title: "Consulta endocrinológica en 4 semanas",
    body:
      "Glucosa, HbA1c y TSH sugieren un patrón metabólico-tiroideo que conviene evaluar con especialista. No es urgencia, pero no lo postergues.",
    icon: Brain,
  },
  {
    priority: "Media",
    tone: "warn" as const,
    title: "Reducir carbohidratos refinados",
    body:
      "Disminuye pan blanco, azúcar añadido y bebidas azucaradas durante 12 semanas. Esto puede normalizar glucosa, HbA1c y triglicéridos.",
    icon: TrendingDown,
  },
  {
    priority: "Media",
    tone: "accent" as const,
    title: "Ejercicio aeróbico 150 min/semana",
    body:
      "Caminata rápida, bicicleta o natación 5 días por semana. Mejora HDL, reduce LDL y mejora sensibilidad a la insulina.",
    icon: HeartPulse,
  },
  {
    priority: "Seguimiento",
    tone: "ok" as const,
    title: "Repetir laboratorio en 3 meses",
    body:
      "Control de perfil glucémico, lipídico y TSH para evaluar respuesta a los cambios de estilo de vida.",
    icon: Sparkles,
  },
];

export default function ResultsPage() {
  const [revealedScore, setRevealedScore] = useState(0);

  useEffect(() => {
    const target = 72;
    let cur = 0;
    const step = () => {
      cur += 2;
      setRevealedScore(Math.min(cur, target));
      if (cur < target) requestAnimationFrame(step);
    };
    const t = setTimeout(() => requestAnimationFrame(step), 400);
    return () => clearTimeout(t);
  }, []);

  const radarData = [
    { axis: "Metabólico", value: 62, full: 100 },
    { axis: "Cardiovascular", value: 70, full: 100 },
    { axis: "Hematológico", value: 92, full: 100 },
    { axis: "Tiroideo", value: 65, full: 100 },
    { axis: "Renal", value: 95, full: 100 },
    { axis: "Hepático", value: 90, full: 100 },
  ];

  return (
    <>
      <StepIndicator current={4} />

      {/* Header */}
      <section className="mx-auto max-w-container px-5 pt-12 md:px-8 md:pt-16">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
                Paso 04 / 05 · Interpretación
              </p>
              <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-[450] leading-[1.02] tracking-tightest text-bone-50">
                Tus análisis, <span className="italic">leídos.</span>
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-bone-300">
                Procesamos 9 biomarcadores y los contextualizamos con tus síntomas.
                Aquí está lo que importa, en orden de prioridad.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="inline-flex items-center gap-2 rounded-full border border-bone-100/15 bg-bone-50/5 px-5 py-3 text-xs uppercase tracking-[0.18em] text-bone-100 transition hover:border-bone-100/30 hover:bg-bone-50/10">
                <Download className="h-3.5 w-3.5" />
                Descargar PDF
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Overview */}
      <section className="mx-auto mt-16 max-w-container px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="relative h-full overflow-hidden rounded-3xl border border-bone-100/10 bg-gradient-to-br from-bone-50/[0.04] to-bone-50/[0.01] p-8">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-400/15 blur-3xl" />
              <p className="text-[0.7rem] uppercase tracking-[0.22em] text-bone-300">
                Índice general de salud
              </p>

              <div className="mt-6 flex items-end gap-4">
                <span className="font-display text-[7rem] font-[450] leading-none tracking-tightest text-bone-50 tnum md:text-[9rem]">
                  {revealedScore}
                </span>
                <div className="pb-4">
                  <span className="text-2xl text-bone-300">/ 100</span>
                  <p className="mt-1 text-[0.7rem] uppercase tracking-[0.2em] text-warn">
                    Atención moderada
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <div className="relative h-1.5 w-full rounded-full bg-bone-100/5">
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: "72%" }}
                    transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-accent-400 via-warn to-warn"
                  />
                </div>
                <div className="mt-3 flex justify-between text-[0.65rem] uppercase tracking-[0.18em] text-bone-400 tnum">
                  <span>0 · Riesgo</span>
                  <span>50 · Atención</span>
                  <span>100 · Óptimo</span>
                </div>
              </div>

              <div className="mt-10 rounded-2xl border border-bone-100/10 bg-ink-900/40 p-5">
                <p className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] text-accent-400">
                  <Sparkles className="h-3.5 w-3.5" /> Resumen IA
                </p>
                <p className="mt-3 text-sm leading-relaxed text-bone-200">
                  Tu perfil muestra un patrón <strong className="text-bone-50">metabólico-tiroideo en transición</strong>. Sin signos de urgencia.
                  Cinco valores requieren atención, ninguno crítico. Acción principal:
                  ajustar dieta y agendar consulta con endocrinología.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-7">
            <div className="h-full rounded-3xl border border-bone-100/10 bg-bone-50/[0.02] p-8">
              <div className="flex items-center justify-between">
                <p className="text-[0.7rem] uppercase tracking-[0.22em] text-bone-300">
                  Salud por sistema
                </p>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-bone-400">
                  6 áreas evaluadas
                </p>
              </div>

              <div className="mt-2 h-[340px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData} outerRadius="78%">
                    <PolarGrid stroke="rgba(241,236,226,0.1)" />
                    <PolarAngleAxis
                      dataKey="axis"
                      tick={{ fill: "#C9C0AE", fontSize: 11, letterSpacing: "0.08em" }}
                    />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 100]}
                      tick={{ fill: "#9C9485", fontSize: 9 }}
                      stroke="rgba(241,236,226,0.06)"
                    />
                    <Radar
                      name="Tu perfil"
                      dataKey="value"
                      stroke="#7FB3D5"
                      strokeWidth={1.5}
                      fill="#7FB3D5"
                      fillOpacity={0.22}
                      isAnimationActive
                      animationDuration={1400}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-2 grid grid-cols-3 gap-3 text-xs">
                {radarData.map((d) => (
                  <div key={d.axis} className="rounded-xl border border-bone-100/10 p-3">
                    <p className="text-[0.65rem] uppercase tracking-[0.18em] text-bone-400">
                      {d.axis}
                    </p>
                    <p className="mt-1 font-display text-xl text-bone-50 tnum">
                      {d.value}
                      <span className="text-xs text-bone-400">/100</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Biomarkers */}
      <section className="mx-auto mt-24 max-w-container px-5 md:px-8">
        <Reveal>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.22em] text-bone-300">
                Detalle por biomarcador
              </p>
              <h2 className="mt-4 font-display text-3xl tracking-tightest text-bone-50 md:text-5xl">
                9 valores. <span className="italic">5 en atención.</span>
              </h2>
            </div>
            <div className="hidden gap-2 md:flex">
              <Legend color="bg-ok" label="En rango" />
              <Legend color="bg-warn" label="Atención" />
              <Legend color="bg-danger" label="Crítico" />
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MARKERS.map((m, i) => (
            <Reveal key={m.key} delay={i * 0.04}>
              <MarkerCard m={m} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Recommendations */}
      <section className="mx-auto mt-24 max-w-container px-5 md:px-8">
        <Reveal>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.22em] text-bone-300">
                Plan de acción priorizado
              </p>
              <h2 className="mt-4 font-display text-3xl tracking-tightest text-bone-50 md:text-5xl">
                Qué hacer, <span className="italic">en qué orden.</span>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {RECOMMENDATIONS.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.05}>
              <RecommendationCard r={r} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Continue */}
      <section className="mx-auto mt-24 max-w-container px-5 pb-16 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-bone-100/15 bg-gradient-to-br from-accent-400/10 to-bone-50/[0.02] p-8 md:p-12">
            <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-accent-400/15 blur-3xl" />
            <div className="relative grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-8">
                <p className="text-[0.7rem] uppercase tracking-[0.22em] text-accent-400">
                  Próximo paso recomendado
                </p>
                <h3 className="mt-4 font-display text-3xl tracking-tightest text-bone-50 md:text-5xl">
                  Conectarte con un <span className="italic">especialista aliado.</span>
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-bone-200">
                  Por tu patrón metabólico-tiroideo, sugerimos consulta con endocrinología
                  en las próximas 4 semanas. Te conectamos con uno de nuestros médicos
                  verificados en Cochabamba.
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <Link
                  href="/flow/referral"
                  className="group inline-flex items-center gap-2 rounded-full bg-bone-50 px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-ink-900 transition hover:bg-bone-100 active:scale-[0.98]"
                >
                  Ver referencia médica
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 flex items-start gap-2 text-xs leading-relaxed text-bone-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Recuerda: esta interpretación es orientativa y NO reemplaza el diagnóstico
            médico profesional. Si presentas síntomas severos, acude inmediatamente a
            un servicio de urgencias.
          </p>
        </Reveal>
      </section>
    </>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-bone-100/10 bg-bone-50/[0.03] px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-bone-300">
      <span className={cn("h-1.5 w-1.5 rounded-full", color)} />
      {label}
    </span>
  );
}

function MarkerCard({ m }: { m: Marker }) {
  const range = m.max - m.min;
  const display = Math.min(Math.max(m.val, m.min - range * 0.25), m.max + range * 0.25);
  const pos = ((display - (m.min - range * 0.25)) / (range * 1.5)) * 100;
  const okLeft = (range * 0.25) / (range * 1.5) * 100;
  const okRight = okLeft + (range / (range * 1.5)) * 100;

  const tone =
    m.status === "ok"
      ? { dot: "bg-ok", text: "text-ok", border: "border-ok/25", bg: "bg-ok/5", label: "En rango" }
      : m.status === "warn"
      ? { dot: "bg-warn", text: "text-warn", border: "border-warn/25", bg: "bg-warn/5", label: "Atención" }
      : { dot: "bg-danger", text: "text-danger", border: "border-danger/25", bg: "bg-danger/5", label: "Crítico" };

  const trendData = m.trend?.map((v, i) => ({ x: i, v })) ?? [];
  const lastDelta = m.trend ? m.trend[m.trend.length - 1] - m.trend[0] : 0;
  const trendUp = lastDelta > 0;

  return (
    <div className="group relative flex h-full flex-col rounded-2xl border border-bone-100/10 bg-bone-50/[0.02] p-6 transition hover:border-bone-100/20 hover:bg-bone-50/[0.04]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.2em] text-bone-400">
            {m.category}
          </p>
          <h3 className="mt-2 font-display text-xl tracking-tighter2 text-bone-50">
            {m.name}
          </h3>
        </div>
        <span className={cn("rounded-full border px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.18em]", tone.border, tone.bg, tone.text)}>
          {tone.label}
        </span>
      </div>

      <div className="mt-5 flex items-baseline gap-2">
        <span className="font-display text-4xl tracking-tightest text-bone-50 tnum">{m.val}</span>
        <span className="text-sm text-bone-300">{m.unit}</span>
        {m.trend && (
          <span className={cn("ml-auto inline-flex items-center gap-1 text-[0.65rem] uppercase tracking-[0.18em] tnum", trendUp ? "text-warn" : "text-ok")}>
            {trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {Math.abs(lastDelta).toFixed(lastDelta % 1 === 0 ? 0 : 1)}
          </span>
        )}
      </div>

      <div className="relative mt-5 h-1.5 w-full rounded-full bg-bone-100/5">
        <div
          className="absolute top-0 h-full rounded-full bg-bone-100/15"
          style={{ left: `${okLeft}%`, width: `${okRight - okLeft}%` }}
        />
        <motion.span
          initial={{ left: 0, opacity: 0 }}
          whileInView={{ left: `${pos}%`, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className={cn("absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-ink-900", tone.dot)}
        />
      </div>
      <div className="mt-2 flex justify-between text-[0.65rem] tracking-wider text-bone-500/70 tnum">
        <span>{m.min} {m.unit}</span>
        <span>{m.max} {m.unit}</span>
      </div>

      {trendData.length > 0 && (
        <div className="mt-5 h-16 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`g-${m.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7FB3D5" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#7FB3D5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke="#7FB3D5"
                strokeWidth={1.5}
                fill={`url(#g-${m.key})`}
                isAnimationActive
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      <p className="mt-4 text-xs leading-relaxed text-bone-300">{m.explain}</p>
    </div>
  );
}

function RecommendationCard({
  r,
}: {
  r: {
    priority: string;
    tone: "ok" | "warn" | "accent";
    title: string;
    body: string;
    icon: typeof Activity;
  };
}) {
  const tone =
    r.tone === "ok"
      ? "border-ok/25 bg-ok/5 text-ok"
      : r.tone === "warn"
      ? "border-warn/25 bg-warn/5 text-warn"
      : "border-accent-400/30 bg-accent-400/5 text-accent-400";

  return (
    <div className="group relative flex h-full flex-col gap-4 rounded-2xl border border-bone-100/10 bg-bone-50/[0.02] p-7 transition hover:border-bone-100/20">
      <div className="flex items-center justify-between">
        <span className={cn("rounded-full border px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.18em]", tone)}>
          {r.priority}
        </span>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-bone-100/10 bg-bone-50/5">
          <r.icon className="h-4 w-4 text-bone-100" strokeWidth={1.5} />
        </span>
      </div>
      <h3 className="font-display text-2xl tracking-tighter2 text-bone-50">
        {r.title}
      </h3>
      <p className="text-sm leading-relaxed text-bone-300">{r.body}</p>
    </div>
  );
}
