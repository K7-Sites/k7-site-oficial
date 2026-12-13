// Países disponíveis no seletor de telefone dos formulários de lead.
// O Brasil usa a máscara nacional; os demais são enviados no formato internacional (+DDI número).

export type PhoneCountry = { iso: string; dial: string; pt: string; en: string };

export const phoneCountries: PhoneCountry[] = [
  { iso: "BR", dial: "55", pt: "Brasil", en: "Brazil" },
  { iso: "AU", dial: "61", pt: "Austrália", en: "Australia" },
  { iso: "PT", dial: "351", pt: "Portugal", en: "Portugal" },
  { iso: "US", dial: "1", pt: "Estados Unidos", en: "United States" },
  { iso: "CA", dial: "1", pt: "Canadá", en: "Canada" },
  { iso: "GB", dial: "44", pt: "Reino Unido", en: "United Kingdom" },
  { iso: "IE", dial: "353", pt: "Irlanda", en: "Ireland" },
  { iso: "NZ", dial: "64", pt: "Nova Zelândia", en: "New Zealand" },
  { iso: "ES", dial: "34", pt: "Espanha", en: "Spain" },
  { iso: "IT", dial: "39", pt: "Itália", en: "Italy" },
  { iso: "DE", dial: "49", pt: "Alemanha", en: "Germany" },
  { iso: "FR", dial: "33", pt: "França", en: "France" },
  { iso: "CH", dial: "41", pt: "Suíça", en: "Switzerland" },
  { iso: "JP", dial: "81", pt: "Japão", en: "Japan" },
  { iso: "AR", dial: "54", pt: "Argentina", en: "Argentina" },
  { iso: "CL", dial: "56", pt: "Chile", en: "Chile" },
  { iso: "PY", dial: "595", pt: "Paraguai", en: "Paraguay" },
  { iso: "UY", dial: "598", pt: "Uruguai", en: "Uruguay" },
  { iso: "MX", dial: "52", pt: "México", en: "Mexico" },
];

/** Telefone brasileiro (com ou sem 55) ou internacional no formato +DDI número (8 a 15 dígitos no total). */
export function isValidLeadPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (phone.trim().startsWith("+") && !digits.startsWith("55")) return /^[1-9][0-9]{7,14}$/.test(digits);
  return /^(?:55)?[1-9][0-9]{9,10}$/.test(digits);
}
