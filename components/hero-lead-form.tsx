"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { captureLeadAttribution, readLeadAttribution } from "@/lib/lead-attribution";

export function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "").slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

type ServiceOption = { value: string; label: string; service_id: number | null };

/** Os nomes dos serviços vêm do CRM em português; no inglês usamos estes rótulos. */
const serviceLabelsEn: Record<string, string> = { "landing-page": "Landing page", site: "Website", sistema: "Custom system", outros: "Other service / I want a quote" };

type LeadFormCopy = {
  kicker: string;
  title: string;
  description: string;
  submitLabel: string;
};

const defaultCopy: LeadFormCopy = {
  kicker: "ORÇAMENTO PERSONALIZADO",
  title: "Vamos colocar seu projeto no ar?",
  description: "",
  submitLabel: "Quero meu orçamento",
};

const formText = {
  pt: { ariaQuick: "Orçamento rápido", aria: "Solicitar orçamento", name: "Seu nome", namePh: "Como podemos chamar você?", service: "Serviço desejado", servicePh: "Selecione o serviço", other: "Outro serviço / Quero um orçamento", servicesError: "Não foi possível carregar todos os serviços. Você pode selecionar “Outro serviço” ou ", retry: "tentar novamente", phone: "Seu WhatsApp", phoneTitle: "Informe seu WhatsApp com DDD", consentA: "Li a ", consentLink: "Política de Privacidade", consentB: " e estou ciente de que nome, WhatsApp e serviço serão usados para responder meu pedido. O envio não autoriza marketing.", sending: "Enviando...", privacy: "Seus dados serão usados apenas para entrarmos em contato sobre o seu pedido.", confirm: "Confirme a ciência sobre o uso dos dados.", connection: "Falha de conexão. Verifique sua internet e tente novamente." },
  en: { ariaQuick: "Quick quote", aria: "Request a quote", name: "Your name", namePh: "What should we call you?", service: "Service", servicePh: "Select a service", other: "Other service / I want a quote", servicesError: "We couldn't load all services. You can select “Other service” or ", retry: "try again", phone: "Your WhatsApp", phoneTitle: "Enter your WhatsApp with area code", consentA: "I have read the ", consentLink: "Privacy Policy", consentB: " and understand that my name, WhatsApp and service will be used to reply to my request. Sending does not authorize marketing.", sending: "Sending...", privacy: "Your data will only be used to contact you about your request.", confirm: "Please confirm you agree to the data use.", connection: "Connection failed. Check your internet and try again." },
};

