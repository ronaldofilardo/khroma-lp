# Arquitetura de Informação, SEO Semântico & Conversão (Modern SEO Cluster)

> **Base:** Skill `Modern-SEO-Web-Architect` + `knowledge-context.md`  
> **Estratégia:** Modelo Híbrido — `/` (Parceiros B2B) + `/para-clientes` (Clientes Finais).

---

## 1. Mapa de Rotas e Estratégia de Renderização

| Rota | Público / Intenção | Renderização | Indexação | Meta Title (≤ 60 chars) |
| :--- | :--- | :--- | :--- | :--- |
| `/` | Parceiros B2B (Integradores, Gestores, Distribuidores) — Transacional/Comercial | SSG | `index, follow` | `Khroma \| Plataforma B2B para Integradores de Automação` (54) |
| `/para-clientes` | Clientes Finais (Condomínios e Empresas) — Informacional/Transacional | SSG | `index, follow` | `Khroma \| Totens em Comodato e Acesso sem Compra` (47) |
| `/privacidade` | Transparência LGPD (CF-01) | SSG | `noindex, follow` | `Política de Privacidade \| Khroma` |
| `/termos` | Termos de Uso (rascunho jurídico) | SSG | `noindex, follow` | `Termos de Uso \| Khroma` |

*(Observação: manter `meta description` ≤ 160 caracteres em todas as rotas, `<head>` seguindo Critical-First Pattern e zero imagens Base64.)*

---

## 2. Arquitetura da Página Principal `/` (Parceiros B2B)

### 2.1 Sequência de Seções (Zero Div Soup: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`)

1. **Header (`<header>` + `<nav>`):**
   - Marca Khroma (link `<a>` para `/`).
   - Navegação semântica com links reais `<a href="...">`: "Como Funciona", "Comparativo", "Para Condomínios e Empresas" (`/para-clientes`), "Perguntas Frequentes" e CTA de âncora `#cadastro-parceiro`.
2. **Hero Section (`<section>` — *Above the Fold*):**
   - **`<h1>` único:** Promessa específica para Integradores e Gestores: operar totens e controle de acesso com comodato de 24, 36 ou 48 meses, licenciamento 1:1 e cobrança automatizada.
   - Subtítulo objetivo reforçando o nome **Khroma** e o modelo sem compra de hardware e sem saldo pré-pago.
   - **CTA Primário contrastante:** `"Quero ser parceiro Khroma"` (âncora `#cadastro-parceiro`).
   - **CTA Secundário (`outline`/`ghost`):** `"Sou condomínio ou empresa"` (`href="/para-clientes"`).
   - Micro-cópia de confiança abaixo do CTA: *"Triagem direta com a equipe Khroma · Sem compra inicial de hardware"*.
3. **Bloco AIO — Principais Pontos (`KeyTakeawaysSection`):**
   - Lista curta e escaneável com 4 a 5 pontos-chave da operação Khroma (comodato 24, 36 ou 48 meses rastreado por S/N, escolha entre Canal Próprio ou Canal Asaas com taxa operacional fixa sem valor monetário, licenciamento 1:1 por fechamento, portfólio de serviços e custódia de carteira).
4. **Pilares de Valor & Sinais de Entidade (`ValuePillarsSection` — GEO):**
   - `<h2>` orientado a intenção comercial + cards semânticos `<article>` cobrindo:
     - **Comodato e Cadeia de Custódia Física:** ciclos de 24, 36 ou 48 meses a partir da instalação e controle por número de série.
     - **Licenciamento 1:1 & Direitos de Uso:** sem saldo pré-pago, cálculo de Acesso Efetivo em 7 condições.
     - **Fluxo Financeiro Flexível:** Canal Próprio (sem taxa) ou Canal Asaas Delegado (taxa operacional fixa por boleto pago pelo consumidor) e distribuição por apuração.
     - **Gestão de Carteira com Custódia:** proteção de histórico e transferência auditada sem recadastro.
5. **Matriz Comparativa (`ComparisonTableSection` — GEO `<table>`):**
   - `<h2>` + tabela semântica `<table>` com `<thead>`, `<th>` e `<tbody>` comparando:
     - **Operação Tradicional** (compra de hardware, planilhas, cobrança manual, CRMs misturando mídia e cadastro, perda de carteira) **vs.** **Plataforma Khroma** (comodato 24/36/48m, rastreio S/N, Asaas/fechamento 1:1, CRM administrativo isolado da camada de mídia do parceiro, custódia nativa).
6. **Como Funciona (`HowItWorksSection` — AEO 40–50 palavras):**
   - `<h2>` formulado como pergunta real (*"Como funciona a operação de um parceiro na plataforma Khroma?"*) + parágrafo `<p>` direto de 40–50 palavras logo abaixo, seguido de 4 passos claros (Credenciamento → Remessa/Consignação → Instalação & Direito de Uso → Fechamento & Apuração).
7. **Autoridade e Conformidade (`TrustAuthoritySection` — E-E-A-T):**
   - `<h2>` sobre segurança, LGPD e isolamento de mídia: gestão administrativa por sinais lógicos (`ONLINE`, `OFFLINE`, `ERROR`, `ACCESS_GRANTED`), criptografia **AES-256-GCM**, auditoria append-only e consentimento versionado. *(Sem depoimentos ou estrelas inventadas.)*
8. **Perguntas Frequentes B2B (`FaqSection` — AEO + `FAQPage`):**
   - As 5 perguntas da Trilha B2B de `knowledge-context.md`, cada resposta com 40–50 palavras.
