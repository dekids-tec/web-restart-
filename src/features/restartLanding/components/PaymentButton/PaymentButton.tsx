"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import styles from "./PaymentButton.module.css";

const account = [
  { label: "Banco", value: "BanBajío" },
  { label: "Titular", value: "DEKIDS MEXICO SAPI DE CV" },
  { label: "CLABE", value: "030180900035182501" },
];

export function PaymentButton({ variant = "red", label = "Inscríbete ahora", plan }: { variant?: "red" | "dark"; label?: string; plan?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [step, setStep] = useState<"options" | "transfer">("options");
  const [name, setName] = useState("");
  const [copied, setCopied] = useState("");

  function close() {
    dialogRef.current?.close();
  }

  function open() {
    setStep("options");
    setCopied("");
    dialogRef.current?.showModal();
  }

  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
    } catch {
      setCopied("error");
    }
  }

  function sendReceipt(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = `Hola, equipo Dekids. Soy ${name.trim()} y quiero confirmar mi inscripción a RESTART+ por transferencia.${plan ? ` Plan seleccionado: ${plan}.` : ""} Les comparto mi comprobante de pago.`;
    window.open(`https://wa.me/525635641413?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <button type="button" className={`${styles.cta} ${styles[variant]}`} onClick={open}>{label}</button>
      <dialog ref={dialogRef} className={styles.dialog} aria-labelledby={titleId} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div className={styles.panel}>
          <button type="button" className={styles.close} onClick={close} aria-label="Cerrar opciones de pago">×</button>
          {step === "options" ? (
            <>
              <p className={styles.eyebrow}>RESTART+ BY DEKIDS</p>
              <h2 id={titleId}>Elige cómo pagar.</h2>
              {plan && <p className={styles.intro}><strong>Plan seleccionado:</strong> {plan}</p>}
              <p className={styles.intro}>Consulta la inversión y los planes disponibles antes de realizar tu pago.</p>
              <button type="button" className={styles.option} disabled>
                <strong>Paga con tarjeta</strong><span>El enlace de Mercado Pago estará disponible próximamente.</span>
              </button>
              <button type="button" className={styles.option} onClick={() => setStep("transfer")}>
                <strong>Paga con transferencia</strong><span>Consulta los datos y confirma por WhatsApp.</span><span aria-hidden="true">→</span>
              </button>
            </>
          ) : (
            <>
              <button type="button" className={styles.back} onClick={() => setStep("options")}>← Volver a opciones</button>
              <p className={styles.eyebrow}>TRANSFERENCIA SPEI</p>
              <h2 id={titleId}>Confirma tu inscripción.</h2>
              {plan && <p className={styles.intro}><strong>Plan seleccionado:</strong> {plan}</p>}
              <p className={styles.intro}>Escribe tu nombre y utiliza los datos para realizar tu transferencia.</p>
              <form onSubmit={sendReceipt}>
                <label className={styles.label} htmlFor={`${titleId}-name`}>Nombre de quien participa</label>
                <input id={`${titleId}-name`} className={styles.input} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
                <dl className={styles.account}>
                  {[...account, { label: "Concepto", value: `${name.trim() || "Tu nombre"} + RESTART+` }].map(({ label, value }) => (
                    <div key={label}><dt>{label}</dt><dd><span>{value}</span><button type="button" onClick={() => copy(label, value)} aria-label={`Copiar ${label}`}>{copied === label ? "Copiado" : "Copiar"}</button></dd></div>
                  ))}
                </dl>
                {copied === "error" && <p className={styles.note} role="status">No fue posible copiar. Puedes seleccionar el dato y copiarlo manualmente.</p>}
                <p className={styles.note}>Al continuar, se abrirá WhatsApp. Adjunta ahí tu comprobante para confirmar tu inscripción.</p>
                <button type="submit" className={styles.submit}>Enviar comprobante por WhatsApp</button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
