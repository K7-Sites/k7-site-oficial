// Países disponíveis no seletor de telefone dos formulários de lead.
// Cada país tem a sua máscara nacional (formato do celular), sem biblioteca externa para não pesar o bundle.
// O Brasil usa a máscara nacional já aceita pelo CRM; os demais são enviados como +DDI número.

/**
 * mask: "#" é um dígito; o resto é pontuação inserida enquanto a pessoa digita.
 * example: número de exemplo (celular) mostrado no placeholder.
 * lengths: quantidades de dígitos nacionais aceitas (sem o DDI e sem o 0 de tronco).
 * trunk0: o país usa 0 antes do número nacional (ex.: 0412 na Austrália), que é removido.
 */
export type PhoneCountry = { iso: string; dial: string; pt: string; en: string; mask: string; example: string; lengths: number[]; trunk0?: boolean };

export const phoneCountries: PhoneCountry[] = [
  { iso: "BR", dial: "55", pt: "Brasil", en: "Brazil", mask: "(##) #####-####", example: "(11) 99999-9999", lengths: [10, 11] },
  { iso: "AU", dial: "61", pt: "Austrália", en: "Australia", mask: "### ### ###", example: "412 345 678", lengths: [9], trunk0: true },
  { iso: "PT", dial: "351", pt: "Portugal", en: "Portugal", mask: "### ### ###", example: "912 345 678", lengths: [9] },
  { iso: "US", dial: "1", pt: "Estados Unidos", en: "United States", mask: "(###) ###-####", example: "(201) 555-0123", lengths: [10] },
  { iso: "CA", dial: "1", pt: "Canadá", en: "Canada", mask: "(###) ###-####", example: "(506) 234-5678", lengths: [10] },
  { iso: "GB", dial: "44", pt: "Reino Unido", en: "United Kingdom", mask: "#### ######", example: "7400 123456", lengths: [10], trunk0: true },
  { iso: "IE", dial: "353", pt: "Irlanda", en: "Ireland", mask: "## ### ####", example: "85 012 3456", lengths: [9], trunk0: true },
  { iso: "NZ", dial: "64", pt: "Nova Zelândia", en: "New Zealand", mask: "## ### #####", example: "21 123 4567", lengths: [8, 9, 10], trunk0: true },
  { iso: "ES", dial: "34", pt: "Espanha", en: "Spain", mask: "### ## ## ##", example: "612 34 56 78", lengths: [9] },
  { iso: "IT", dial: "39", pt: "Itália", en: "Italy", mask: "### ### ####", example: "312 345 6789", lengths: [9, 10, 11] },
  { iso: "DE", dial: "49", pt: "Alemanha", en: "Germany", mask: "#### ########", example: "1512 3456789", lengths: [10, 11, 12], trunk0: true },
  { iso: "FR", dial: "33", pt: "França", en: "France", mask: "# ## ## ## ##", example: "6 12 34 56 78", lengths: [9], trunk0: true },
  { iso: "CH", dial: "41", pt: "Suíça", en: "Switzerland", mask: "## ### ## ##", example: "78 123 45 67", lengths: [9], trunk0: true },
  { iso: "JP", dial: "81", pt: "Japão", en: "Japan", mask: "## #### ####", example: "90 1234 5678", lengths: [10], trunk0: true },
  { iso: "AR", dial: "54", pt: "Argentina", en: "Argentina", mask: "# ## ####-####", example: "9 11 2345-6789", lengths: [10, 11], trunk0: true },
  { iso: "CL", dial: "56", pt: "Chile", en: "Chile", mask: "# #### ####", example: "9 6123 4567", lengths: [9] },
  { iso: "PY", dial: "595", pt: "Paraguai", en: "Paraguay", mask: "### ### ###", example: "961 456 789", lengths: [9], trunk0: true },
  { iso: "UY", dial: "598", pt: "Uruguai", en: "Uruguay", mask: "## ### ###", example: "94 231 234", lengths: [8], trunk0: true },
  { iso: "MX", dial: "52", pt: "México", en: "Mexico", mask: "## #### ####", example: "55 1234 5678", lengths: [10] },
];

/** Dígitos nacionais digitados, sem 0 de tronco e sem o DDI colado por engano (ex.: +61 0412 345 678). */
export function nationalDigits(value: string, country: PhoneCountry) {
  let digits = value.replace(/\D/g, "");
  const max = Math.max(...country.lengths);
  if (digits.length > max && digits.startsWith(country.dial)) digits = digits.slice(country.dial.length);
  if (country.trunk0) digits = digits.replace(/^0/, "");
  return digits.slice(0, max);
}

/** Aplica a máscara do país enquanto a pessoa digita. O Brasil alterna entre fixo (8) e celular (9 dígitos). */
export function formatNationalPhone(value: string, country: PhoneCountry) {
  const digits = nationalDigits(value, country);
  if (country.iso === "BR") {
    if (digits.length <= 2) return digits ? "(" + digits : "";
    if (digits.length <= 6) return "(" + digits.slice(0, 2) + ") " + digits.slice(2);
    if (digits.length <= 10) return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 6) + "-" + digits.slice(6);
    return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 7) + "-" + digits.slice(7);
  }
  let out = "";
  let i = 0;
  for (const char of country.mask) {
    if (i >= digits.length) break;
    if (char === "#") out += digits[i++];
    else out += char;
  }
  // Números mais longos que a máscara (ex.: Alemanha, Itália) seguem sem pontuação extra.
  return out + digits.slice(i);
}

export function isCompletePhone(value: string, country: PhoneCountry) {
  return country.lengths.includes(nationalDigits(value, country).length);
}

/** Telefone brasileiro (com ou sem 55) ou internacional no formato +DDI número (8 a 15 dígitos no total). */
export function isValidLeadPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (phone.trim().startsWith("+") && !digits.startsWith("55")) return /^[1-9][0-9]{7,14}$/.test(digits);
  return /^(?:55)?[1-9][0-9]{9,10}$/.test(digits);
}