export function HeroLeadForm({ placement = "hero", copy = defaultCopy, leadContext, locale = "pt" }: {
  placement?: "hero" | "contact" | "modal" | "lp-contact" | "lp-modal" | "lp-capture";
  copy?: LeadFormCopy;
  leadContext?: { slug: string; product: string; niche: string };
  locale?: "pt" | "en";
}) {
  const tx = formText[locale];
  const [pending, setPending] = useState(false);
  const [services, setServices] = useState<ServiceOption[]>([]);
  const [servicesError, setServicesError] = useState(false);
  const [retryServices, setRetryServices] = useState(0);
  useEffect(() => {
    captureLeadAttribution();
    let active = true;
    fetch("/api/services").then(async response => {
      if (!response.ok) throw new Error("Serviços indisponíveis");
      const data = await response.json();
      if (!Array.isArray(data.services) || data.services.length === 0) throw new Error("Catálogo vazio");
      if (active) { setServices(data.services); setServicesError(false); }
    }).catch(() => { if (active) setServicesError(true); });
    return () => { active = false; };
  }, [retryServices]);
  const [feedback, setFeedback] = useState("");
  const [success, setSuccess] = useState(false);
  const sending = useRef(false);
  const submissionId = useRef<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    sending.current = true;
    setPending(true);
    setSuccess(false);
    setFeedback("");
    submissionId.current ??= (typeof crypto.randomUUID === "function" ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, character => { const value = Math.floor(Math.random() * 16); return (character === "x" ? value : (value & 3) | 8).toString(16); }));
    const values = new FormData(form);
    if (values.get("privacy_acknowledgement") !== "yes") { sending.current = false; setPending(false); setFeedback(tx.confirm); return; }
    try {
      const response = await fetch(placement.startsWith("lp-") ? "/api/leads/criacao-lp" : "/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.get("name"),
          phone: values.get("phone"),
          service: values.get("service"),
          service_id: services.find(item => item.value === values.get("service"))?.service_id ?? null,
          website: values.get("website"),
          submission_id: submissionId.current,
          page_path: window.location.pathname,
          ...(leadContext ? { project_type: `${leadContext.product} para ${leadContext.niche}`, project_message: `Origem do lead: /${leadContext.slug} | Produto: ${leadContext.product} | Nicho: ${leadContext.niche}` } : {}),
          ...(placement === "lp-capture" ? {
            project_type: "Captação Instagram",
            project_message: "Formulário da página Captação Instagram (/solicitar-orcamento).",
          } : {}),
          ...readLeadAttribution(),
        }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(typeof body?.message === "string" ? body.message : "Não foi possível enviar o contato. Tente novamente.");
      }
      // Give GA4 a chance to dispatch the successful-lead event before navigation.
      // Analytics is optional: never delay the CRM confirmation indefinitely or
      // bypass the visitor's cookie choice.
      const analyticsReady = typeof window.gtag === "function";
      if (analyticsReady) {
        await new Promise<void>((resolve) => {
          let completed = false;
          const finish = () => {
            if (completed) return;
            completed = true;
            window.clearTimeout(timeout);
            resolve();
          };
          const timeout = window.setTimeout(finish, 800);
          window.gtag?.("event", "form_contato_enviado", {
            page_path: window.location.pathname,
            project_type: String(values.get("service") ?? ""),
            form_placement: placement,
            event_callback: finish,
            event_timeout: 700,
          });
        });
      }
      setSuccess(true);
      submissionId.current = null;
      // Leva a página de origem para o botão "Voltar" devolver o visitante a ela.
      window.location.assign("/mensagem-recebida-com-sucesso?origem=" + encodeURIComponent(window.location.pathname));
    } catch (error) {
      setFeedback(error instanceof Error && error.message !== "Failed to fetch" ? error.message : tx.connection);
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <div className="k7-lead-card">
      <div className="k7-lead-card-heading">
        <span className="k7-lead-kicker"><span className="k7-lead-dot" /> {copy.kicker}</span>
        <h2>{copy.title}</h2>
        {copy.description && <p>{copy.description}</p>}
      </div>
      <form className="k7-lead-form" onSubmit={submit} aria-label={placement === "hero" ? tx.ariaQuick : tx.aria}>
        <label htmlFor={placement + "-lead-name"}>{tx.name}
          <input id={placement + "-lead-name"} name="name" type="text" required minLength={2} maxLength={255} autoComplete="name" placeholder={tx.namePh} />
        </label>
        <label htmlFor={placement + "-lead-service"}>{tx.service}
          <select
            id={placement + "-lead-service"}
            name="service"
            required
            defaultValue={leadContext ? "outros" : ""}
            onChange={(event) => {
              trackEvent("select_service", {
                page_path: window.location.pathname,
                service: event.currentTarget.value,
                form_placement: placement,
              });
            }}
          >
            <option value="" disabled>{tx.servicePh}</option>
            {leadContext && !services.some(item => item.value === "outros") && <option value="outros">{locale === "en" ? tx.other : leadContext.product + " para " + leadContext.niche}</option>}
            {services.map(({value, label}) => <option key={value} value={value}>{locale === "en" ? serviceLabelsEn[value] ?? label : label}</option>)}
            {servicesError && <option value="outros">{tx.other}</option>}
          </select>
          {servicesError && <span role="status">{tx.servicesError}<button type="button" className="k7-service-retry" onClick={() => { setServicesError(false); setRetryServices(value => value + 1); }}>{tx.retry}</button>.</span>}
        </label>
        <label htmlFor={placement + "-lead-phone"}>{tx.phone}
          <input id={placement + "-lead-phone"} name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="(11) 99999-9999" pattern="[(][0-9]{2}[)] [0-9]{4,5}-[0-9]{4}" title={tx.phoneTitle} maxLength={15} onChange={(event) => { event.currentTarget.value = formatPhone(event.currentTarget.value); }} />
        </label>
        <div className="k7-lead-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <label className="k7-privacy-consent"><input type="checkbox" name="privacy_acknowledgement" value="yes" required /><span className="k7-privacy-consent-text">{tx.consentA}<a href="/politica-de-privacidade" target="_blank" rel="noopener noreferrer">{tx.consentLink}</a>{tx.consentB}</span></label>
        <button type="submit" className="k7-lead-submit" disabled={pending}>{pending ? tx.sending : copy.submitLabel} <Image src="/whatsapp.svg" alt="" width={20} height={20} aria-hidden="true" className="k7-lead-whatsapp-icon" /></button>
        <p className="k7-lead-privacy">{tx.privacy}</p>
        <p className={success ? "k7-lead-feedback is-success" : "k7-lead-feedback"} role="status" aria-live="polite">{feedback}</p>
      </form>
    </div>
  );
}
