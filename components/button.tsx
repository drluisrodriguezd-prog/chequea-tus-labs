import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "outline";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-medium uppercase tracking-[0.16em] transition disabled:cursor-not-allowed disabled:opacity-40";

const variants: Record<Variant, string> = {
  primary:
    "bg-bone-50 text-ink-900 hover:bg-bone-100 active:scale-[0.98] shadow-[0_18px_60px_-20px_rgba(241,236,226,0.4)]",
  outline:
    "border border-bone-100/20 bg-bone-50/5 text-bone-50 hover:border-bone-100/40 hover:bg-bone-50/10",
  ghost: "text-bone-200 hover:text-bone-50",
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  icon = "arrow-right",
  className,
  ...rest
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  icon?: "arrow-right" | "arrow-up-right" | "none";
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const IconCmp =
    icon === "arrow-right" ? ArrowRight : icon === "arrow-up-right" ? ArrowUpRight : null;

  const content = (
    <>
      {children}
      {IconCmp && (
        <IconCmp className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cn(base, variants[variant], className)}>
        {content}
      </Link>
    );
  }

  return (
    <button className={cn(base, variants[variant], className)} {...rest}>
      {content}
    </button>
  );
}
