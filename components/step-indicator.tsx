import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

const STEPS = [
  { id: 1, label: "Sube tu laboratorio" },
  { id: 2, label: "Consentimiento" },
  { id: 3, label: "Pago" },
  { id: 4, label: "Interpretación" },
  { id: 5, label: "Referencia" },
];

export function StepIndicator({ current }: { current: 1 | 2 | 3 | 4 | 5 }) {
  return (
    <div className="mx-auto w-full max-w-container px-5 pt-28 md:px-8 md:pt-32">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.7rem] uppercase tracking-[0.18em] text-bone-400 md:text-xs">
        {STEPS.map((s, idx) => {
          const done = s.id < current;
          const active = s.id === current;
          return (
            <li key={s.id} className="flex items-center gap-3">
              <span
                className={cn(
                  "grid h-6 w-6 place-items-center rounded-full border text-[10px] tnum transition",
                  done && "border-accent-400 bg-accent-400 text-ink-900",
                  active && "border-bone-50 text-bone-50",
                  !done && !active && "border-bone-100/15 text-bone-400"
                )}
              >
                {done ? <Check className="h-3 w-3" strokeWidth={3} /> : s.id}
              </span>
              <span className={cn(active ? "text-bone-50" : done ? "text-bone-200" : "text-bone-400")}>
                {s.label}
              </span>
              {idx < STEPS.length - 1 && (
                <span aria-hidden className="hidden h-px w-8 bg-bone-100/10 md:inline-block" />
              )}
            </li>
          );
        })}
      </ol>
      <div className="rule mt-8" />
    </div>
  );
}
