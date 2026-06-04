"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertOctagon,
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
  Star,
} from "lucide-react";
import { StepIndicator } from "@/components/step-indicator";
import { Reveal } from "@/components/reveal";

const URGENT = false; // por el perfil mock, no es urgencia

const SUGGESTED = {
  name: "Dra. Carla Mendoza",
  spec: "Endocrinología",
  reg: "Reg. SBI 2103 · 14 años de experiencia",
  rating: 4.9,
  reviews: 312,
  clinic: "Centro Médico Belga · Cochabamba",
  address: "Av. Aniceto Padilla 1234, Recoleta",
  next: "Mié 4 jun · 10:30",
  fee: "180 Bs",
  bio:
    "Especialista en diabetes, tiroides y síndrome metabólico. Atiende pacientes referidos por Chequea·labs con descuento del 20 %.",
};

const ALTERNATIVES = [
  { name: "Dr. Ricardo Salinas", spec: "Endocrinología", clinic: "Clínica Los Olivos", next: "Jue 5 jun · 16:00", rating: 4.8 },
  { name: "Dra. Andrea Justiniano", spec: "Medicina Interna", clinic: "ProSalud", next: "Vie 6 jun · 09:00", rating: 4.7 },
];

export default function ReferralPage() {
  return (
    <>
      <StepIndicator current={5} />

      <section className="mx-auto max-w-container px-5 pb-24 pt-12 md:px-8 md:pb-32 md:pt-16">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
              Paso 05 / 05 · Referencia
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,4.5rem)] font-[450] leading-[1.02] tracking-tightest text-bone-50">
              Te conectamos con la <span className="italic">persona indicada.</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-bone-300 md:text-base">
              Según tu interpretación, sugerimos consulta con endocrinología.
              Esta es nuestra recomendación principal. No es urgencia médica.
            </p>
          </div>
        </Reveal>

        {/* Severity banner */}
        <Reveal delay={0.05}>
          <div
            className={
              URGENT
                ? "mt-10 flex items-start gap-4 rounded-2xl border border-danger/30 bg-danger/[0.06] p-6"
                : "mt-10 flex items-start gap-4 rounded-2xl border border-warn/25 bg-warn/[0.05] p-6"
            }
          >
            {URGENT ? (
              <AlertOctagon className="h-5 w-5 shrink-0 text-danger" strokeWidth={1.5} />
            ) : (
              <ShieldAlert className="h-5 w-5 shrink-0 text-warn" strokeWidth={1.5} />
            )}
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.22em] text-bone-50">
                {URGENT ? "Acude inmediatamente a urgencias" : "Severidad: atención moderada"}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-bone-200">
                {URGENT
                  ? "Tus resultados muestran señales que requieren evaluación inmediata en un servicio de urgencias. No esperes una cita ambulatoria."
                  : "Tus hallazgos no constituyen urgencia. La consulta puede agendarse en las próximas 4 semanas."}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Suggested specialist */}
        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-3xl border border-bone-100/15 bg-gradient-to-br from-accent-400/[0.06] to-bone-50/[0.02]">
            <div className="grid gap-0 md:grid-cols-12">
              <div className="relative md:col-span-7">
                <div className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-accent-400/15 blur-3xl" />
                <div className="relative p-8 md:p-12">
                  <p className="text-[0.7rem] uppercase tracking-[0.22em] text-accent-400">
                    Recomendación principal
                  </p>
                  <div className="mt-6 flex items-start gap-5">
                    <DoctorAvatar />
                    <div>
                      <h2 className="font-display text-3xl tracking-tightest text-bone-50 md:text-4xl">
                        {SUGGESTED.name}
                      </h2>
                      <p className="mt-1 text-sm text-bone-200">{SUGGESTED.spec}</p>
                      <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-bone-400">
                        {SUGGESTED.reg}
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-xs text-bone-200">
                        <Star className="h-3.5 w-3.5 text-warn" fill="currentColor" />
                        <span className="tnum">{SUGGESTED.rating}</span>
                        <span className="text-bone-400">({SUGGESTED.reviews} reseñas)</span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-8 max-w-md text-sm leading-relaxed text-bone-300">
                    {SUGGESTED.bio}
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <Detail icon={MapPin} label="Lugar" value={`${SUGGESTED.clinic} · ${SUGGESTED.address}`} />
                    <Detail icon={Calendar} label="Próxima disponibilidad" value={SUGGESTED.next} />
                    <Detail icon={Phone} label="Honorarios" value={`${SUGGESTED.fee} · 20 % desc.`} />
                    <Detail icon={CheckCircle2} label="Cobertura" value="Particular y seguros principales" />
                  </div>
                </div>
              </div>

              <div className="border-t border-bone-100/10 bg-bone-50/[0.02] p-8 md:col-span-5 md:border-l md:border-t-0 md:p-12">
                <p className="text-[0.7rem] uppercase tracking-[0.22em] text-bone-300">
                  Agenda directa
                </p>
                <h3 className="mt-5 font-display text-2xl tracking-tighter2 text-bone-50">
                  Tres formas de agendar
                </h3>

                <div className="mt-8 space-y-3">
                  <ActionBtn href="https://wa.me/59170000000" icon={MessageCircle} label="WhatsApp directo al médico" hint="Respuesta en < 2 h" />
                  <ActionBtn href="tel:+59144444444" icon={Phone} label="Llamar a la clínica" hint="Lun–Vie · 8:00–18:00" />
                  <ActionBtn href="#" icon={Calendar} label="Reservar online" hint="Confirmación inmediata" />
                </div>

                <div className="rule my-8" />
                <p className="text-[0.7rem] uppercase tracking-[0.2em] text-bone-400">
                  Tu interpretación se compartirá con el médico de forma segura.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Alternatives */}
        <Reveal delay={0.15}>
          <div className="mt-16">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-2xl tracking-tightest text-bone-50 md:text-3xl">
                Otros especialistas <span className="italic">cerca tuyo.</span>
              </h3>
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-bone-400">
                Cochabamba
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {ALTERNATIVES.map((a, i) => (
                <motion.div
                  key={a.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-bone-100/10 bg-bone-50/[0.02] p-5 transition hover:border-bone-100/20 hover:bg-bone-50/[0.04]"
                >
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-[0.18em] text-bone-400">
                      {a.spec}
                    </p>
                    <h4 className="mt-1.5 font-display text-xl tracking-tighter2 text-bone-50">
                      {a.name}
                    </h4>
                    <p className="mt-1 text-xs text-bone-300">{a.clinic}</p>
                    <p className="mt-2 flex items-center gap-2 text-xs text-bone-200">
                      <Calendar className="h-3 w-3" /> {a.next}
                      <span className="h-1 w-1 rounded-full bg-bone-100/20" />
                      <Star className="h-3 w-3 text-warn" fill="currentColor" />
                      <span className="tnum">{a.rating}</span>
                    </p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-bone-100/10 text-bone-300 transition group-hover:border-accent-400/40 group-hover:text-accent-400">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Final */}
        <Reveal delay={0.2}>
          <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-bone-100/10 pt-10 md:flex-row md:items-center">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-bone-400">
                Tu camino con Chequea·labs
              </p>
              <h3 className="mt-4 font-display text-3xl tracking-tightest text-bone-50 md:text-4xl">
                Listo. <span className="italic">Cuídate.</span>
              </h3>
            </div>
            <div className="flex flex-col items-start gap-3 md:flex-row md:items-center">
              <Link
                href="/flow/results"
                className="inline-flex items-center gap-2 rounded-full border border-bone-100/15 bg-bone-50/5 px-6 py-3 text-xs uppercase tracking-[0.18em] text-bone-100 transition hover:border-bone-100/30 hover:bg-bone-50/10"
              >
                Volver a mi interpretación
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-bone-50 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ink-900 transition hover:bg-bone-100"
              >
                Ir al inicio
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-bone-100/10 bg-bone-50/5">
        <Icon className="h-3.5 w-3.5 text-bone-200" strokeWidth={1.5} />
      </span>
      <div>
        <p className="text-[0.65rem] uppercase tracking-[0.18em] text-bone-400">{label}</p>
        <p className="mt-1 text-sm text-bone-100">{value}</p>
      </div>
    </div>
  );
}

function ActionBtn({
  href,
  icon: Icon,
  label,
  hint,
}: {
  href: string;
  icon: typeof Phone;
  label: string;
  hint: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-4 rounded-2xl border border-bone-100/10 bg-bone-50/[0.03] p-4 transition hover:border-accent-400/40 hover:bg-accent-400/[0.05]"
    >
      <div className="flex items-center gap-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-bone-50/5 text-bone-100 transition group-hover:bg-accent-400/15 group-hover:text-accent-400">
          <Icon className="h-4 w-4" strokeWidth={1.5} />
        </span>
        <div>
          <p className="text-sm text-bone-50">{label}</p>
          <p className="text-[0.7rem] text-bone-400">{hint}</p>
        </div>
      </div>
      <ArrowRight className="h-4 w-4 text-bone-300 transition group-hover:translate-x-0.5 group-hover:text-accent-400" />
    </Link>
  );
}

function DoctorAvatar() {
  // Stylized abstract avatar — no stock photo dependency.
  return (
    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-bone-100/15 bg-gradient-to-br from-accent-400/30 to-bone-50/[0.05]">
      <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="ava" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7FB3D5" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F1ECE2" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <circle cx="40" cy="32" r="14" fill="url(#ava)" opacity="0.9" />
        <path d="M12 80 C 18 58, 62 58, 68 80 Z" fill="url(#ava)" opacity="0.7" />
      </svg>
      <span className="absolute bottom-1 right-1 h-3 w-3 rounded-full border-2 border-ink-900 bg-ok" aria-label="Disponible" />
    </div>
  );
}
