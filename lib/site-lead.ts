import { NextRequest, NextResponse } from "next/server";
import { isValidLeadPhone } from "@/lib/phone-countries";

export async function submitSiteLead(request: NextRequest, origin?: "criacao-LP") {
  const token = process.env.K7_GESTAO_LEAD_TOKEN;
  const endpoint = process.env.K7_GESTAO_LEAD_ENDPOINT;

  if (!token || !endpoint) {
    return NextResponse.json({ message: "Integração indisponível." }, { status: 503 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Dados inválidos." }, { status: 400 });
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ message: "Dados inválidos." }, { status: 400 });
  }
  const data = payload as Record<string, unknown>;
  // Honeypot: quietly accept spam without forwarding it to the CRM.
  if (typeof data.website === "string" && data.website.trim() !== "") {
    return NextResponse.json({ message: "Contato recebido." }, { status: 200 });
  }
  const services = ["landing-page", "site", "sistema", "outros"];
  if (typeof data.name !== "string" || data.name.trim().length < 2 || data.name.length > 255 ||
      typeof data.phone !== "string" || data.phone.length > 25 || !isValidLeadPhone(data.phone) ||
      !services.includes(String(data.service)) ||
      (data.service !== "outros" && (!Number.isSafeInteger(data.service_id) || Number(data.service_id) <= 0)) || typeof data.submission_id !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.submission_id)) {
    return NextResponse.json({ message: "Confira os campos informados." }, { status: 422 });
  }

  const utmFields = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
  if (utmFields.some(field => data[field] !== undefined && (typeof data[field] !== "string" || (data[field] as string).length > 255))) {
    return NextResponse.json({ message: "Parâmetros da campanha inválidos." }, { status: 422 });
  }

  if (origin && (["project_type", "project_goal", "project_message"] as const).some((field) => data[field] !== undefined && (typeof data[field] !== "string" || (data[field] as string).length > (field === "project_message" ? 3000 : 120)))) {
    return NextResponse.json({ message: "Confira os detalhes do projeto." }, { status: 422 });
  }

  // Página onde o formulário foi enviado. Vai junto da mensagem do lead porque o
  // CRM ainda não tem campo próprio para isso; não interfere nas UTMs/campanha.
  const pagePath = typeof data.page_path === "string" && /^\/[^\s?#]{0,254}$/.test(data.page_path) ? data.page_path : null;
  const originalMessage = typeof data.project_message === "string" ? data.project_message : "";
  const projectMessage = pagePath ? ("Página de origem: " + pagePath + (originalMessage ? " | " + originalMessage : "")).slice(0, 3000) : originalMessage;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: data.name.trim(), phone: data.phone, service: data.service, service_id: data.service_id, submission_id: data.submission_id, website: "", ...Object.fromEntries(utmFields.filter(field => typeof data[field] === "string").map(field => [field, data[field]])), ...(origin ? { origin, ...(typeof data.project_type === "string" ? { project_type: data.project_type } : {}), ...(typeof data.project_goal === "string" ? { project_goal: data.project_goal } : {}) } : {}), ...((origin || pagePath) && projectMessage ? { project_message: projectMessage } : {}) }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      return NextResponse.json({ message: "Não foi possível registrar o contato." }, { status: response.status === 422 ? 422 : 502 });
    }
    return NextResponse.json({ message: "Contato recebido." }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Serviço temporariamente indisponível." }, { status: 502 });
  }
}
