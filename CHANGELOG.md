# Changelog

## Copy de conversão e cards de serviços — 2026-12-03

- homepage com copy reescrita para conversão (dor, solução, prova e chamada única), sem alterar métricas, preços, avaliações ou contatos;
- seção `#servicos` com sete cards sem preço: landing pages, sites institucionais, sites one page, SEO, sistemas sob medida, hospedagem (com backups e monitoramento) e manutenção sob contrato, cada um com benefícios e botão "Solicitar orçamento";
- todos os botões de orçamento da homepage abrem o formulário em modal, que envia o lead ao CRM K7 Gestão; o formulário não foi alterado;
- avaliações do Google e galeria de projetos preservadas;
- FAQ com respostas sobre hospedagem, sistemas e manutenção.

## Atualização geral — 2026-09-06

- documentação principal atualizada para a arquitetura Next.js/Vercel atual;
- rota `/criacao-de-landing-pages/` documentada em todos os guias principais;
- novo `ARQUITETURA.md` com visão técnica do projeto;
- comandos `typecheck` e `check` adicionados ao `package.json`;
- `.env.example` alinhado ao Google Tag Manager realmente utilizado;
- headers básicos de segurança adicionados ao `next.config.ts`;
- estrutura legada identificada como não pertencente ao runtime principal;
- fluxo recomendado de branch, validação, Pull Request e preview da Vercel documentado.

### Observação sobre dependências legadas

Dependências e arquivos herdados de Vinext, Vite, Cloudflare, Wrangler, OpenAI Sites e Drizzle não foram removidos nesta atualização porque uma remoção segura exige regenerar `pnpm-lock.yaml` e executar a suíte `pnpm check` em um ambiente com Node.js/pnpm. A limpeza deve ser feita em uma alteração dedicada para não deixar o lockfile inconsistente.
