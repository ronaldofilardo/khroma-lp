# KHROMA LP — Registro de Decisões e Escopo (STE-DEV)

**Versão:** 2.0  
**Data:** 2026-12-16  
**Fluxo:** A — Criar do Zero  
**Trilha:** L — Site/Landing Page (sem login, sem banco próprio, sem RBAC/RLS)  
**Perfil de Stack:** E — Next.js App Router SSG + TypeScript `strict` + Server Action para ingestão de leads  
**Fonte de Verdade STE-DEV:** `ste-dev` v3.4.1 (`C:\Users\ronal\.gemini\config\skills\ste-dev\`)

---

## 1. Brief Consolidado (Fase 0)

Landing Page oficial da **KHROMA & Co.**, desenvolvida em repositório separado (`c:\apps\khroma-LP`) do CRM autenticado (`c:\apps\khroma`, Trilha S), organizada sob a arquitetura institucional de **4 frentes** (`KHROMA & Co.`, `KHROMA ONE`, `KHROMA Indústria` e `ORBITAL`) e o mapa de **5 páginas principais + subpáginas diretas**:

- **Páginas principais:**
  - `/`: Página institucional **KHROMA & Co.** (áreas de atuação e apresentação das frentes do ecossistema).
  - `/para-clientes`: Captação de **Clientes Finais** (Condomínios, Residências, Empresas, Indústrias, Comércios e Propriedades rurais) com triagem e encaminhamento regional pela KHROMA.
  - `/parceiros`: Ecossistema **ORBITAL** para captação e credenciamento de parceiros **Master** e **Integradores** (`#formulario`), com CRM integrado à estrutura operacional.
  - `/solucoes`: **KHROMA ONE** — soluções inteligentes e aplicações por segmento.
  - `/equipamentos`: **KHROMA Indústria** — equipamentos físicos em comercialização, locação ou comodato.
- **Subpáginas diretas e conteúdo complementar:** `/para-gestores` (detalhamento Master / `GESTOR`), `/para-integradores`, `/servicos`, `/conhecimento`, `/conhecimento/[slug]`, `/glossario`, `/privacidade` e `/termos`.
- **Destino único dos leads:** envio server-to-server para `POST ${KHROMA_CRM_URL}/api/leads/ingest` do Khroma CRM com header `x-khroma-lead-secret` e `origin: "LANDING_EXTERNAL"`. A LP **não persiste leads em banco próprio**.
- **Otimização:** aderência estrita ao **Modern SEO Cluster** (`SEO`, `AEO`, `GEO`, `AIO`, `SXO + CRO`).

---

## 2. Decisões Técnicas e Estratégia de Renderização (Fase 1)

| Decisão | Valor Escolhido | Referência / Justificativa |
| :--- | :--- | :--- |
| Framework e Stack | Next.js 15+ App Router (SSG) + React + TypeScript `strict` + Tailwind CSS / CSS Tokens | Perfil E (`criar-landing.md`), SSR/SSG-First |
| Gerenciador de Pacotes | `pnpm` | R-11 |
| Validação de Borda | `zod` no servidor (Server Action) e no cliente (UX) | R-07 |
| Testes | Vitest (testes lineares unitários e de integração, complexidade $\le 5$) | R-15, `testes.md` |
| Lint e Gates | ESLint Flat Config canônico da `ste-dev` (`assets/eslint.config.mjs`) + `scripts/verificar.ps1` | R-02, R-03, R-06, R-29 |
| Idioma | Identificadores/código em inglês; UI, copy e mensagens ao usuário em `pt-BR` | R-01 |
| Direção Visual | Identidade oficial KHROMA aplicada via tokens (`#000000`, `#ffffff`, `#7564cf`, `#ea84f2`, `#e8c8a2`, `#89553a`), `Plus Jakarta Sans` Variable Font (`next/font/google`, sem faux-bold e com ClearType nativo em telas Windows), vetores do símbolo extraídos do manual e molduras uniformes sem sombras | R-12, R-52 + `Manual_de_Identidade_Visual_KHROMA.pdf` |
| Telemetria & Cookies | **Sem GA4 / sem pixels na v1** (Opção 1) — dispensa banner de cookies | Decisão Fase 0 + LGPD |
| Governança de Bots (`robots.txt`) | **Preset 1 (Máxima Visibilidade GEO/AEO)** | `Modern-SEO-Web-Architect` |

### Estratégia por Rota (R-51)
| Rota | Estratégia | Cache / Observação |
| :--- | :--- | :--- |
| `/`, `/para-clientes`, `/parceiros`, `/solucoes`, `/equipamentos` | SSG (`force-static`) | 5 páginas principais pré-renderizadas no build; formulários via Server Action |
| `/para-gestores`, `/para-integradores`, `/servicos`, `/glossario` | SSG (`force-static`) | Subpáginas diretas indexáveis pré-renderizadas no build |
| `/conhecimento`, `/conhecimento/[slug]` | SSG (`force-static`) | Hub + 11 guias técnicos gerados via `generateStaticParams` |
| `/privacidade`, `/termos` | SSG (`force-static`) | Páginas legais com `<meta name="robots" content="noindex, follow">` |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/.well-known/llms.txt`, `/llms-full.txt` | Gerados no build / rotas estáticas | Alinhados 100% ao domínio canônico (`www.khroma.com.br`) |

> **Restrição de build (`next.config.ts`):** `output: 'export'` é **proibido**, pois a Server Action de submissão de leads exige runtime Node/Vercel ativo.

---

## 3. Escopo de Regras Aplicáveis (Trilha L)

- **Aplicáveis e Obrigatórias:** R-01, R-02, R-03 (limites de linhas e complexidade por arquivo), R-04, R-05, R-06, R-07, R-08, R-11, R-12, R-13, R-14, R-15, R-22 (comentários $\le 25$ palavras), R-23, R-25, R-26, R-27, R-28, R-29 (zero `alert`/`confirm`/`prompt`), R-31 (segredos nunca em `NEXT_PUBLIC_*`), R-35 (envelope `{ success, data }` / `{ success: false, error }` se houver handler), R-36 (rate limit $\le 5$ req/min no envio de lead), R-38 (LGPD), R-42 (borda HTTPS/HSTS/CSP/CORS), R-43 (segredos em env de servidor), R-45 (`pnpm audit` / SCA), R-46 (anti-XSS), R-48 (zero dead code / `knip`), R-49 (CWV / imagens AVIF-WebP), R-51 (assets/cache/compressão).
- **N/A (Não Aplicáveis — Trilha L sem banco próprio, sem login e sem pagamentos na LP):**
  - R-09 (RBAC), R-10 (Migrations), R-24 (RLS), R-30 (Webhook de pagamento), R-32 (Seeds), R-33 (Soft delete), R-34 (Auditoria DB), R-37 (Versionamento API pública), R-39 (Anti-IDOR), R-40 (Pooler DB), R-41 (Sessão/Login), R-44 (AuditLog DB — logs da LP usam apenas `correlation_id` sem PII), R-47 (Locking DB), R-50 (Consultas N+1 DB).

---

## 4. Conformidade LGPD (R-38) e Segurança de Borda (R-42)

### 4.1 Conformidade LGPD
- **CF-01 (Transparência e Base Legal):** Página `/privacidade` acessível no rodapé e no formulário, descrevendo finalidade dos dados enviados ao CRM Khroma (triagem e retorno comercial por parceiro regional).
- **CF-02 (Consentimento Ativo):** Checkbox de aceite **não pré-marcado** obrigatório no formulário, vinculando o envio à ciência da Política de Privacidade.
- **CF-05 (Minimização de Dados):** Coletar `name`, `email`, `phone` (com DDD), perfil de interesse e contexto operacional. Na variante **ORBITAL** (`/parceiros`), a coleta de `taxId` (CPF ou CNPJ obrigatório) é mantida por decisão R-25 do Dev Solo para qualificação cadastral B2B, com **zero persistência na LP** e ciência explícita em `/privacidade`; atualmente serializado em `message` como `[Doc: ...]`, com avaliação técnica registrada (`DT-02`) para migração a campo estruturado criptografado no CRM. Proibido solicitar documentos sensíveis além do estritamente necessário.
- **Cookies:** Sem cookies não essenciais na v1 (sem GA4/pixel), dispensando banner de consentimento de cookies.
- **Status Jurídico:** Textos de `/privacidade` e `/termos` nascem marcados como `PENDENTE_VALIDACAO_JURIDICA` até revisão jurídica formal.

### 4.2 Segurança de Borda, Formulário e Segredos
- **Segredos (R-31 / R-43):** `KHROMA_CRM_URL` e `KHROMA_LEAD_INGESTION_SECRET` (mapeada na LP para `LEAD_INGESTION_SECRET` esperada pelo CRM em `route.ts`) residem exclusivamente no servidor. `.env.example` lista apenas os nomes das variáveis.
- **Comportamento Fail-Closed:** se `KHROMA_CRM_URL` ou `KHROMA_LEAD_INGESTION_SECRET` estiverem ausentes em runtime, a LP **aborta o envio** e retorna erro controlado (nunca opera sem autenticação).
- **Anti-Spam, IP e Rate Limit (R-36):** Campo honeypot oculto (`companyWebsite`) + rate limit por IP ($\le 5$ envios/min). O rate limiter em memória atende a v1 em instância única; em escala serverless multi-instância, migrar para Redis/WAF. `submit-lead-action.ts` extrai o IP via `headers()` do Next.js e repassa `x-forwarded-for` ao CRM.
- **Resiliência:** `AbortSignal.timeout(5_000)` + até 3 tentativas em erro transitório de rede/5xx; fallback exibido inline caso o CRM esteja indisponível.
- **Logs Limpos:** Logar apenas `correlation_id`, status HTTP e código de erro; **nunca** logar nome, e-mail, telefone ou mensagem do lead em claro.
- **Cabeçalhos de Segurança (`next.config.ts`):** `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, HSTS (`max-age=31536000; includeSubDomains` após homologação HTTPS) e CSP sem `unsafe-eval`.

---

## 5. Pendências Abertas (Bloqueadores de Produção, Não de Estruturação)

1. **Domínio Final:** substituir placeholder `https://khroma.com.br` e `https://app.khroma.com.br` quando o domínio oficial for registrado/apontado.
2. **Ativos Licenciados Finais (Opcional Pós-Go-Live):** avaliar substituição da Variable Font `Plus Jakarta Sans` pela `Axiforma` licenciada em `next/font/local` quando os arquivos `.woff2` estiverem disponíveis (garantindo hinting equivalente em Windows).
3. **Validação Jurídica:** aprovar o texto final de `/privacidade` e `/termos`.
4. **Dados Institucionais E-E-A-T:** inserir Razão Social, CNPJ, endereço e canal DPO reais no rodapé e nos metadados da organização.
5. **Tokens Webmaster:** inserir `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (ou `google<hash>.html`) e `public/BingSiteAuth.xml` antes do go-live.

---

## 6. Débitos Técnicos e Decisões R-25 Registradas

- **`DT-01` — Direção Visual Definitiva (Concluído em 2026-12-16):** Identidade visual oficial do `docs/Manual_de_Identidade_Visual_KHROMA.pdf` aplicada em `src/styles/tokens.css`, `Plus Jakarta Sans` Variable Font via `next/font/google` (pesos `500` em títulos e `400` em corpo com ClearType nativo e `font-synthesis-weight: none`), vetores extraídos do PDF em `BrandMark`/`BrandWatermark`/`icon.tsx`, paleta Satori centralizada em `src/lib/brand-og-palette.ts`, zero sombras/efeitos 3D (P23), moldura uniforme `1px` e contraste WCAG AA validado (`#000000` sobre gradiente roxo; `#7564cf` e `#89553a` sobre branco; `#ea84f2` e `#e8c8a2` apenas sobre `#000000` ou decoração). Resta apenas troca futura opcional para `Axiforma` licenciada (`next/font/local`).
- **`DEC-R25-04` — Kit de Marca ("Conexões Inteligentes" & "Estética Premium"):** Por decisão do Dev Solo, o Hero da Home (`/`) adota layout assimétrico com `IntelligentNetworkCanvas` (Canvas 2D nativo com pausa via `IntersectionObserver` e modo estático para `prefers-reduced-motion`, exceção registrada à regra de loop de `direcao-visual.md` §4), e a abertura de `/equipamentos` integra o asset otimizado `public/images/khroma-premium-fins.webp` (1152×864, 38,9 KB) em moldura Double-Bezel `1px`.
- **`DEC-R25-05` — Arquitetura Cromática Obsidian-First 60/30/10:** Por decisão do Dev Solo (Opção 1), as páginas comerciais adotam sistema Obsidian-First (`60%` preto `#000000`/`#08080d`, `30%` superfícies `#111018` + texto branco/prata e molduras `1px`, `10%` acento em gradiente roxo com texto preto e detalhes em `--brand-lilac` `#ea84f2` / `--brand-gold` `#e8c8a2` para contraste AA/AAA), mantendo modo claro editorial escopado (`.khroma-editorial-light`) apenas em `/conhecimento/[slug]`, `/privacidade` e `/termos`.
- **`DT-02` — Campo Estruturado `taxId` no Contrato CRM (Em Avaliação):** O formulário ORBITAL (`/parceiros`) envia `taxId` (CPF/CNPJ) concatenado como `[Doc: ...]` dentro do campo livre `message` em `POST /api/leads/ingest`. Avaliar evolução do contrato no CRM (`c:\apps\khroma`) para receber `taxId` como campo estruturado opcional com criptografia dedicada, evitando tráfego em texto livre no histórico de mensagens.
- **`DT-03` — Refatoração Preventiva R-03 (Concluída em 2026-12-16):** As 9 fatias planejadas em `docs/REFATORACAO-R03.md` foram executadas com zero quebra de comportamento, reduzindo todos os módulos alterados e criados para a faixa de **18 a 79 linhas efetivas** (`graph-audience-builders.ts` removido após divisão em `graph-home-builder.ts` e `graph-gestor-builder.ts`).
- **`DEC-R25-01` — Grafia Canônica `KHROMA ONE`:** Adotada a grafia `KHROMA ONE` (ALL CAPS, conforme PDF institucional) em todo o site, SEO e base de conhecimento.
- **`DEC-R25-02` — Manutenção dos Placeholders `[ a preencher ]`:** Mantidos intencionalmente os blocos reservados `[ a preencher ]` em `/para-clientes` e `/equipamentos` (com `data-nosnippet`) até entrega dos números e fotografias oficiais.
- **`DEC-R25-03` — Modelos Comerciais Oficiais:** Confirmados **Comercialização, Locação e Comodato** por equipamento e removida do glossário a proibição de venda de equipamento/hardware.
