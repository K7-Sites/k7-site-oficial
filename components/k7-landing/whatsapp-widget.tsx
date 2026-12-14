"use client";

import Image from "next/image";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { captureLeadAttribution, readLeadAttribution } from "@/lib/lead-attribution";
import { formatNationalPhone, isCompletePhone, isValidLeadPhone, phoneCountries } from "@/lib/phone-countries";
import type { Dict, Lang } from "./i18n";

/**
 * Botão flutuante do WhatsApp com "notificação" e mini-chat.
 * Registra o lead no CRM (mesma rota dos formulários da página) e leva à página de obrigado.
 * O telefone aceita outros países (ex.: Austrália) pelo seletor de DDI, com a máscara do país escolhido.
 */
export function WhatsappWidget({ t, lift, pagePath, lang }: { t: Dict["whats"]; lift: boolean; pagePath: string; lang: Lang }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const submissionId = useRef<string | null>(null);
  const [seen, setSeen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("BR");
  const [consent, setConsent] = useState(false);

  useEffect(() => { captureLeadAttribution(); }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onBackdrop = (event: MouseEvent) => { if (event.target === dialog) dialog.close(); };
    dialog.addEventListener("click", onBackdrop);
    return () => dialog.removeEventListener("click", onBackdrop);
  }, []);

  const countryInfo = phoneCountries.find(item => item.iso === country) ?? phoneCountries[0];
  const dial = countryInfo.dial;
  const isBrazil = country === "BR";
  // Brasil segue a máscara nacional já aceita pelo CRM; outros países vão como +DDI número formatado.
  const fullPhone = isBrazil ? phone : "+" + dial + " " + phone;
  const phoneOk = isCompletePhone(phone, countryInfo) && isValidLeadPhone(fullPhone);
  const valid = name.trim().length >= 2 && phoneOk && consent;

  const open = () => {
    setSeen(true);
    setError("");
    dialogRef.current?.showModal();
    trackEvent("click_whatsapp", { page_path: window.location.pathname, button_location: "floating" });
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    if (!phoneOk) { setError(t.errorPhone); return; }
    if (!consent) { setError(t.errorConsent); return; }
    if (!form.reportValidity()) return;
    setPending(true);
    setError("");
    submissionId.current ??= typeof crypto.randomUUID === "function" ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2);
    const values = new FormData(form);
    try {
      const response = await fetch("/api/leads/criacao-lp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: fullPhone,
          service: "outros",
          service_id: null,
          website: values.get("website"),
          submission_id: submissionId.current,
          page_path: window.location.pathname,
          project_type: "WhatsApp flutuante",
          project_message: "Lead do botão flutuante de WhatsApp da página " + pagePath + ". Telefone: " + fullPhone + (isBrazil ? "" : " (" + country + ")") + ".",
          ...readLeadAttribution(),
        }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(typeof body?.message === "string" ? body.message : t.errorGeneric);
      }
      trackEvent("form_contato_enviado", { page_path: window.location.pathname, form_placement: "lp-whatsapp-float" });
      submissionId.current = null;
      window.location.assign("/mensagem-recebida-com-sucesso?origem=" + encodeURIComponent(window.location.pathname));
    } catch (caught) {
      setError(caught instanceof Error && caught.message !== "Failed to fetch" ? caught.message : t.errorGeneric);
      setPending(false);
    }
  }

  return <>
    <button type="button" className={"lp3-wa-float" + (lift ? " is-lifted" : "")} onClick={open} aria-label={seen ? t.open : t.open + " (" + t.badge + ")"} aria-haspopup="dialog">
      <Image src="/whatsapp.svg" alt="" width={30} height={30} />
      {!seen && <span className="lp3-wa-badge" aria-hidden="true">1</span>}
    </button>

    <dialog ref={dialogRef} className="lp3-wa-dialog" aria-labelledby="lp3-wa-title">
      <div className="lp3-wa-card">
        <header>
          <span className="lp3-wa-avatar"><Image src="/kassio-kennedy/kassio-perfil-whatsapp.webp" alt={t.avatarAlt} width={48} height={48} /><i aria-hidden="true" /></span>
          <div><strong id="lp3-wa-title">{t.title}</strong><small><b>{t.status}</b> · {t.statusNote}</small></div>
          <button type="button" className="lp3-wa-close" onClick={() => dialogRef.current?.close()} aria-label={t.close}>×</button>
        </header>
        <form onSubmit={submit} noValidate>
          <label className="lp3-wa-field">
            <span className="lp3-sr">{t.name}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            <input name="name" type="text" required minLength={2} maxLength={255} autoComplete="name" placeholder={t.name} value={name} onChange={e => setName(e.currentTarget.value)} />
          </label>
          <div className="lp3-wa-phone">
            <label className="lp3-wa-country">
              <span className="lp3-sr">{t.country}</span>
              <select name="country" value={country} onChange={e => { setCountry(e.currentTarget.value); setPhone(""); setError(""); }}>
                {phoneCountries.map(item => <option key={item.iso} value={item.iso}>{item.iso} +{item.dial} · {lang === "en" ? item.en : item.pt}</option>)}
              </select>
              <span className="lp3-wa-dial" aria-hidden="true">{country} +{dial}</span>
            </label>
            <label className="lp3-wa-field">
              <span className="lp3-sr">{isBrazil ? t.phoneLabel : t.phoneIntl}</span>
              <input name="phone" type="tel" required inputMode="tel" autoComplete="tel-national" placeholder={countryInfo.example} maxLength={24} value={phone} onChange={e => setPhone(formatNationalPhone(e.currentTarget.value, countryInfo))} />
            </label>
          </div>
          <div className="lp3-wa-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <label className="lp3-wa-consent"><input type="checkbox" checked={consent} onChange={e => setConsent(e.currentTarget.checked)} required /><span>{t.consent}<a href="/politica-de-privacidade" target="_blank" rel="noopener noreferrer">{t.consentLink}</a>{t.consentEnd}</span></label>
          <button type="submit" className="lp3-wa-submit" disabled={!valid || pending}><Image src="/whatsapp.svg" alt="" width={18} height={18} />{pending ? t.sending : t.submit}</button>
          <p className="lp3-wa-error" role="status" aria-live="polite">{error}</p>
        </form>
      </div>
    </dialog>
  </>;
}
