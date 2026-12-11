# KHROMA LP — Glossário Canônico (R-01)

**Versão:** 1.0  
**Data:** 2026-12-10  
**Sincronia:** Derivado de `c:\apps\khroma\docs\glossario.md` (v2.0). Sinônimo não registrado é proibido no código, na copy e nos metadados.

---

## 1. Diretriz de Nomenclatura

- **Código e identificadores (TypeScript/React):** inglês (`LeadSubmissionInput`, `PartnerInterestProfile`, `SubmitLeadResult`, `HeroSection`, `KeyTakeawaysSection`).
- **Interface, copy, headings e JSON-LD visível:** português `pt-BR` alinhado aos rótulos oficiais do CRM.
- **Termos genéricos proibidos no código (R-02 / ESLint `id-denylist`):** `data`, `info`, `item`, `thing`, `temp`, `tmp`, `doAction`, `handleData`, `processData`, `manageData`, `helper`, `helpers`, `utils`.

---

## 2. Vocabulário de Negócio (Sincronizado com o CRM)

| Conceito | Identificador (Código) | Rótulo Oficial na LP (`pt-BR`) | Definição Canônica |
| :--- | :--- | :--- | :--- |
| Operadora Khroma | `khromaOperator` | Operadora Khroma | Entidade central que homologa equipamentos, gerencia estoque central, parametriza licenças e executa apurações. |
| Gestor (Master) | `managerPartner` | Gestor | Parceiro que administra uma carteira comercial regional de Integradores. |
| Distribuidor Autorizado | `authorizedDistributor` | Distribuidor Autorizado | Gestor regional credenciado com armazém físico para abastecimento de equipamentos aos integradores da carteira. |
| Integrador | `integratorPartner` | Integrador | Parceiro técnico e comercial credenciado que instala totens em clientes finais e gerencia Direitos de Uso. |
| Cliente | `consumerAccount` | Cliente (Condomínio ou Empresa) | Organização atendida pelo Integrador onde os equipamentos e licenças são operados. |
| Equipamento Khroma | `khromaHardware` | Equipamento Khroma | Totem ou hardware oficial homologado fornecido em regime de comodato com rastreio por Número de Série (`S/N`). |
| Equipamento Não-Khroma | `thirdPartyHardware` | Equipamento Compatível Existente | Hardware preexistente no cliente passível de homologação técnica pelo Integrador para acoplamento de software Khroma. |
| Comodato de Hardware | `hardwareBailment` | Comodato de 24, 36 ou 48 meses | Cessão de uso do equipamento sem venda de hardware; ciclo de 24, 36 ou 48 meses contado a partir da instalação no cliente. |
| Kit | `equipmentKit` | Kit | Agrupamento de equipamentos e serviços para implantação no cliente (substitui "Combo" e "Personalização"). |
| Direito de Uso | `userSeat` | Direito de Uso | Licença individual concedida a uma pessoa física dentro da organização cliente (substitui "Assento"). |
| Sinal Operacional | `operationalSignal` | Sinal Operacional (CRM) | Telemetria estritamente lógica no CRM administrativo (`ONLINE`, `OFFLINE`, `ERROR`, `ACCESS_GRANTED`), separada da mídia operada pelos parceiros. |
| Fluxo de Pagamento | `paymentFlow` | Canal Próprio / Canal Asaas | Canal fixo do integrador para cobrar clientes: próprio (sem taxa de boleto) ou Asaas delegado (taxa operacional fixa por boleto pago). |
| Custódia de Carteira | `portfolioCustody` | Custódia de Carteira | Assunção temporária da carteira pela Operadora Khroma caso um Gestor se desligue, sem recadastro nem perda de histórico. |

---

## 3. Vocabulário Arquitetural da Landing Page

| Conceito | Identificador | Papel |
| :--- | :--- | :--- |
| Submissão de Lead | `LeadSubmissionInput` | Payload validado no formulário da LP antes do envio ao CRM. |
| Perfil do Lead (Público) | `LeadAudienceProfile` | `'PARTNER_B2B' \| 'CONSUMER_CLIENT'` — define a trilha da LP e o prefixo principal em `message` enviada ao CRM. |
| Perfil de Parceiro B2B | `PartnerInterestProfile` | `'INTEGRADOR' \| 'GESTOR' \| 'DISTRIBUIDOR'` — subperfil selecionado no formulário B2B de `/`. |
| Origem Canônica | `LANDING_EXTERNAL` | Valor fixo enviado no campo `origin` de `POST /api/leads/ingest`. |
| Bloco AIO | `KeyTakeawaysSection` | Resumo executivo de pontos-chave no topo das páginas para AI Overviews. |
| Grafo Semântico | `JsonLdGraph` | Estrutura única `@graph` injetada em `<script type="application/ld+json">`. |

---

## 4. Termos Proibidos na Copy e no Código

| Proibido | Usar no Lugar | Motivo |
| :--- | :--- | :--- |
| compra de totem, venda de equipamento, venda de hardware | Comodato de Hardware / Remessa de Equipamento | A Khroma opera cessão em comodato, não venda de hardware. |
| assento, user seat (na UI) | Direito de Uso | Regra canônica do CRM (Aditivo H / R-01). |
| combo, personalização | Kit | Regra canônica do CRM (R-25). |
| gravação de vídeo dentro do CRM administrativo | Isolamento de Mídia no CRM | O CRM administrativo registra apenas sinais lógicos; vídeo e imagem ocorrem nos serviços dos parceiros. |
| split de pagamento bancário | Distribuição por apuração | Decisão D-12: recebimentos são apurados após fechamento. |
| saldo pré-pago, créditos pré-pagos | Licenciamento por fechamento (1:1) | Decisão D-14: não existe saldo financeiro pré-pago. |
| login do morador / portal do consumidor | Sem login para consumidor final | Consumidor final não possui credencial na plataforma. |

---

## 5. Inventário de Dados Coletados (LGPD)

| Dado | Finalidade | Retenção na LP | Destino |
| :--- | :--- | :--- | :--- |
| `name` | Identificação do solicitante para contato comercial | **Zero persistência na LP** (apenas trânsito em memória) | Khroma CRM (`POST /api/leads/ingest`) |
| `email` | Envio de retorno comercial e validação de duplicidade (24h no CRM) | **Zero persistência na LP** | Khroma CRM |
| `phone` | Contato comercial e extração automática de DDD para roteamento regional | **Zero persistência na LP** | Khroma CRM |
| `message` | Perfil (`Parceiro B2B` ou `Cliente Final`) e contexto do interesse | **Zero persistência na LP** | Khroma CRM |
