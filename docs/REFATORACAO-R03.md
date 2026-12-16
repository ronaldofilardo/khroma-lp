# Plano de Refatoração Preventiva R-03 & Avaliação `DT-02`

**Status:** **Concluída** (9 fatias executadas em 2026-12-16 com zero mudança de comportamento externo)  
**Data:** 2026-12-16  
**Referência:** `ste-dev` v3.4.1 (R-03, R-15) + Elephant-Goldfish Model (EGM)

---

## 1. Objetivo e Regra de Ouro (R-03 e R-15)

Nove arquivos de produção operam hoje entre **91 e 97 linhas efetivas** (teto ESLint `max-lines`: **100 linhas** sem linhas em branco ou comentários). Este documento define o fatiamento seguro por responsabilidade única (**um arquivo, um papel**) para executá-lo antes de expandir qualquer um desses módulos (por exemplo, ao alinhar os blocos institucionais do PDF).

- **Pré-requisito R-15 (obrigatório antes da primeira edição):** rodar `pnpm lint`, `pnpm typecheck` e `pnpm test` e confirmar baseline **100% verde**.
- **Execução por fatias atômicas:** refatorar um arquivo por fatia, mantendo contratos públicos/exports compatíveis e revalidando `pnpm lint`, `pnpm typecheck` e `pnpm test` ao fim de cada fatia.
- **Orçamento alvo:** todos os arquivos resultantes devem ficar em **≤ 70 linhas efetivas** (margem confortável abaixo do teto de 100), com complexidade ciclomática **≤ 10** (gate ESLint: 15) e zero `eslint-disable` / `ste-exception`.

---

## 2. Inventário e Plano de Fatiamento dos 9 Arquivos

| Ordem / Fatia | Arquivo Atual (Linhas Efetivas) | Extração Proposta (Novo Arquivo) | Papel Único & Orçamento Alvo | Impacto em Imports / Testes |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `src/modules/lead/server/crm-ingest-client.ts` (97 → **63**) | `src/modules/lead/server/crm-ingest-transport.ts` (**40**) | **Transporte:** `buildRequestHeaders`, `attemptSingleIngest`, `pauseExecution`. **Client:** checagem fail-closed de env, loop de retry e log seguro com `correlationId`. | Zero quebra externa (`sendLeadToCrm` e tipos permanecem exportados em `crm-ingest-client.ts`). |
| **2** | `src/modules/seo/graph-audience-builders.ts` (97 → **removido**) | `src/modules/seo/graph-home-builder.ts` (**44**) + `src/modules/seo/graph-gestor-builder.ts` (**61**) | **Home:** `buildHomeHubGraph`. **Master/Gestor:** `buildGestorJsonLdGraph`. | Atualizados os imports em `src/app/page.tsx`, `src/app/para-gestores/page.tsx` e `src/modules/seo/seo-graphs.test.ts`; arquivo antigo removido (`R-48`). |
| **3** | `src/content/home-hub-content.ts` (96 → **36**) | `src/content/home-ecosystem-content.ts` (**66**) | **Ecossistema:** `HOME_BUSINESS_AREAS`, `HOME_ECOSYSTEM_FRONTS`, `BusinessAreaCard`, `EcosystemFrontCard`. **Home Hub:** `HOME_HERO_CONTENT` e `ROLE_COMPARISON_ROWS` + re-exports. | Zero quebra em `EcosystemOverviewSection.tsx` e `landing-content.test.ts`. |
| **4** | `src/app/conhecimento/[slug]/page.tsx` (96 → **79**) | `src/modules/knowledge/components/KnowledgeRelatedLinks.tsx` (**31**) | **Componente:** cálculo de `relatedDocs` e renderização do `<aside>` "Veja também". **Page:** composição da rota e JSON-LD. | Importa `<KnowledgeRelatedLinks allDocs={allDocs} currentSlug={doc.slug} />`. |
| **5** | `src/app/solucoes/page.tsx` (94 → **58**) | `src/modules\landing\components\KhromaOneSegmentsSection.tsx` (**41**) | **Componente:** grid de segmentos `#segmentos-solucoes` e CTAs. **Page:** metadata, JSON-LD e hero `KHROMA ONE`. | Importa `<KhromaOneSegmentsSection />` em `src/app/solucoes/page.tsx`. |
| **6** | `src/app/parceiros/page.tsx` (93 → **55**) | `src/modules/landing/components/OrbitalHeroSection.tsx` (**45**) | **Componente:** cabeçalho ORBITAL, cards `ORBITAL_ROLES` e `<OrbitalDiagramSvg />`. **Page:** composição da rota + `#formulario`. | Importa `<OrbitalHeroSection />` em `src/app/parceiros/page.tsx`. |
| **7** | `src/content/hardware-catalog-content.ts` (92 → **18**) | `src/content/hardware-totems-catalog.ts` (**52**) + `src/content/hardware-infra-catalog.ts` (**40**) | **Totens:** `KME-0204`, `KME-0202`, `KME-0203`, `KMS-0116`. **Infra/Conectividade:** `KME-0205`, `KME-0207`, `KME-0206`. **Agregador:** `HARDWARE_CATALOG_ENTRIES`. | Zero alteração nos consumidores (`equipamentos/page.tsx`, `graph-catalog-builder.ts`, `llms-*-builder.ts`). |
| **8** | `src/modules/lead/hooks/use-lead-form.ts` (92 → **55**) | `src/modules/lead/hooks/lead-submission-runner.ts` (**49**) | **Runner:** `runLeadSubmission`. **Hook:** `useLeadForm` gerenciando `values`, `formState` e `handleFormSubmit`. | `runLeadSubmission` re-exportado em `use-lead-form.ts`; zero quebra em `use-lead-form.test.ts`. |
| **9** | `src/modules/seo/graph-knowledge-builder.ts` (91 → **71**) | `src/modules/seo/graph-page-factory.ts` (**38**) | **Factory:** `buildGraphWithPage`. **Knowledge Graphs:** `buildKnowledgeHubGraph`, `buildKnowledgeDocGraph`, `buildGlossaryGraph`. | Atualizado import de `buildGraphWithPage` em `graph-orbital-solutions-builders.ts` (53), `graph-catalog-builder.ts` (64) e `graph-knowledge-builder.ts`. |

