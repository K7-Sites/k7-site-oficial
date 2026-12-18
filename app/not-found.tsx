import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada | K7 Sites",
  description: "A página que você procurou não existe ou mudou de endereço.",
  robots: { index: false, follow: true },
};

const links = [
  { href: "/", label: "Página inicial" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/criacao-de-landing-pages", label: "Criação de landing pages" },
  { href: "/criacao-de-sites-na-zona-norte", label: "Sites na Zona Norte de SP" },
  { href: "/solicitar-orcamento", label: "Solicitar orçamento" },
];

export default function NotFound() {
  return (
    <main className="k7-legal-page">
      <Link className="k7-legal-back" href="/">← Voltar ao site</Link>
      <p className="k7-legal-eyebrow">ERRO 404</p>
      <h1 className="k7-title-fade">Página <span>não encontrada</span></h1>
      <p className="k7-legal-lead">O endereço que você acessou não existe ou mudou de lugar. Veja abaixo os caminhos mais procurados.</p>
      <article className="k7-legal-content">
        <ul>{links.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
      </article>
    </main>
  );
}
