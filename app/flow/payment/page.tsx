"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import QRCode from "qrcode";
import { ArrowLeft, ArrowRight, Check, Clock, Copy, ShieldCheck } from "lucide-react";
import { StepIndicator } from "@/components/step-indicator";
import { Reveal } from "@/components/reveal";
import { motion, AnimatePresence } from "framer-motion";

const ORDER_ID = "CL-" + Math.floor(100000 + Math.random() * 900000).toString();
const AMOUNT_BS = 50;

const BANKS = ["BCP", "Banco Unión", "Mercantil Santa Cruz", "BNB", "FIE", "Tigo Money", "Banco Sol"];

export default function PaymentPage() {
  const router = useRouter();
  const [qr, setQr] = useState<string>("");
  const [status, setStatus] = useState<"waiting" | "verifying" | "confirmed">("waiting");
  const [seconds, setSeconds] = useState(180);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const payload = `bolqr://pago?orden=${ORDER_ID}&monto=${AMOUNT_BS}&moneda=BOB&beneficiario=Chequea%20Labs%20SRL`;
    QRCode.toDataURL(payload, {
      width: 360,
      margin: 1,
      color: { dark: "#0A0B0E", light: "#F1ECE2" },
    }).then(setQr);
  }, []);

  useEffect(() => {
    if (status !== "waiting") return;
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [seconds, status]);

  const onSimulate = () => {
    setStatus("verifying");
    setTimeout(() => {
      setStatus("confirmed");
      sessionStorage.setItem(
        "ctl:payment",
        JSON.stringify({ orderId: ORDER_ID, amount: AMOUNT_BS, paidAt: new Date().toISOString() })
      );
      setTimeout(() => router.push("/flow/results"), 1400);
    }, 1800);
  };

  const copyOrder = async () => {
    await navigator.clipboard.writeText(ORDER_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const mm = Math.floor(seconds / 60).toString().padStart(2, "0");
  const ss = (seconds % 60).toString().padStart(2, "0");

  return (
    <>
      <StepIndicator current={3} />
      <div className="mx-auto max-w-container px-5 pb-24 pt-12 md:px-8 md:pb-32 md:pt-16">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-400">
              Paso 03 / 05
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,4rem)] font-[450] leading-[1.02] tracking-tightest text-bone-50">
              Pago por <span className="italic">QR.</span>
            </h1>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone-300">
              Escanea el código con la app de tu banco o billetera. El cobro es
              único y no se renueva.
            </p>

            <dl className="mt-10 space-y-4 rounded-2xl border border-bone-100/10 bg-bone-50/[0.02] p-6 text-sm">
              <Row label="Concepto" value="Interpretación de laboratorio" />
              <Row label="Orden">
                <span className="flex items-center gap-2">
                  <code className="font-mono text-bone-50 tnum">{ORDER_ID}</code>
                  <button
                    onClick={copyOrder}
                    aria-label="Copiar orden"
                    className="grid h-7 w-7 place-items-center rounded-full border border-bone-100/15 text-bone-300 transition hover:border-bone-100/30 hover:text-bone-50"
                  >
                    {copied ? <Check className="h-3 w-3 text-accent-400" /> : <Copy className="h-3 w-3" />}
                  </button>
                </span>
              </Row>
              <Row label="Monto">
                <span className="font-display text-2xl text-bone-50 tnum">
                  {AMOUNT_BS} <span className="text-base text-bone-300">Bs</span>
                </span>
              </Row>
              <Row label="Vigencia">
                <span className="flex items-center gap-2 text-bone-200 tnum">
                  <Clock className="h-3.5 w-3.5" /> {mm}:{ss}
                </span>
              </Row>
            </dl>

            <div className="mt-8 rounded-2xl border border-bone-100/10 bg-bone-50/[0.02] p-5 text-xs leading-relaxed text-bone-300">
              <ShieldCheck className="mb-3 h-4 w-4 text-accent-400" strokeWidth={1.5} />
              Transacción procesada por proveedor PCI-DSS. No guardamos datos bancarios
              en nuestros servidores.
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-bone-100/15 bg-gradient-to-br from-bone-50/[0.04] to-bone-50/[0.01] p-8 md:p-12">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-400/15 blur-3xl" />

              <AnimatePresence mode="wait">
                {status === "waiting" && (
                  <motion.div
                    key="waiting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative flex flex-col items-center"
                  >
                    <p className="text-[0.7rem] uppercase tracking-[0.22em] text-bone-300">
                      Escanea para pagar
                    </p>
                    <div className="mt-6 rounded-3xl bg-bone-50 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
                      {qr ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={qr} alt="Código QR de pago" className="h-72 w-72" />
                      ) : (
                        <div className="grid h-72 w-72 place-items-center text-ink-900 text-sm">
                          Generando QR…
                        </div>
                      )}
                    </div>
                    <p className="mt-6 max-w-xs text-balance text-center text-xs text-bone-400">
                      Compatible con
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                      {BANKS.map((b) => (
                        <span
                          key={b}
                          className="rounded-full border border-bone-100/10 bg-bone-50/[0.03] px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-bone-300"
                        >
                          {b}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={onSimulate}
                      className="mt-10 inline-flex items-center gap-2 rounded-full border border-bone-100/20 bg-bone-50/5 px-6 py-3 text-xs uppercase tracking-[0.18em] text-bone-100 transition hover:border-bone-100/40 hover:bg-bone-50/10"
                    >
                      Simular pago confirmado
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <p className="mt-3 text-[0.65rem] text-bone-500/70">
                      Modo demostración · en producción se verifica automáticamente
                    </p>
                  </motion.div>
                )}

                {status === "verifying" && (
                  <motion.div
                    key="verifying"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative flex flex-col items-center py-12 text-center"
                  >
                    <div className="relative h-20 w-20">
                      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent-400/40" />
                      <span className="absolute inset-2 rounded-full border border-accent-400" />
                      <span className="absolute inset-0 grid place-items-center">
                        <Clock className="h-6 w-6 text-accent-400" strokeWidth={1.5} />
                      </span>
                    </div>
                    <p className="mt-8 font-display text-3xl tracking-tighter2 text-bone-50">
                      Verificando pago…
                    </p>
                    <p className="mt-3 text-sm text-bone-300">
                      Conectando con la entidad bancaria. Esto toma unos segundos.
                    </p>
                  </motion.div>
                )}

                {status === "confirmed" && (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative flex flex-col items-center py-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 180, damping: 14 }}
                      className="grid h-20 w-20 place-items-center rounded-full bg-accent-400 text-ink-900"
                    >
                      <Check className="h-8 w-8" strokeWidth={3} />
                    </motion.div>
                    <p className="mt-8 font-display text-4xl tracking-tighter2 text-bone-50">
                      Pago confirmado
                    </p>
                    <p className="mt-3 text-sm text-bone-300">
                      Llevándote a tu interpretación…
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-bone-100/10 pt-8 md:flex-row md:items-center">
            <button
              onClick={() => router.push("/flow/consent")}
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-bone-300 transition hover:text-bone-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al consentimiento
            </button>
          </div>
        </Reveal>
      </div>
    </>
  );
}

function Row({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-6">
      <dt className="text-xs uppercase tracking-[0.18em] text-bone-400">{label}</dt>
      <dd>{children ?? <span className="text-bone-100">{value}</span>}</dd>
    </div>
  );
}
