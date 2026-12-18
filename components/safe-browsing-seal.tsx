// Selo "Google Site Seguro": faixa branca abaixo do rodapé, em todas as páginas,
// com link para o relatório público do Google Safe Browsing sobre o domínio.
const SAFE_BROWSING_URL = "https://transparencyreport.google.com/safe-browsing/search?url=k7sites.com.br&hl=pt_PT";

export function SafeBrowsingSeal() {
  return (
    <aside className="k7-safe-seal" aria-label="Verificação de segurança do site">
      <a
        className="k7-safe-seal-link"
        href={SAFE_BROWSING_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="Ver o status de segurança de k7sites.com.br no Google Safe Browsing"
      >
        <span className="k7-safe-seal-sr">Google Site Seguro: ver o status de segurança de k7sites.com.br no Google Safe Browsing (abre em nova aba)</span>
      </a>
    </aside>
  );
}
