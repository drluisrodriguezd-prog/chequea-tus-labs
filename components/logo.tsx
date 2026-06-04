import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <LogoMark className="h-8 w-8 text-bone-100" />
      <span className="font-display text-[1.15rem] leading-none tracking-tightest text-bone-100">
        Chequea<span className="text-accent-400">·</span>labs
        <sup className="ml-0.5 font-sans text-[0.5rem] tracking-normal text-bone-300">®</sup>
      </span>
    </div>
  );
}

export function LogoMark({ className }: { className?: string }) {
  // Monogram: radial pulse — inspired by editorial sunburst marks (Hut 8) but health-coded.
  // 24 rays of varying length suggesting a heartbeat fanned around an aperture.
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 360) / 24;
          // Vary length to evoke a heartbeat trace around a circle
          const lens = [10, 6, 8, 5, 9, 7, 11, 6, 8, 4, 9, 7, 10, 6, 8, 5, 9, 7, 11, 6, 8, 4, 9, 7];
          const len = lens[i];
          const inner = 14;
          const outer = inner + len;
          const rad = (angle * Math.PI) / 180;
          const x1 = 32 + Math.cos(rad) * inner;
          const y1 = 32 + Math.sin(rad) * inner;
          const x2 = 32 + Math.cos(rad) * outer;
          const y2 = 32 + Math.sin(rad) * outer;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>
      <circle cx="32" cy="32" r="3" fill="currentColor" />
    </svg>
  );
}
