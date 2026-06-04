"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldAlert } from "lucide-react";
import { StepIndicator } from "@/components/step-indicator";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";

const CLAUSES = [
  {
    id: "naturaleza",
    title: "Naturaleza del servicio",
    body:
      "Comprendo que Chequea·labs es una plataforma de orientación basada en inteligencia artificial y NO constituye un acto médico, diagnóstico, prescripción ni tratamiento. Toda decisión clínica debe ser tomada por un médico colegiado conforme a la Ley 3131 (Ejercicio Profesional Médico) del Estado Plurinacional de Bolivia.",
  },
  {
    id: "alcance",
    title: "Alcance y limitaciones",
    body:
      "Entiendo que la interpretación es orientativa y puede contener errores. Los resultados deben ser validados por un profesional médico antes de tomar cualquier decisión sobre mi salud. Chequea·labs no se hace responsable de decisiones tomadas exclusivamente con base en su orientación.",
  },
  {
    id: "datos",
    title: "Tratamiento de datos",
    body:
      "Autorizo el procesamiento de mis datos clínicos exclusivamente para generar la interpretación solicitada. Mis datos viajan cifrados, se almacenan por un máximo de 30 días y nunca se ceden a terceros con fines comerciales. Esto cumple el Art. 21 de la CPE sobre intimidad y datos personales.",
  },
  {
    id: "urgencia",
    title: "Casos de urgencia",
    body:
      "Reconozco que si experimento dolor agudo, dificultad respiratoria, sangrado, alteración del estado de conciencia o cualquier síntoma severo, debo acudir INMEDIATAMENTE a un servicio de urgencias y no esperar la interpretación de la plataforma.",
  },
  {
    id: "voluntariedad",
    title: "Voluntariedad y mayoría de edad",
    body:
      "Declaro tener 18 años o más, actuar voluntariamente, sin coerción, y haber leído íntegramente este consentimiento. Puedo retirarme del proceso en cualquier momento antes de generar la interpretación.",
  },
];

export default function ConsentPage() {
  const router = useRouter();
  const [accepted, setAccepted] = useState<Record<string, boolean>>({});
  const [signature, setSignature] = useState("");
  const [error, setError] = useState<string | null>(null);

  const allChecked = CLAUSES.every((c) => accepted[c.id]);
  const canContinue = allChecked && signature.trim().length >= 5;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allChecked) {
      setError("Debes aceptar todas las cláusulas para continuar.");
      return;
    }
    if (signature.trim().length < 5) {
      setError("Escribe tu nombre completo (mínimo 5 caracteres) para firmar.");
      return;
    }
    sessionStorage.setItem(
      "ctl:consent",
      JSON.stringify({ acceptedAt: new Date().toISOString(), signature })
    );
    router.push("/flow/payment");
  };

  return (
    <>
      <StepIndicator current={2} />
      <div className="mx-auto max-w-container px-5 pb-24 pt-12 md:px-8 md:pb-32 md:pt-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Left rail */}
          <Reveal className="md:col-span-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
              Paso 02 / 05
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,4rem)] font-[450] leading-[1.02] tracking-tightest text-bone-50">
              Consentimiento <span className="italic">informado.</span>
            </h1>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone-300">
              Antes de procesar tu análisis, necesitamos que entiendas con claridad
              qué hacemos —y qué no hacemos— por ti. Tómate el tiempo.
            </p>

            <div className="mt-10 rounded-2xl border border-warn/20 bg-warn/[0.04] p-5 text-xs leading-relaxed text-bone-200">
              <ShieldAlert className="mb-3 h-4 w-4 text-warn" strokeWidth={1.5} />
              Este consentimiento es un requisito ético y legal. Sin tu aceptación
              explícita, no podemos procesar tus datos clínicos.
            </div>

            <p className="mt-8 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-bone-400">
              Marco legal aplicable:
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-bone-300">
              <li>· Ley 3131 — Ejercicio Profesional Médico</li>
              <li>· Constitución Política del Estado, Art. 18 y 21</li>
              <li>· Código de Ética Médica del Colegio Médico de Bolivia</li>
            </ul>
          </Reveal>

          {/* Right form */}
          <form onSubmit={onSubmit} className="md:col-span-8">
            <Reveal>
              <ol className="space-y-3">
                {CLAUSES.map((c, i) => (
                  <li key={c.id}>
                    <label
                      className={cn(
                        "block cursor-pointer rounded-2xl border p-6 transition",
                        accepted[c.id]
                          ? "border-accent-400/40 bg-accent-400/[0.04]"
                          : "border-bone-100/10 bg-bone-50/[0.02] hover:border-bone-100/20"
                      )}
                    >
                      <div className="flex items-start gap-5">
                        <span
                          className={cn(
                            "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border transition",
                            accepted[c.id]
                              ? "border-accent-400 bg-accent-400 text-ink-900"
                              : "border-bone-100/20 bg-transparent"
                          )}
                          aria-hidden
                        >
                          {accepted[c.id] && (
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3">
                              <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </span>
                        <input
                          type="checkbox"
                          checked={!!accepted[c.id]}
                          onChange={(e) =>
                            setAccepted((a) => ({ ...a, [c.id]: e.target.checked }))
                          }
                          className="sr-only"
                          required
                        />
                        <div className="flex-1">
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-bone-400 tnum">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3 className="font-display text-lg tracking-tighter2 text-bone-50 md:text-xl">
                              {c.title}
                            </h3>
                          </div>
                          <p className="mt-3 text-sm leading-relaxed text-bone-300">
                            {c.body}
                          </p>
                        </div>
                      </div>
                    </label>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-10 rounded-2xl border border-bone-100/10 bg-bone-50/[0.02] p-6">
                <label className="block text-[0.7rem] uppercase tracking-[0.2em] text-bone-300">
                  Firma con tu nombre completo
                </label>
                <input
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder="Ej. María José Camacho Vargas"
                  className="mt-4 w-full border-b border-bone-100/15 bg-transparent pb-3 font-display text-2xl tracking-tighter2 text-bone-50 placeholder:text-bone-500/40 focus:border-accent-400 focus:outline-none md:text-3xl"
                />
                <p className="mt-3 text-[0.7rem] text-bone-400">
                  Tu firma queda registrada con marca de tiempo, conforme a la normativa boliviana.
                </p>
              </div>
            </Reveal>

            {error && (
              <p
                role="alert"
                className="mt-6 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger"
              >
                {error}
              </p>
            )}

            <Reveal delay={0.12}>
              <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-bone-100/10 pt-8 md:flex-row md:items-center">
                <button
                  type="button"
                  onClick={() => router.push("/flow/upload")}
                  className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-bone-300 transition hover:text-bone-50"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Volver a subir
                </button>
                <button
                  type="submit"
                  disabled={!canContinue}
                  className="group inline-flex items-center gap-2 rounded-full bg-bone-50 px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-ink-900 transition hover:bg-bone-100 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Acepto y continúo al pago
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </Reveal>
          </form>
        </div>
      </div>
    </>
  );
}
