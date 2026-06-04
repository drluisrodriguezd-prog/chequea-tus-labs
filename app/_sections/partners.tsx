"use client";

import { Reveal } from "@/components/reveal";

const PARTNERS = [
  "Lab. Beata María",
  "Centro Médico Belga",
  "ProSalud",
  "IGBJ",
  "Hospital Univalle",
  "Sanatorio Bolivia-Belga",
  "CEMES",
  "Clínica Los Olivos",
  "Bio Lab Cochabamba",
  "Instituto Gastro Andino",
];

const SPECIALISTS = [
  { name: "Dra. Carla Mendoza", spec: "Endocrinología", code: "E.01" },
  { name: "Dr. Rodrigo Fuentes", spec: "Cardiología", code: "C.04" },
  { name: "Dra. Lorena Aguilar", spec: "Hematología", code: "H.02" },
  { name: "Dr. Andrés Ríos", spec: "Nefrología", code: "N.03" },
  { name: "Dra. Paola Camacho", spec: "Hepatología", code: "G.06" },
];

export function Partners() {
  return (
    <section id="aliados" className="relative overflow-hidden border-t border-bone-100/10 bg-ink-800">
      <div className="mx-auto max-w-container px-5 py-28 md:px-8 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
              Red médica aliada
            </p>
            <p className="mt-3 font-mono text-xs text-bone-400">04 / 05</p>
            <h2 className="mt-10 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-[450] leading-[1.05] tracking-tightest text-bone-50">
              Médicos que <span className="italic">vemos contigo.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-bone-300">
              Si tu interpretación requiere consulta presencial, te conectamos
              con un especialista verificado en Cochabamba. Sin comisiones para ti.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-8">
            <div className="grid gap-4 md:grid-cols-2">
              {SPECIALISTS.map((s) => (
                <div
                  key={s.code}
                  className="group rounded-2xl border border-bone-100/10 bg-bone-50/[0.02] p-5 transition hover:border-bone-100/20 hover:bg-bone-50/[0.04]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[0.65rem] uppercase tracking-[0.2em] text-bone-400 tnum">
                        {s.code}
                      </p>
                      <h3 className="mt-2 font-display text-xl tracking-tighter2 text-bone-50">
                        {s.name}
                      </h3>
                      <p className="mt-1 text-sm text-bone-300">{s.spec}</p>
                    </div>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-bone-100/10 text-bone-300 transition group-hover:border-accent-400/40 group-hover:text-accent-400">
                      →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Marquee of partner laboratories */}
      <div className="border-t border-bone-100/10 py-10">
        <div className="mask-fade-x relative overflow-hidden">
          <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
            {[...PARTNERS, ...PARTNERS].map((p, i) => (
              <span
                key={i}
                className="font-display text-2xl tracking-tighter2 text-bone-200/40 md:text-3xl"
              >
                {p} <span className="mx-6 text-bone-100/10">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .mask-fade-x {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
    </section>
  );
}
