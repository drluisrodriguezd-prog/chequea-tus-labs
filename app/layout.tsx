import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chequea tus labs — Interpretación inteligente de análisis clínicos · Cochabamba, Bolivia",
  description:
    "Sube tu laboratorio y recibe una interpretación clara y orientativa en minutos. Servicio de orientación, no reemplaza el diagnóstico médico.",
  metadataBase: new URL("https://chequeatuslabs.bo"),
  openGraph: {
    title: "Chequea tus labs — Tus análisis, explicados",
    description: "Orientación inteligente sobre tus laboratorios. Cochabamba, Bolivia.",
    locale: "es_BO",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-BO" className={`${fraunces.variable} ${inter.variable} ${mono.variable}`}>
      <body className="min-h-dvh bg-ink-900 text-bone-100 font-sans antialiased grain">
        {children}
      </body>
    </html>
  );
}
