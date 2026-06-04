<div align="center">

# Chequea·labs

**Orientación inteligente sobre análisis de laboratorio — Cochabamba, Bolivia**

### [→ Ver demo en vivo](https://chequea-tus-labs.vercel.app/)

[![Live Demo](https://img.shields.io/badge/Demo-en_vivo-7FB3D5?style=for-the-badge&logo=vercel&logoColor=F1ECE2)](https://chequea-tus-labs.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-14.2-0A0B0E?style=for-the-badge&logo=next.js&logoColor=F1ECE2)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-0A0B0E?style=for-the-badge&logo=typescript&logoColor=F1ECE2)](https://www.typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3.4-0A0B0E?style=for-the-badge&logo=tailwindcss&logoColor=F1ECE2)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0A0B0E?style=for-the-badge&logo=framer&logoColor=F1ECE2)](https://www.framer.com/motion/)
[![License](https://img.shields.io/badge/Licencia-MIT-7FB3D5?style=for-the-badge)](#licencia)

</div>

---

## Sobre el proyecto

Chequea·labs es una plataforma boliviana de **orientación clínica** — no de diagnóstico — que interpreta análisis de laboratorio mediante inteligencia artificial calibrada en literatura médica. El usuario sube un PDF o foto de su laboratorio, describe sus síntomas, paga 50 Bs por QR y recibe en minutos una interpretación visual y accesible. Si los hallazgos lo ameritan, se le conecta con un especialista aliado en Cochabamba o se le orienta a urgencias.

> **Importante**: Este proyecto es una demostración técnica y de diseño. La interpretación que se muestra está **mockeada** con datos clínicos plausibles. No procesa análisis reales en su estado actual. Cumple con la **Ley 3131** (Ejercicio Profesional Médico) y el **Art. 18 y 21 de la CPE** del Estado Plurinacional de Bolivia.

---

## Stack

| Capa | Tecnología |
|------|------------|
| Framework | Next.js 14 (App Router) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS 3 con design tokens |
| Animaciones | Framer Motion |
| Gráficos | Recharts |
| Íconos | Lucide |
| QR | qrcode |

---

## Cómo correrlo

```bash
# Clonar
git clone https://github.com/drluisrodriguezd-prog/chequea-tus-labs.git
cd chequea-tus-labs

# Instalar dependencias
npm install

# Modo desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

```bash
# Build de producción
npm run build
npm run start
```

---

## Flujo del producto

El usuario atraviesa **5 pasos** secuenciales, cada uno como ruta independiente:

| Paso | Ruta | Descripción |
|------|------|-------------|
| 01 | `/flow/upload` | Sube laboratorio (PDF/imagen) + síntomas + datos básicos |
| 02 | `/flow/consent` | Consentimiento informado (5 cláusulas + firma) |
| 03 | `/flow/payment` | QR de pago — 50 Bs — con timer y simulador |
| 04 | `/flow/results` | Interpretación con score global, radar por sistema, 9 biomarcadores y recomendaciones |
| 05 | `/flow/referral` | Especialista aliado sugerido + alternativas + agenda |

Los datos del flujo se persisten en `sessionStorage` para evitar perder progreso entre pasos.

---

## Estructura del proyecto

```
chequea-tus-labs/
├── app/
│   ├── _sections/          # Secciones de la landing (hero, manifesto, pricing, faq…)
│   ├── flow/               # Flujo de producto (5 páginas + layout compartido)
│   ├── globals.css         # Tokens, grain, vignette, animaciones base
│   ├── layout.tsx          # Layout raíz + fuentes (Fraunces, Inter, JetBrains Mono)
│   └── page.tsx            # Landing
├── components/             # Nav, Footer, Logo, Reveal, StepIndicator, Button
├── lib/                    # Utilidades (cn helper)
├── public/
└── tailwind.config.ts      # Design tokens (paleta, tipografía, motion)
```

---

## Sistema de diseño

Construido con la skill **UI/UX Pro Max** sobre referencias editoriales (Hut 8, Phenomenon Studio). Filosofía: oscuro, cinematográfico, editorial, un único acento.

### Paleta

```
INK     #0A0B0E · #101218 · #161922 · #1E222D · #2A2F3D    (fondos)
BONE    #F7F4EE · #F1ECE2 · #E4DDCE · #C9C0AE · #9C9485    (textos warm-white)
ACCENT  #EDF4FB · #BAD2E8 · #7FB3D5 · #5C9AC2 · #3F7FA8    (azul acero)
OK      #86EFAC              (en rango)
WARN    #FCD34D              (atención)
DANGER  #FCA5A5              (crítico)
```

### Tipografía

| Rol | Fuente | Uso |
|-----|--------|-----|
| Display | Fraunces | Headlines editoriales, números grandes, énfasis itálico |
| Body | Inter | Texto general, UI, párrafos |
| Mono | JetBrains Mono | Etiquetas, IDs, código, números tabulares |

### Principios de motion

- Reveals con `cubic-bezier(0.22, 1, 0.36, 1)` — duraciones 600–1100 ms (editorial, no apresurado)
- Respeta `prefers-reduced-motion` en todo el sitio
- Solo se animan `transform` y `opacity` (zero layout shift)
- Stagger de 30–80 ms entre elementos de lista

---

## Marco legal aplicable

- **Ley 3131** — Ejercicio Profesional Médico del Estado Plurinacional de Bolivia
- **Constitución Política del Estado, Art. 18** — Derecho a la salud
- **Constitución Política del Estado, Art. 21** — Intimidad y datos personales
- **Código de Ética Médica** del Colegio Médico de Bolivia

El consentimiento informado en `/flow/consent` está redactado para cumplir explícitamente estos marcos. Tu firma queda registrada con marca de tiempo.

---

## Roadmap

Lo que sigue para llevar el proyecto a producción real:

- [ ] Integración con Claude API (parsing de PDF + interpretación clínica)
- [ ] Integración con pasarela de pago boliviana (Pagofácil, Tigo Money, QR Simple)
- [ ] Base de datos para historial de análisis (cifrado en reposo)
- [ ] Sistema de autenticación (email + OTP por SMS)
- [ ] Dashboard del médico aliado (recibir referencias)
- [ ] Versión bilingüe ES/EN
- [ ] Tests E2E (Playwright)
- [ ] Auditoría de seguridad y cumplimiento de datos médicos

---

## Disclaimer

Este software es una **demostración técnica**. No constituye dispositivo médico, no realiza diagnóstico ni reemplaza la consulta médica profesional. Cualquier decisión sobre la salud debe ser tomada por un profesional médico colegiado.

---

## Licencia

MIT © Luis Rodríguez · 2026

---

<div align="center">

**Cochabamba · Bolivia**

</div>
