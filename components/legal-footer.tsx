"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { pages as nichePages } from "@/lib/niche-pages";

// A home e as páginas no layout de landing page (components/k7-landing) têm rodapé próprio, bilíngue.
const ownFooterPaths = new Set(["", "/mensagem-recebida-com-sucesso", "/criacao-de-landing-pages", "/criacao-de-sites-na-zona-norte", ...nichePages.map(([slug]) => "/" + slug)]);

export function LegalFooter() {
  const pathname = usePathname();
  const footerRef = useRef<HTMLElement>(null);
  const [reveal, setReveal] = useState(false);

  // Efeito "reveal": o footer fica fixo por baixo e o conteúdo rola por cima.
  // Só é ativado quando o footer cabe inteiro na tela, para nunca esconder conteúdo em telas baixas.
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const update = () => setReveal(footer.offsetHeight <= window.innerHeight - 24);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(footer);
    window.addEventListener("resize", update);
    return () => { observer.disconnect(); window.removeEventListener("resize", update); };
  }, [pathname]);

  const path = pathname?.replace(/\/$/, "");
  if (path !== undefined && ownFooterPaths.has(path)) return null;

  return (
    <footer ref={footerRef} className="k7-legal-footer" data-reveal={reveal ? "on" : undefined} aria-label="Rodapé da K7 Sites">
      <div className="k7-legal-footer-inner">
        <div className="k7-legal-footer-brand">
          <a href="/" aria-label="K7 Sites — página inicial"><Image src="/k7-preloader-logo.png" alt="K7 Sites" width={104} height={108} /></a>
          <p>Criação de sites e landing pages com atendimento 100% online.</p>
        </div>
        <nav aria-label="Navegação e informações legais">
          <a href="/#servicos">Serviços</a>
          <a href="/#projetos">Projetos</a>
          <a href="/#processo">Processo</a>
          <a href="/#sobre">Sobre</a>
          <a href="/criacao-de-sites-na-zona-norte">Sites na Zona Norte de SP</a>
          <a href="/politica-de-privacidade">Política de Privacidade</a>
          <a href="/termos-de-servico">Termos de Serviço</a>
          <a href="/politica-de-reembolso">Reembolso e Cancelamento</a>
          <button type="button" className="k7-legal-consent-link" onClick={() => window.dispatchEvent(new Event("k7:reopen-consent"))}>Rever consentimento</button>
        </nav>
      </div>
      <div className="k7-footer-bottom"><span>© {new Date().getFullYear()} K7 Sites. Todos os direitos reservados.</span><span>Design e desenvolvimento: K7 Sites</span><a href="/">Voltar ao início ↑</a></div>
    </footer>
  );
}
