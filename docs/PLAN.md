# PLAN.md — Spec de Implementação Khroma LP (Elephant Mode)

**Projeto:** `c:\apps\khroma-LP`  
**Metodologia:** Elephant-Goldfish Model (EGM) + `ste-dev` v3.4.1 + `Modern-SEO-Web-Architect`  
**Status:** **FASE 1 REFINADA PÓS-GOLDFISH (12 achados corrigidos — pronto para revalidação Goldfish antes de gerar código)**  
**Nota de Template:** `C:\apps\agent-os\specs\TEMPLATE-spec.md` inacessível por permissão no sandbox; adotada estrutura equivalente validada pela `ste-dev` v3.4.1 (`C:\Users\ronal\.gemini\config\skills\ste-dev\`).

---

## 1. Resumo Arquitetural & Premissas Verificadas

- **Trilha / Perfil:** Trilha L (Landing Page) / Perfil E (`Next.js App Router SSG` + `TypeScript strict` + `pnpm` + `Zod` + `Vitest`). **Proibido** `output: 'export'` em `next.config.ts` porque a Server Action requer runtime Node/Vercel ativo.
- **Contrato Real de Integração (verificado em `c:\apps\khroma`):**
  - Endpoint: `POST ${KHROMA_CRM_URL}/api/leads/ingest` (`src/app/api/leads/ingest/route.ts`).
  - Mapeamento de segredo: `LP: KHROMA_LEAD_INGESTION_SECRET === CRM: LEAD_INGESTION_SECRET`, enviado no header `x-khroma-lead-secret` (nunca exposto no cliente, R-31). Comportamento **fail-closed** na LP caso `KHROMA_CRM_URL` ou `KHROMA_LEAD_INGESTION_SECRET` estejam ausentes.
  - Payload Zod (`src/modules/leads/types.ts` do CRM): `{ name, email, phone, origin: "LANDING_EXTERNAL", message? }`. Na LP, exigir `phone` com mínimo de **10 dígitos numéricos** (após remover máscara) e DDD brasileiro válido para alinhar com `lead-phone-rules.ts` do CRM e evitar `UNROUTED` silencioso.
  - Repasse de IP: `submit-lead-action.ts` extrai o IP via `headers()` do Next.js e repassa `x-forwarded-for` ao CRM.
  - Resposta esperada: `202 Accepted` `{ success: true, data: { leadId, status, ddd }, message }`. *(Atenção ESLint `id-denylist`: nunca declarar variável/parâmetro/propriedade local chamada `data` ou identificadores de 1 letra ao desserializar a resposta).*
- **Regras Modern SEO:** Critical-First `<head>`, HTML bruto compacto (< 2 MB, meta < 150 KB), zero Base64, SSR/SSG-First, zero `div soup`, `@graph` JSON-LD único sem erros/avisos, `robots.txt` Preset 1, `llms.txt` na raiz, `<table>` semântica para comparativos, respostas AEO de 40–50 palavras e blocos AIO (*Principais Pontos*).
- **Regras STE-DEV R-03 (um arquivo, um papel):** nenhum arquivo criado pode exceder seu teto de linhas nem complexidade ciclomática (`≤ 15` produção, `≤ 6` testes lineares).

---

## 2. Inventário Completo de Arquivos Previstos & Limites R-03

> **Regra de Divisão Prévia:** arquivos de conteúdo (`src/content/*.ts`) e JSON-LD (`src/modules/seo/*.ts`) serão particionados por domínio/rota para respeitar `≤ 100` linhas sem recorrer a `ste-exception`.

### Fatia 1 — Fundação, Lint Gate, Tokens & Páginas Legais
| Arquivo Previsto | Papel Único | Tipo R-03 | Limite Máx. (Linhas) |
| :--- | :--- | :--- | :---: |
| `package.json` | Dependências (`next`, `react`, `zod`, `vitest`, `eslint`, `typescript`) e scripts `pnpm` | Config | N/A |
| `tsconfig.json` | TypeScript `strict: true`, path alias `@/*` | Config | N/A |
| `next.config.ts` | Headers de segurança (CSP sem `unsafe-eval`, HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy`) e imagens (**sem** `output: 'export'`) | Config | 100 |
| `eslint.config.mjs` | Cópia direta de `ste-dev/assets/eslint.config.mjs` com `{ ignores: ['.next/**', 'node_modules/**', 'coverage/**'] }` no topo (gate `max-lines`, `complexity`, `id-denylist`, `no-alert`) | Config | N/A |
| `vitest.config.ts` | Configuração Vitest com ambiente Node/jsdom | Config | 100 |
| `.env.example` | Nomes de variáveis sem segredos (`KHROMA_CRM_URL`, `KHROMA_LEAD_INGESTION_SECRET`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`) | Config | N/A |
| `scripts/verificar.ps1` | Gate local: `rtk tsc`, `rtk lint`, `rtk test`, `rtk build` | Script | 100 |
| `src/lib/site-config.ts` | Fonte única da URL canônica (`https://khroma.com.br`), nome da marca e links legais | Lib | 100 |
| `src/styles/tokens.css` | Tokens CSS semânticos provisórios + `font-smoothing: antialiased` + `prefers-reduced-motion` | Estilo | 100 |
| `src/design-system/Section.tsx` | Primitiva semântica `<section>` com espaçamento por tokens | Componente | 100 |
| `src/design-system/Container.tsx` | Primitiva de largura máxima e respiro lateral | Componente | 100 |
| `src/design-system/ActionLink.tsx` | Link `<a>` / `<Link>` estilizado como CTA primário/secundário (Progressive Enhancement) | Componente | 100 |
| `src/design-system/index.ts` | Barrel mínimo do Design System (apenas re-exports) | Facade (`index.ts`) | **15** |
| `src/app/layout.tsx` | `RootLayout`: `lang="pt-BR"`, fontes locais `next/font`, skip link, `<head>` critical-first | App Layout | 100 |
| `src/app/globals.css` | Import de Tailwind + `tokens.css` | Estilo | 100 |
| `src/modules/landing/components/SiteHeader.tsx` | `<header>` + `<nav>` com links semânticos reais `<a href>` | Componente | 100 |
| `src/modules/landing/components/SiteFooter.tsx` | `<footer>` com links legais, navegação e aviso `[PENDENTE_DADOS_REAIS]` | Componente | 100 |
| `src/app/privacidade/page.tsx` | Política de Privacidade LGPD (`noindex, follow`, `PENDENTE_VALIDACAO_JURIDICA`) | Page | 100 |
| `src/app/termos/page.tsx` | Termos de Uso (`noindex, follow`, `PENDENTE_VALIDACAO_JURIDICA`) | Page | 100 |

### Fatia 2 — Vertical Principal: Hero B2B + Key Takeaways + Lead Integrado ao CRM + JSON-LD Base
| Arquivo Previsto | Papel Único | Tipo R-03 | Limite Máx. (Linhas) |
| :--- | :--- | :--- | :---: |
| `src/content/hero-b2b-content.ts` | Copy tipada do Hero B2B e Principais Pontos (AIO) | Content | 100 |
| `src/modules/lead/domain/lead-schema-rules.ts` | Schema Zod compartilhado (`name`, `email`, `phone` $\ge 10$ dígitos com DDD, `profile`, `notes`, `lgpdAccepted`, honeypot) | Domínio (`*-rules.ts`) | **60** |
| `src/modules/lead/domain/lead-payload-rules.ts` | Função pura que monta o payload para `/api/leads/ingest` (`origin: 'LANDING_EXTERNAL'`, prefixo de perfil) | Domínio (`*-rules.ts`) | **60** |
| `src/modules/lead/server/rate-limiter.ts` | Limitador em memória por IP ($\le 5$ req/min) para v1/instância única (migrar para Redis/WAF em multi-instância) | Server | 100 |
| `src/modules/lead/server/crm-ingest-client.ts` | Cliente HTTP server-side: checagem fail-closed de env vars, `fetch` com `AbortSignal.timeout(5_000)`, retry 3x, repasse `x-forwarded-for` e log seguro (`correlationId`) | Server | 100 |
| `src/modules/lead/server/submit-lead-action.ts` | Orquestrador fino da Server Action: parse Zod → honeypot → rate limit → `crm-ingest-client` | Server Action (`*-action.ts`) | **80** |
| `src/modules/lead/hooks/use-lead-form.ts` | Hook de estado (`idle \| loading \| error \| success`) e controle de submissão | Hook (`hooks/*.ts`) | 100 |
| `src/modules/lead/components/LeadForm.tsx` | Formulário acessível (`htmlFor`, `aria-busy`, `role="alert"`, checkbox LGPD não pré-marcado, micro-CTA) | Componente | 100 |
| `src/modules/lead/components/LeadFormFields.tsx` | Campos de entrada isolados para manter `LeadForm.tsx` abaixo de 100 linhas | Componente | 100 |
| `src/modules/landing/components/HeroSection.tsx` | Hero semântico com `<h1>` único, CTA primário, CTA secundário e micro-cópia | Componente | 100 |
| `src/modules/landing/components/KeyTakeawaysSection.tsx` | Bloco visual "Principais Pontos" (AIO) no topo da página | Componente | 100 |
| `src/modules/seo/metadata-builder.ts` | Construtor de `Metadata` Next.js (`title`, `description`, `canonical`, Open Graph, Twitter) | SEO | 100 |
| `src/modules/seo/graph-base-entities.ts` | Exporta nó completo `Organization` (`@type`, `@id`, `name`, `url`, `areaServed`) compartilhado entre `/` e `/para-clientes` | SEO | 100 |
| `src/modules/seo/graph-b2b-builder.ts` | Construtor `@graph` JSON-LD da rota `/` (`Organization`, `WebSite`, `SoftwareApplication`, `DefinedTermSet`, `FAQPage`) | SEO | 100 |
| `src/modules/seo/JsonLdScript.tsx` | Renderizador de `<script type="application/ld+json">` único no topo do documento | Componente | 100 |
| `src/modules/lead/domain/lead-schema-rules.test.ts` | Testes unitários lineares do schema Zod (inclusive telefone $<10$ dígitos) e `lead-payload-rules` | Teste Unitário | **20–50** (teto 120) |
| `src/modules/lead/server/crm-ingest-client.test.ts` | Testes de integração lineares do cliente HTTP: fail-closed sem env, timeout/retry, repasse `x-forwarded-for`, sucesso `202` | Teste Integração | **40–80** (teto 120) |
| `src/modules/lead/server/submit-lead-action.test.ts` | Testes de integração lineares da Server Action: payload inválido, honeypot, rate limit (6º envio) e delegação | Teste Integração | **40–80** (teto 120) |
| `src/modules/lead/hooks/use-lead-form.test.ts` | Testes unitários lineares da máquina de estado `idle → loading → error/success` | Teste Unitário | **20–50** (teto 120) |

### Fatia 3 — Conteúdo Completo Modern SEO, Rota `/para-clientes` & Governança de Crawlers
| Arquivo Previsto | Papel Único | Tipo R-03 | Limite Máx. (Linhas) |
| :--- | :--- | :--- | :---: |
| `src/content/pillars-b2b-content.ts` | Copy dos 4 pilares B2B + tabela comparativa (`<table>`) | Content | 100 |
| `src/content/how-it-works-b2b-content.ts` | Copy de "Como Funciona" (resposta AEO 40–50 palavras + 4 etapas) e bloco E-E-A-T | Content | 100 |
| `src/content/faq-b2b-content.ts` | 5 perguntas/respostas B2B (fonte única para UI + `FAQPage`) | Content | 100 |
| `src/content/consumer-hero-content.ts` | Copy do Hero, Key Takeaways e Como Funciona de `/para-clientes` | Content | 100 |
| `src/content/consumer-faq-table-content.ts` | Copy da tabela comparativa (`<table>`) e 4 FAQs (40–50 palavras) de `/para-clientes` | Content | 100 |
| `src/modules/seo/graph-consumer-builder.ts` | Construtor `@graph` JSON-LD de `/para-clientes` (inclui `Organization` completo de `graph-base-entities.ts` + `WebPage` + `Service` + `FAQPage`) | SEO | 100 |
| `src/modules/landing/components/ValuePillarsSection.tsx` | Grid semântico `<article>` com pilares GEO e Entity Signals | Componente | 100 |
| `src/modules/landing/components/ComparisonTableSection.tsx` | Matriz comparativa em `<table>` semântica com `<thead>`/`<th>` | Componente | 100 |
| `src/modules/landing/components/HowItWorksSection.tsx` | Bloco AEO (pergunta `<h2>` + resposta 40–50 palavras) + fluxo em etapas | Componente | 100 |
| `src/modules/landing/components/TrustAuthoritySection.tsx` | Bloco E-E-A-T (isolamento de mídia no CRM, AES-256-GCM, auditoria, LGPD) | Componente | 100 |
| `src/modules/landing/components/FaqSection.tsx` | Lista semântica `<dl>` / `<details>` acessível das FAQs | Componente | 100 |
| `src/app/page.tsx` | Composição pura das seções da rota `/` (zero lógica) | Page | 100 |
| `src/app/para-clientes/page.tsx` | Composição pura das seções da rota `/para-clientes` (zero lógica) | Page | 100 |
| `src/app/robots.ts` | Geração de `robots.txt` Preset 1 (`disallow: '/api/'` também em `Googlebot` e `Bingbot`, `crawlDelay` 5 em `Bingbot` e 10 em `SemrushBot`, libera buscas IA + assets e bloqueia parasitas) | Route Metadata | 100 |
| `src/app/sitemap.ts` | Geração de `sitemap.xml` com `/` e `/para-clientes` alinhados ao domínio canônico | Route Metadata | 100 |
| `public/llms.txt` | Manifesto Markdown da Khroma na raiz do domínio | Estático | N/A |
| `public/BingSiteAuth.xml` | Placeholder documentado para verificação Bing Webmaster | Estático | N/A |
| `public/assets/og-image.webp` | Imagem Open Graph `1200×630` otimizada (sem Base64) | Mídia | N/A |
| `src/modules/seo/seo-graphs.test.ts` | Testes unitários lineares validando `@graph`, `@id` único, ausência de `Review` fictício e sincronia FAQ | Teste Unitário | **20–50** (teto 120) |

---

## 3. Critérios de Aceite da Execução (Fase 3 pós-Goldfish)

1. `rtk tsc` sem erros (`strict: true`).
2. `rtk lint` verde com a configuração canônica da `ste-dev` (`max-lines`, `complexity`, `id-denylist`, `no-alert`, `no-restricted-syntax` em testes) e **zero** `eslint-disable`, `@ts-ignore` ou `ste-exception` não aprovados.
3. `rtk test` 100% verde com testes lineares.
4. `rtk build` gerando SSG estático para `/`, `/para-clientes`, `/privacidade`, `/termos`, `/robots.txt` e `/sitemap.xml`.
5. Auto-auditoria Modern SEO dos 5 pilares preenchida (0 erros/avisos Schema.org, HTML < 2 MB, zero Base64, WCAG AA, `robots.txt` Preset 1).

---

## 4. Checklist Obrigatório para Revisão Cega Goldfish (Fase 2)

Antes de passar para a Fase 3 (código), o revisor Goldfish deve responder às 6 perguntas abaixo com veredito `PASS` ou `REVISE`:

1. **Premissas Implícitas:** O plano assume algum endpoint, campo Zod, header de autenticação ou variável que não foi verificado em `c:\apps\khroma`?
2. **Breaking Changes:** A LP introduz alguma alteração em `c:\apps\khroma` ou conflita com `POST /api/leads/ingest`?
3. **Injeção de Padrões:** A stack (Perfil E Next.js SSG + `pnpm` + tokens CSS + Server Action) e o vocabulário (`glossario.md`) respeitam `ste-dev` e `Modern-SEO-Web-Architect`?
4. **Economia de Tokens:** O fluxo de verificação usa `rtk tsc`, `rtk lint`, `rtk test` e `rtk build`?
5. **Limites de Tamanho e Complexidade:** Algum arquivo listado na §2 ultrapassa o limite R-03 do seu tipo ou concentra responsabilidades múltiplas? Algum teste prevê condicionais/laços manuais?
6. **Bypass de Lint:** Existe alguma diretiva `eslint-disable`, `@ts-ignore`, `@ts-expect-error` ou `ste-exception` prevista sem aprovação registrada?
