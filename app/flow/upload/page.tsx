"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Upload, FileCheck2, X, ArrowRight, ShieldCheck } from "lucide-react";
import { StepIndicator } from "@/components/step-indicator";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";

const ACCEPT = ".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/*";

export default function UploadPage() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [symptoms, setSymptoms] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState<"F" | "M" | "X" | "">("");
  const [fasting, setFasting] = useState<"si" | "no" | "">("");
  const [error, setError] = useState<string | null>(null);

  const onPick = useCallback((f: File | null) => {
    if (!f) return;
    if (f.size > 12 * 1024 * 1024) {
      setError("El archivo supera 12 MB. Comprime el PDF o sube una foto más liviana.");
      return;
    }
    setError(null);
    setFile(f);
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !symptoms || !age || !sex || !fasting) {
      setError("Por favor completa todos los campos para continuar.");
      return;
    }
    sessionStorage.setItem(
      "ctl:intake",
      JSON.stringify({
        fileName: file.name,
        fileSize: file.size,
        symptoms,
        age,
        sex,
        fasting,
      })
    );
    router.push("/flow/consent");
  };

  return (
    <>
      <StepIndicator current={1} />
      <div className="mx-auto max-w-container px-5 pb-24 pt-12 md:px-8 md:pb-32 md:pt-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Left rail */}
          <Reveal className="md:col-span-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
              Paso 01 / 05
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,4rem)] font-[450] leading-[1.02] tracking-tightest text-bone-50">
              Sube tu <span className="italic">laboratorio.</span>
            </h1>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone-300">
              Cargamos tu análisis y lo comparamos con tus síntomas y datos básicos
              para darte una interpretación contextualizada.
            </p>

            <div className="mt-10 rounded-2xl border border-bone-100/10 bg-bone-50/[0.02] p-5 text-xs leading-relaxed text-bone-300">
              <ShieldCheck className="mb-3 h-4 w-4 text-accent-400" strokeWidth={1.5} />
              Tu archivo viaja cifrado. Se elimina automáticamente a los 30 días
              salvo que decidas conservarlo en tu cuenta.
            </div>
          </Reveal>

          {/* Form */}
          <form onSubmit={onSubmit} className="md:col-span-8">
            <Reveal>
              {/* Drop zone */}
              <label
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  onPick(e.dataTransfer.files?.[0] ?? null);
                }}
                className={cn(
                  "group relative flex cursor-pointer flex-col items-center justify-center gap-4 rounded-3xl border border-dashed bg-bone-50/[0.02] p-12 text-center transition",
                  dragOver
                    ? "border-accent-400 bg-accent-400/5"
                    : "border-bone-100/15 hover:border-bone-100/30 hover:bg-bone-50/[0.04]"
                )}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept={ACCEPT}
                  className="sr-only"
                  onChange={(e) => onPick(e.target.files?.[0] ?? null)}
                />

                {!file ? (
                  <>
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-bone-100/15 bg-bone-50/5">
                      <Upload className="h-5 w-5 text-bone-100" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="font-display text-2xl tracking-tighter2 text-bone-50">
                        Arrastra tu laboratorio aquí
                      </p>
                      <p className="mt-2 text-sm text-bone-300">
                        PDF, JPG, PNG o WebP · hasta 12 MB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => inputRef.current?.click()}
                      className="mt-2 rounded-full border border-bone-100/20 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-bone-100 transition hover:border-bone-100/40 hover:bg-bone-50/5"
                    >
                      O selecciona un archivo
                    </button>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex w-full items-center gap-4 rounded-2xl border border-accent-400/30 bg-accent-400/[0.04] p-4 text-left"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-accent-400/15">
                      <FileCheck2 className="h-5 w-5 text-accent-400" strokeWidth={1.5} />
                    </span>
                    <div className="flex-1 truncate">
                      <p className="truncate text-sm text-bone-50">{file.name}</p>
                      <p className="text-xs text-bone-400 tnum">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setFile(null);
                      }}
                      aria-label="Quitar archivo"
                      className="grid h-9 w-9 place-items-center rounded-full border border-bone-100/15 text-bone-200 transition hover:border-bone-100/40"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </motion.div>
                )}
              </label>
            </Reveal>

            <Reveal delay={0.05}>
              <Field label="Describe en pocas líneas qué sientes" hint="Mínimo 20 caracteres. Ej: cansancio matutino, sed frecuente, dolor de cabeza ocasional.">
                <textarea
                  rows={4}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="w-full resize-none rounded-2xl border border-bone-100/10 bg-bone-50/[0.03] px-5 py-4 text-sm text-bone-50 placeholder:text-bone-400 focus:border-accent-400/50 focus:outline-none focus:ring-0"
                  placeholder="Llevo dos semanas con cansancio al despertar y sed mayor de lo usual…"
                />
              </Field>
            </Reveal>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <Reveal delay={0.05}>
                <Field label="Edad">
                  <input
                    inputMode="numeric"
                    value={age}
                    onChange={(e) => setAge(e.target.value.replace(/\D/g, "").slice(0, 3))}
                    placeholder="Ej. 34"
                    className="w-full rounded-2xl border border-bone-100/10 bg-bone-50/[0.03] px-5 py-3.5 text-sm text-bone-50 placeholder:text-bone-400 focus:border-accent-400/50 focus:outline-none tnum"
                  />
                </Field>
              </Reveal>
              <Reveal delay={0.1}>
                <Field label="Sexo biológico">
                  <Choice
                    value={sex}
                    onChange={(v) => setSex(v as typeof sex)}
                    options={[
                      { v: "F", label: "F" },
                      { v: "M", label: "M" },
                      { v: "X", label: "Intersexo" },
                    ]}
                  />
                </Field>
              </Reveal>
              <Reveal delay={0.15}>
                <Field label="¿Estabas en ayunas?">
                  <Choice
                    value={fasting}
                    onChange={(v) => setFasting(v as typeof fasting)}
                    options={[
                      { v: "si", label: "Sí" },
                      { v: "no", label: "No" },
                    ]}
                  />
                </Field>
              </Reveal>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-6 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger"
              >
                {error}
              </p>
            )}

            <Reveal delay={0.2}>
              <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-bone-100/10 pt-8 md:flex-row md:items-center">
                <p className="max-w-md text-xs text-bone-400">
                  Al continuar aceptas que leerás el consentimiento informado en el
                  siguiente paso antes de procesar cualquier dato.
                </p>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-full bg-bone-50 px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-ink-900 transition hover:bg-bone-100 active:scale-[0.98]"
                >
                  Continuar al consentimiento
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

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-8">
      <label className="block text-[0.7rem] uppercase tracking-[0.2em] text-bone-300">
        {label}
      </label>
      <div className="mt-3">{children}</div>
      {hint && <p className="mt-2 text-xs text-bone-500/70">{hint}</p>}
    </div>
  );
}

function Choice<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T | "";
  onChange: (v: T) => void;
  options: { v: T; label: string }[];
}) {
  return (
    <div className="flex gap-2">
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          onClick={() => onChange(o.v)}
          className={cn(
            "flex-1 rounded-2xl border px-4 py-3.5 text-sm transition",
            value === o.v
              ? "border-accent-400 bg-accent-400/10 text-bone-50"
              : "border-bone-100/10 bg-bone-50/[0.03] text-bone-300 hover:border-bone-100/20 hover:text-bone-50"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
