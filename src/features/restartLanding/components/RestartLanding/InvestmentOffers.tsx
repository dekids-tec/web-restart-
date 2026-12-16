"use client";

import { useRef, useState } from "react";
import styles from "./InvestmentOffers.module.css";

type Payment = "card" | "monthly" | "cash";
const total = 59988;
const money = (value: number) => `$${value.toLocaleString("es-MX")}`;

export function InvestmentOffers() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [payment, setPayment] = useState<Payment | null>(null);
  const [advance, setAdvance] = useState(0);
  const [custom, setCustom] = useState(false);
  const monthly = (total - advance) / 12;
  function open(mode: Payment | null) { setPayment(mode); setAdvance(0); setCustom(false); dialog.current?.showModal(); }
  function close() { dialog.current?.close(); }
  const descriptions: Record<Payment, string> = { card: "12 meses sin intereses con tarjeta de crédito", monthly: "12 pagos mensuales automáticos con tarjeta de débito o crédito", cash: "pago de contado por transferencia bancaria" };
  const message = payment ? `Hola, equipo Dekids! Me interesa inscribirme a RESTART+.\n\nPrecio especial hasta el 22 de diciembre.\nModalidad: ${descriptions[payment]}.${payment === "cash" ? `\nPago único: ${money(49999)} MXN.\nInversión total: ${money(49999)} MXN.` : `${advance ? `\nAnticipo: ${money(advance)} MXN (transferencia bancaria).\nSaldo restante: ${money(total - advance)} MXN.` : ""}\n12 pagos de ${money(monthly)} MXN.\nInversión total: ${money(total)} MXN.`}\n\nMe ayudan a continuar con mi inscripción?` : "";
  return <>
    <article className={styles.offer} aria-label="Precio del programa">
      <h3>Precio especial hasta el 22 de diciembre</h3>
      <p className={styles.old}>$6,499 al mes</p>
      <p className={styles.price}><strong>$4,999</strong> <span>al mes</span></p>
      <p className={styles.saving}>Ahorra $18,000 frente al precio regular</p>
      <p className={styles.free}>Sin costo de inscripción</p>
      <p className={styles.total}>12 pagos mensuales · Inversión total: <strong>$59,988</strong></p>
      <button type="button" className={styles.enroll} onClick={() => open(null)}>Inscribirme</button>
      <button type="button" className={styles.cashLink} onClick={() => open("cash")}>También puedes ahorrar si pagas de contado.</button>
      <div className={styles.future}><strong>Próximos precios de inscripción</strong><div className={styles.timeline}><p><span>23 dic – 11 ene</span><b>$5,499 al mes</b></p><p><span>Desde el 12 de enero</span><b>$6,499 al mes</b></p></div></div>
    </article>
    <p className={styles.footnote}>Precios en pesos mexicanos. Nuestro equipo te acompaña en el proceso de inscripción.</p>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="payment-title" onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div className={styles.panel}>
        <button type="button" className={styles.close} onClick={close} aria-label="Cerrar">×</button>
        <h2 id="payment-title">Elige cómo pagar</h2>
        <p className={styles.intro}>Elige la alternativa que mejor se adapte a ti. Precio especial hasta el 22 de diciembre.</p>
        <button type="button" className={styles.customToggle} aria-expanded={custom} onClick={() => setCustom(!custom)}>Personaliza tu forma de pago <span>{custom ? "−" : "+"}</span></button>
        {custom && <div className={styles.custom}><p>¿Cuánto te gustaría aportar inicialmente?</p><fieldset><legend>Anticipo voluntario</legend><div className={styles.advances}>{[0,6000,12000,18000].map(value => <label key={value} className={advance === value ? styles.active : ""}><input type="radio" name="advance" checked={advance === value} onChange={() => { setAdvance(value); setPayment(null); }} />{money(value)}</label>)}</div></fieldset><div className={styles.calculation}><span>Tu mensualidad sería de</span><strong>{money(monthly)} al mes</strong><span>durante 12 meses</span></div><p>Pago inicial <strong>{money(advance)}</strong></p><p>Inversión total <strong>{money(total)}</strong></p><small>Tu anticipo es voluntario y reduce el saldo del programa. Se realiza por transferencia y aplica a las modalidades de 12 pagos.</small></div>}
        <fieldset className={styles.methods}><legend>Modalidades de pago</legend>{([
          ["card", "12 meses sin intereses", "Con tarjeta de crédito."], ["monthly", "12 pagos mensuales automáticos", "Con tarjeta de débito o crédito."], ["cash", "Pago de contado", "Transferencia bancaria."]
        ] as const).map(([value, title, description]) => <label key={value} className={`${styles.method} ${payment === value ? styles.selected : ""}`}><input type="radio" name="payment" checked={payment === value} onChange={() => setPayment(value)} /><span><strong>{title}</strong><small>{description}</small>{value === "cash" && <em>Ahorra $9,989 adicionales</em>}</span><span className={styles.amount}><b>{money(value === "cash" ? 49999 : monthly)}</b><small>{value === "cash" ? "pago único" : "al mes"}</small></span></label>)}</fieldset>
        {advance > 0 && payment !== "cash" && <div className={styles.summary}><p>Anticipo por transferencia <strong>{money(advance)}</strong></p><p>Saldo para 12 mensualidades <strong>{money(total-advance)}</strong></p></div>}
        <div className={styles.summary}><p>{payment === "cash" ? "Pago único" : "Inversión total"}<strong>{money(payment === "cash" ? 49999 : total)}</strong></p></div>
        {payment ? <a className={styles.whatsapp} href={`https://wa.me/525635641413?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">Continuar por WhatsApp</a> : <button type="button" className={styles.whatsapp} disabled>Continuar por WhatsApp</button>}
        <button type="button" className={styles.back} onClick={close}>Volver</button>
        <p className={styles.note}>Te conectaremos con el equipo Dekids para confirmar tu inscripción y recibir las indicaciones de pago. No se realiza ningún cargo aquí.</p>
      </div>
    </dialog>
  </>;
}
