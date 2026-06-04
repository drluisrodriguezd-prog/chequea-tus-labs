import Link from "next/link";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-bone-100/10 bg-ink-900">
      <div className="mx-auto max-w-container px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone-300">
              Plataforma boliviana de orientación inteligente sobre análisis clínicos.
              No reemplaza el diagnóstico ni el tratamiento médico profesional.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-bone-400">
              Cochabamba · Bolivia
            </p>
          </div>

          <FooterCol
            label="Producto"
            links={[
              { href: "/#como-funciona", text: "Cómo funciona" },
              { href: "/#precios", text: "Precios" },
              { href: "/flow/upload", text: "Empezar análisis" },
              { href: "/#aliados", text: "Especialistas aliados" },
            ]}
          />
          <FooterCol
            label="Legal"
            links={[
              { href: "/#faq", text: "Preguntas frecuentes" },
              { href: "/flow/consent", text: "Consentimiento informado" },
              { href: "/legal/privacidad", text: "Privacidad de datos" },
              { href: "/legal/terminos", text: "Términos de servicio" },
            ]}
          />
          <FooterCol
            label="Contacto"
            links={[
              { href: "mailto:contacto@chequeatuslabs.bo", text: "contacto@chequeatuslabs.bo" },
              { href: "tel:+59170000000", text: "+591 70000000" },
              { href: "https://wa.me/59170000000", text: "WhatsApp" },
            ]}
          />
        </div>

        <div className="rule mt-16" />

        <div className="mt-8 flex flex-col gap-4 text-xs text-bone-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Chequea·labs · Todos los derechos reservados</p>
          <p className="font-mono uppercase tracking-[0.2em]">v1.0 — Cochabamba</p>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden">
        <p
          aria-hidden
          className="-mb-6 whitespace-nowrap text-center font-display text-[clamp(6rem,18vw,18rem)] leading-none tracking-tightest text-bone-100/[0.04]"
        >
          chequea&nbsp;tus&nbsp;labs
        </p>
      </div>
    </footer>
  );
}

function FooterCol({
  label,
  links,
}: {
  label: string;
  links: { href: string; text: string }[];
}) {
  return (
    <div className="md:col-span-2">
      <p className="text-xs uppercase tracking-[0.2em] text-bone-400">{label}</p>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-sm text-bone-200 transition hover:text-bone-50"
            >
              {l.text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