9. **Formulário de Credenciamento (`LeadSection` — CRO Fricção Zero):**
   - Campos mínimos indispensáveis:
     - Nome completo (`name`)
     - E-mail corporativo (`email`)
     - WhatsApp / Telefone com DDD (`phone`)
     - Perfil de interesse (`Integrador`, `Gestor`, `Distribuidor Autorizado`) — concatenado em `message`
     - Observação / Cidade-UF opcional (`message`)
     - Checkbox LGPD não pré-marcado obrigatório com link para `/privacidade`
     - Campo honeypot oculto (`aria-hidden="true"`, `tabIndex={-1}`)
   - Micro-cópias de ancoragem abaixo do botão `"Solicitar credenciamento"`: *"Retorno via equipe regional · Dados protegidos conforme LGPD"*.
   - Estados inline acessíveis (`role="status"` / `role="alert"`), nunca `window.alert`.
10. **Footer (`<footer>`):**
    - Links canônicos (`/`, `/para-clientes`, `/privacidade`, `/termos`), identificação da marca e marcador explícito de dados institucionais pendentes.

---

## 3. Arquitetura da Rota `/para-clientes` (Clientes Finais)

1. **`<h1>` único:** Totens, câmeras e controle de acesso em comodato para condomínios e empresas.
2. **CTAs:** Primário `"Solicitar atendimento regional"` (âncora `#contato-cliente`); Secundário `"Sou integrador ou gestor"` (`href="/"`).
3. **Principais Pontos (Key Takeaways — AIO):** 4 bullets objetivos (sem compra de hardware, atendimento por integrador credenciado via DDD, aproveitamento de equipamentos compatíveis, portfólio com Portaria Inteligente, Vigilância, LPR, Biometria e LGPD).
4. **Como Funciona + Tabela Comparativa (`<table>`):** Benefícios para síndicos, administradoras e gestores prediais.
5. **FAQ Clientes Finais (`FAQPage`):** as 4 perguntas da Trilha Clientes Finais de `knowledge-context.md` (respostas de 40–50 palavras).
6. **Formulário Cliente Final:** mesmos campos mínimos do contrato `/api/leads/ingest`, com perfil pré-fixado `[Perfil: Cliente Final]` e seleção de tipo de local (Condomínio / Empresa).

---

## 4. Especificação de Dados Estruturados (JSON-LD `@graph` Zero-Error)

Todo JSON-LD deve ser emitido em **um único `<script type="application/ld+json">`** por página, validado contra `validator.schema.org` com **0 erros e 0 avisos**.

### 4.1 Grafo da Rota `/`
- `@context`: `"https://schema.org"`
- `@graph`:
  1. `Organization` (`@id: "https://khroma.com.br/#organization"`): `name: "Khroma"`, `url: "https://khroma.com.br"`, `logo`, `knowsAbout`, `areaServed: "BR"`.
  2. `WebSite` (`@id: "https://khroma.com.br/#website"`): `name: "Khroma"`, `url: "https://khroma.com.br"`, `description`, `publisher: { "@id": "https://khroma.com.br/#organization" }`, `inLanguage: "pt-BR"`.
  3. `WebPage` (`@id: "https://khroma.com.br/#webpage"`): `name`, `description`, `mainEntityOfPage`, `isPartOf`, `about`.
  4. `SoftwareApplication` (`@id: "https://khroma.com.br/#platform"`): `name: "Khroma CRM"`, `description`, `featureList`, `applicationCategory: "BusinessApplication"`, `operatingSystem: "Web"`, `publisher: { "@id": "https://khroma.com.br/#organization" }` *(nota: não usar `aggregateRating` nem `offers` fictícios)*.
  5. `DefinedTermSet` (`@id: "https://khroma.com.br/#termset"`): declara `"name": "Glossário Técnico Khroma"` e `"hasDefinedTerm"` contendo os 4 `DefinedTerm` da seção 5 de `knowledge-context.md`, cada um usando objeto formal `"inDefinedTermSet": { "@type": "DefinedTermSet", "@id": "https://khroma.com.br/#termset", "name": "Glossário Técnico Khroma" }` (nunca string pura).
  6. `HowTo` (`@id: "https://khroma.com.br/#howto"`): espelhado nas 4 etapas de `HowItWorksSection`.
  7. `FAQPage` (`@id: "https://khroma.com.br/#faq-b2b"`): exatamente espelhada nas 5 perguntas visíveis em `FaqSection`.

### 4.2 Grafo da Rota `/para-clientes`
- `@graph` contendo o **nó completo `Organization`** (`@type`, `@id: "https://khroma.com.br/#organization"`, `name`, `url`, `logo`, `knowsAbout`, `areaServed` — compartilhado via `src/modules/seo/graph-base-entities.ts` para evitar referência órfã no validator), `WebPage` (`description`, `mainEntityOfPage`, `about`), `Service` (`provider: { "@id": "https://khroma.com.br/#organization" }`, `serviceType: "Automação e controle de acesso em comodato"`, `areaServed: "BR"`), `BreadcrumbList`, `HowTo` e `FAQPage` (`#faq-clientes`) espelhada nas 4 perguntas visíveis.

---

## 5. Orçamento de Performance & Limites Técnicos

- **HTML bruto:** muito abaixo de 2 MB (meta < 150 KB por página), zero Base64 inline, metadados e JSON-LD no topo do documento.
- **JS inicial:** ≤ 170 KB gzip; apenas `LeadForm` (e eventual menu mobile) usam `'use client'`. Todo o conteúdo AEO/GEO/AIO é SSG puro no servidor.
- **Core Web Vitals:** LCP `< 2.5s` (`priority` / `fetchpriority="high"` na mídia hero quando houver), CLS `< 0.1` (`width`/`height` explícitos), INP `< 200ms`.
- **Fontes:** máximo 2 famílias hospedadas localmente via `next/font` com `display: "swap"`, subset latino e `antialiased`.
