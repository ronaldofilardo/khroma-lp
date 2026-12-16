# Arquitetura do Site — KHROMA & Co. (Dezembro de 2026)

> **Status:** Atualizado para o modelo *"Um ecossistema, cinco páginas"* + subpáginas diretas.
> **Stack:** Next.js 15.5 (App Router, SSG `force-static`), React 19, TypeScript 5.9, Tailwind CSS v4, Zod v4, Vitest e ESLint STE-DEV 3.4.1.

---

## 1. Mapa do Site (Cinco Páginas Principais + Subpáginas Diretas)

| # | Página | Rota | Frente / Papel |
|---|---|---|---|
| 1 | **Início** | `/` | **KHROMA & Co.** — Identidade institucional (*Quem Somos*), quatro áreas de atuação (sem catálogo detalhado) e introdução às frentes do ecossistema (`KHROMA & Co.`, `KHROMA ONE`, `KHROMA Indústria`, `ORBITAL`). |
| 2 | **Clientes** | `/para-clientes` | **Relacionamento e conversão comercial** — Independente da KHROMA ONE; 6 públicos atendidos, 4 indicadores reservados `[ a preencher ]` e formulário comercial (`#formulario`) com triagem centralizada na KHROMA. |
| 3 | **Parceiros** | `/parceiros` | **ORBITAL** — Diagrama orbital concêntrico SVG, 4 papéis (KHROMA, Master, Integrador, Cliente), cadeia de valor, ciclo de recorrência, CRM como parte do pacote ORBITAL, links diretos para `/para-gestores` (Master) e `/para-integradores`, e formulário ORBITAL (`#formulario`). |
| 4 | **Soluções** | `/solucoes` | **KHROMA ONE** — Pilares (*Tecnologia, Inteligência, Integração, Resultado*), 4 frentes (Residencial, Corporativo, Agropecuário, Vigilância colaborativa) e link para o catálogo técnico detalhado em `/servicos`. |
| 5 | **Equipamentos** | `/equipamentos` | **KHROMA Indústria** — Equipamentos físicos em 7 grupos consolidados, espaço reservado `[ a preencher ]` para fotos/fichas oficiais e 3 modelos comerciais (*Comercialização, Locação, Comodato*) aplicáveis por equipamento. |

### Subpáginas Diretas e Conteúdo Complementar
- `/para-gestores` — Detalhamento para o parceiro **Master** (mantendo a rota legada e o contrato interno `GESTOR` no CRM).
- `/para-integradores` — Detalhamento operacional para o **Integrador**.
- `/servicos` — Catálogo técnico detalhado (`KMS-*`) linkado de `/solucoes`.
- `/conhecimento` e `/conhecimento/[slug]` — 11 guias técnicos em Markdown.
- `/glossario`, `/privacidade` (`noindex`), `/termos` (`noindex`), `/llms.txt`, `/llms-full.txt`, `/sitemap.xml`, `/robots.txt`.

---

## 2. Contato Contextual em Todo o Site

- Não há página exclusiva de contato.
- `ContextualContactBar.tsx` (`'use client'`, via `usePathname()`) exibe um atalho permanente contextual mantendo `force-static` no `layout.tsx`:
  - **Clientes (`/para-clientes`)**: *"Solicitar atendimento"* → `/para-clientes#formulario`
  - **Parceiros (`/parceiros`, `/para-gestores`, `/para-integradores`)**: *"Quero ser parceiro"* → `/parceiros#formulario`
  - **Equipamentos (`/equipamentos`)**: *"Falar com a área industrial"* → `/equipamentos#contato-industrial`
  - **Soluções (`/solucoes`, `/servicos`)**: *"Quero conhecer as soluções"* → `/para-clientes#formulario`
  - **Institucional (`/`)**: *"Falar com a KHROMA"* → `/para-clientes#formulario`

---

## 3. Contrato de Leads (`LANDING_EXTERNAL`)

- Todos os formulários enviam Server Action (`submitLeadAction`) para `${KHROMA_CRM_URL}/api/leads/ingest` com `origin: 'LANDING_EXTERNAL'` e `message.length <= 1000`.
- Segmentos de Clientes (`consumerUnitType`): `CONDOMINIO`, `RESIDENCIA`, `EMPRESA`, `INDUSTRIA`, `COMERCIO`, `PROPRIEDADE_RURAL`.
- Perfis B2B (`partnerProfile`): `GESTOR` (exibido ao público como **Master**), `DISTRIBUIDOR` (**Master com Estoque**) e `INTEGRADOR` (**Integrador**).
- Na variante ORBITAL (`/parceiros`), a coleta de `taxId` (CPF/CNPJ obrigatório) permanece ativa e documentada em `docs/ste-dev.md` (`DT-02` avalia evolução para campo estruturado criptografado no CRM).
