"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/reveal";

const FAQ = [
  {
    q: "¿Reemplaza esto a un médico?",
    a: "No. Chequea·labs es una plataforma de orientación. Te ayuda a entender tus resultados antes de tu consulta, pero no constituye diagnóstico ni prescribe tratamientos. Cualquier decisión clínica debe ser tomada por un médico colegiado, conforme a la Ley 3131 de Ejercicio Profesional Médico de Bolivia.",
  },
  {
    q: "¿Qué tipos de análisis aceptan?",
    a: "Aceptamos PDFs e imágenes de laboratorios clínicos: hemogramas, perfil lipídico, hepático, renal, glicemia, tiroideos, electrolitos, marcadores tumorales básicos, urianálisis y muchos más. Si tu análisis es muy específico (genético, inmunológico avanzado), te lo indicamos antes del pago.",
  },
  {
    q: "¿Cómo protegen mis datos?",
    a: "Tus análisis se procesan cifrados y se eliminan automáticamente a los 30 días salvo que pidas conservarlos. Cumplimos con el Art. 21 de la Constitución Política del Estado boliviano sobre intimidad y datos personales. Nunca vendemos datos.",
  },
  {
    q: "¿Y si la IA detecta algo grave?",
    a: "Mostramos una alerta clara con instrucciones inmediatas (acudir a urgencias, llamar a un especialista) y te conectamos por WhatsApp con nuestro equipo de soporte clínico. La plataforma está calibrada para nunca minimizar señales de alarma.",
  },
  {
    q: "¿Por qué cobran 50 Bs?",
    a: "El precio cubre el cómputo de IA, la revisión humana de casos críticos por nuestro consejo médico, el soporte por WhatsApp durante 7 días y el mantenimiento de la plataforma. Es un precio único: no hay suscripción ni renovación automática.",
  },
  {
    q: "¿Funciona fuera de Cochabamba?",
    a: "La interpretación funciona en todo Bolivia. La red de especialistas aliados para referencia presencial está actualmente en Cochabamba; para otras ciudades te orientamos por teleconsulta o te referimos a tu sistema de salud local.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative border-t border-bone-100/10 bg-ink-800">
      <div className="mx-auto max-w-container px-5 py-28 md:px-8 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
              Preguntas frecuentes
            </p>
            <h2 className="mt-10 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-[450] leading-[1.05] tracking-tightest text-bone-50">
              Lo que <span className="italic">debes saber.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone-300">
              Si tienes una pregunta que no respondemos aquí, escríbenos a{" "}
              <a href="mailto:contacto@chequeatuslabs.bo" className="text-bone-50 underline underline-offset-4">
                contacto@chequeatuslabs.bo
              </a>
              .
            </p>
          </Reveal>

          <ul className="md:col-span-8">
            {FAQ.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <FaqItem q={f.q} a={f.a} />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="border-b border-bone-100/10">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-7 text-left transition"
      >
        <span className="font-display text-xl tracking-tighter2 text-bone-50 md:text-2xl">
          {q}
        </span>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-bone-100/15 text-bone-200 transition group-hover:border-accent-400/40">
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 pr-12 text-sm leading-relaxed text-bone-300 md:text-base">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
