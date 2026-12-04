# Manutenção do site K7

## Checklist antes de alterar

- leia `AGENTS.md`;
- consulte `ARQUITETURA.md`;
- confirme a rota afetada;
- preserve preços, contatos, avaliações, métricas e identidade visual quando não fizerem parte do pedido;
- evite dependências novas para alterações que podem ser resolvidas com a stack existente.

## Checklist técnico

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
```

Ou:

```bash
pnpm check
```

## Checklist visual

Validar pelo menos:

- desktop;
- tablet;
- celular;
- navegação por teclado;
- menu mobile;
- CTAs de WhatsApp;
- galerias e sliders;
- formulário;
- `prefers-reduced-motion`.

## Checklist de SEO

- title e description coerentes;
- canonical correto;
- somente um `h1` principal por página;
- hierarquia de headings;
- `alt` das imagens;
- JSON-LD compatível com o conteúdo visível;
- sitemap contendo todas as rotas públicas indexáveis;
- robots sem bloquear páginas comerciais.

## Checklist de publicação

1. trabalhar em branch separada;
2. revisar diff;
3. executar `pnpm check`;
4. abrir Pull Request;
5. revisar preview da Vercel;
6. testar `/` e `/criacao-de-landing-pages/`;
7. fazer merge após aprovação;
8. validar domínio oficial após o deploy.

## Dependências legadas

A estrutura herdada da fase inicial com Vinext/OpenAI Sites (Vite, Cloudflare, Wrangler e Drizzle) foi removida em 3 de dezembro de 2026. O projeto usa somente o Next.js padrão.
