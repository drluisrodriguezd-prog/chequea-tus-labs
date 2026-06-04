"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, MoveDown } from "lucide-react";
import Link from "next/link";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-dvh flex-col overflow-hidden pt-24 vignette">
      {/* Cinematic backdrop */}
      <BackdropOrbs />
      <Cardiogram />
      <ParticleField />

      {/* Top brand bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-container items-center justify-between px-5 pt-2 text-[0.7rem] uppercase tracking-[0.22em] text-bone-300 md:px-8">
        <div className="flex items-center gap-3 md:gap-6">
          <span className="hidden md:inline">Cochabamba · Bolivia</span>
          <span className="hidden h-3 w-px bg-bone-100/20 md:inline-block" />
          <span>Es / En</span>
        </div>
        <div className="hidden items-center gap-6 md:flex">
          <span>contacto@chequeatuslabs.bo</span>
          <span className="h-3 w-px bg-bone-100/20" />
          <span className="flex items-center gap-2">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent-400" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent-400" />
            </span>
            Plataforma activa
          </span>
        </div>
      </div>

      {/* Centerpiece */}
      <div className="relative z-10 mx-auto flex w-full max-w-container flex-1 flex-col items-center justify-center px-5 text-center md:px-8">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-bone-100/15 bg-bone-50/5 px-4 py-1.5 text-[0.65rem] uppercase tracking-[0.25em] text-bone-200 backdrop-blur md:text-[0.7rem]">
            <span className="h-1 w-1 rounded-full bg-accent-400" />
            Inteligencia clínica orientativa
          </p>
        </motion.div>

        <h1 className="font-display text-[clamp(2.5rem,8.5vw,7.5rem)] font-[450] leading-[0.95] tracking-tightest text-bone-50">
          <RevealLine delay={0.05}>Donde los números</RevealLine>
          <RevealLine delay={0.18} italic>
            encuentran sentido.
          </RevealLine>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.7 }}
          className="mt-10 max-w-xl text-balance text-base leading-relaxed text-bone-300 md:text-lg"
        >
          Sube tu análisis de laboratorio y recibe una interpretación clara, visual
          y respetuosa — antes de tu próxima consulta médica.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          className="mt-12 flex flex-col items-center gap-4 md:flex-row md:gap-3"
        >
          <Link
            href="/flow/upload"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-bone-50 px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-ink-900 shadow-[0_24px_80px_-20px_rgba(241,236,226,0.45)] transition hover:bg-bone-100 active:scale-[0.98]"
          >
            Empezar análisis · 50 Bs
            <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="#como-funciona"
            className="inline-flex items-center gap-2 rounded-full border border-bone-100/15 bg-bone-50/5 px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-bone-50 transition hover:border-bone-100/30 hover:bg-bone-50/10"
          >
            Ver cómo funciona
          </Link>
        </motion.div>
      </div>

      {/* Bottom corners (Hut 8 style descriptors) */}
      <div className="relative z-10 mx-auto grid w-full max-w-container gap-6 px-5 pb-10 md:grid-cols-12 md:px-8 md:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.2 }}
          className="md:col-span-5"
        >
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-bone-50">
            Plataforma de orientación clínica
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-bone-300">
            Chequea·labs interpreta análisis clínicos mediante inteligencia artificial calibrada
            en literatura médica, entregando orientación clara antes de tu consulta.
            No reemplaza el diagnóstico médico profesional.
          </p>
        </motion.div>

        <div className="md:col-span-2 md:flex md:items-end md:justify-center">
          <Link
            href="#manifesto"
            aria-label="Continuar"
            className="group inline-flex flex-col items-center gap-3 text-[0.7rem] uppercase tracking-[0.22em] text-bone-300 transition hover:text-bone-50"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full border border-bone-100/15 transition group-hover:border-bone-100/40">
              <MoveDown className="h-4 w-4" />
            </span>
            Continuar
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.4 }}
          className="md:col-span-5 md:text-right"
        >
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-bone-400">
            Versión 1.0 · Cochabamba
          </p>
          <p className="mt-3 text-xs leading-relaxed text-bone-400">
            Cumple Ley 3131 (Ejercicio Profesional Médico) y Art. 18 de la
            Constitución Política del Estado Plurinacional de Bolivia.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function RevealLine({
  children,
  delay = 0,
  italic = false,
}: {
  children: React.ReactNode;
  delay?: number;
  italic?: boolean;
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.0, delay, ease: [0.22, 1, 0.36, 1] }}
        className={italic ? "block italic text-bone-100" : "block"}
      >
        {children}
      </motion.span>
    </span>
  );
}

function BackdropOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="orb absolute -top-40 -left-40 h-[60vw] w-[60vw] max-h-[800px] max-w-[800px] animate-[float_18s_ease-in-out_infinite]" />
      <div className="orb absolute -bottom-32 right-[-10%] h-[55vw] w-[55vw] max-h-[700px] max-w-[700px] animate-[float_22s_ease-in-out_infinite_reverse]" />
      <div className="orb absolute top-1/3 left-1/2 h-[40vw] w-[40vw] -translate-x-1/2 max-h-[500px] max-w-[500px] opacity-60 animate-[float_28s_ease-in-out_infinite]" />
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, -20px) scale(1.06); }
        }
      `}</style>
    </div>
  );
}

function Cardiogram() {
  // Subtle ECG line drawing slowly across the hero
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-[58%] -z-10 h-32 w-full opacity-[0.18]"
      viewBox="0 0 1600 120"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="ecg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7FB3D5" stopOpacity="0" />
          <stop offset="30%" stopColor="#7FB3D5" stopOpacity="1" />
          <stop offset="70%" stopColor="#7FB3D5" stopOpacity="1" />
          <stop offset="100%" stopColor="#7FB3D5" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d="M0 60 L300 60 L320 60 L330 30 L345 90 L360 20 L375 80 L390 60 L600 60 L620 60 L640 60 L660 30 L675 100 L690 10 L705 90 L720 60 L1000 60 L1020 60 L1040 35 L1055 95 L1070 25 L1085 85 L1100 60 L1600 60"
        fill="none"
        stroke="url(#ecg)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity, repeatType: "loop", repeatDelay: 0.8 }}
      />
    </svg>
  );
}

function ParticleField() {
  // 36 deterministic-positioned particles to evoke molecular field
  const particles = Array.from({ length: 36 }).map((_, i) => {
    const seed = (i * 9301 + 49297) % 233280;
    const x = ((seed * 7) % 100);
    const y = ((seed * 13) % 100);
    const s = (((seed * 17) % 24) + 4) / 10; // 0.4–2.8
    const d = ((seed * 19) % 12) + 6;
    const delay = ((seed * 23) % 60) / 10;
    return { i, x, y, s, d, delay };
  });
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.i}
          className="absolute rounded-full bg-bone-50"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.s}px`,
            height: `${p.s}px`,
            opacity: 0.18 + (p.s % 1) * 0.4,
            animation: `twinkle ${p.d}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.1; transform: translateY(0); }
          50%      { opacity: 0.7; transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}