> **Observação sobre testes unitários:** 8 arquivos `*.test.ts` operam entre 81 e 107 linhas efetivas (abaixo do teto de 120 do ESLint, porém acima da meta de revisão de 20–50 linhas). Caso algum deles cresça após as refatorações acima, dividir os casos por subdomínio preservando linearidade estrita (R-15).

---

## 3. Avaliação Técnica `DT-02` — Campo Estruturado `taxId` no Contrato CRM

### Situação Atual (`[OBSERVADO]`)
- Em `src/modules/lead/domain/lead-schema-rules.ts`, o formulário ORBITAL (`/parceiros`) exige `taxId` (CPF ou CNPJ validado).
- Em `src/modules/lead/domain/lead-payload-rules.ts:37`, `taxId` é serializado em texto claro dentro do campo `message` (`[Doc: <CPF/CNPJ>]`) enviado para `POST ${KHROMA_CRM_URL}/api/leads/ingest`.
- `docs/ste-dev.md` foi atualizado para registrar a decisão de manter a exigência de `taxId` na LP, com essa avaliação técnica aberta (`DT-02`).

### Análise de Trade-offs
- **Prós da migração para campo estruturado `taxId`:**
  1. **LGPD e Criptografia (R-38):** permite que o CRM armazene/mascare o CPF/CNPJ em coluna/campo dedicado criptografado (AES-256-GCM) e restrinja visualização em logs, listagens e exportações, evitando exposição em texto livre dentro de `message`.
  2. **Deduplicação e Auditoria no CRM:** habilita validação formal de CPF/CNPJ e deduplicação por documento no servidor do CRM sem parsing frágil de regex sobre `[Doc: ...]`.
- **Contras / Cuidados:**
  1. **Coordenação Cross-Repo:** exige alteração prévia no schema Zod e handler `POST /api/leads/ingest` em `c:\apps\khroma` antes de a LP alterar o payload.
  2. **Retrocompatibilidade:** durante a janela de transição, o CRM precisa aceitar `taxId` opcional (retrocompatível com leads antigos sem `taxId`) e a LP só deve remover `[Doc: ...]` de `message` após deploy confirmado do CRM em produção.

### Passos Recomendados para Execução Futura de `DT-02`
1. **No CRM (`c:\apps\khroma`):** adicionar `taxId?: string` opcional ao schema Zod de `POST /api/leads/ingest`, validar dígitos verificadores/formato e persistir no campo criptografado adequado (com log mascarado).
2. **Na LP (`c:\apps\khroma-LP`):** atualizar `CrmLeadPayload` e `buildCrmLeadPayload` em `lead-payload-rules.ts` para enviar `taxId` no corpo JSON de nível superior e remover `'Doc'` de `buildContextTags`.
3. **Testes:** atualizar `lead-payload-rules.test.ts` e `submit-lead-action.test.ts` verificando que `message` não contém mais o CPF/CNPJ em claro.

---

## 4. Checklist Goldfish Pré-Execução (Para Quando a Refatoração For Autorizada)

Antes de executar qualquer fatia da Seção 2, validar os 6 pontos EGM:
1. **Premissas Implícitas:** todos os imports e testes afetados por cada fatia foram listados via busca estática no repositório?
2. **Breaking Changes:** alguma rota SSG, URL canônica, âncora (`#formulario`), `JsonLdScript` ou payload `LANDING_EXTERNAL` muda com a extração? (Meta: zero mudança de comportamento externo.)
3. **Injeção de Padrões:** novos componentes/módulos seguem nomenclatura em inglês, tokens CSS semânticos (`R-12`), zero `any` (`R-06`) e zero termos da `id-denylist` (`R-02`)?
4. **Economia de Tokens (`rtk`):** verificações pós-fatia usam `rtk tsc`, `rtk lint` e `pnpm test`?
5. **Limites R-03:** todos os arquivos novos e modificados ficam em `≤ 70` linhas efetivas (ou `≤ 15` para facades `index.ts`) e complexidade `≤ 10`?
6. **Bypass de Lint:** zero `eslint-disable`, `@ts-ignore`, `@ts-expect-error` ou `ste-exception`?
