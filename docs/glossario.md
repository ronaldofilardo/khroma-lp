# KHROMA LP — Glossário Canônico (R-01)

**Versão:** 2.0  
**Data:** 2026-12-16  
**Sincronia:** Derivado de `c:\apps\khroma\docs\glossario.md` (v2.0) e alinhado ao documento institucional *KHROMA & Co. — Arquitetura Institucional*. Sinônimo não registrado é proibido no código, na copy e nos metadados.

---

## 1. Diretriz de Nomenclatura

- **Código e identificadores (TypeScript/React):** inglês (`LeadSubmissionInput`, `PartnerInterestProfile`, `SubmitLeadResult`, `HeroSection`, `KeyTakeawaysSection`).
- **Interface, copy, headings e JSON-LD visível:** português `pt-BR` alinhado aos rótulos oficiais do CRM.
- **Termos genéricos proibidos no código (R-02 / ESLint `id-denylist`):** `data`, `info`, `item`, `thing`, `temp`, `tmp`, `doAction`, `handleData`, `processData`, `manageData`, `helper`, `helpers`, `utils`.

---

## 2. Vocabulário de Negócio (Sincronizado com o CRM)

| Conceito | Identificador (Código) | Rótulo Oficial na LP (`pt-BR`) | Definição Canônica |
| :--- | :--- | :--- | :--- |
| KHROMA & Co. (Frente 01) | `khromaBrand` | KHROMA & Co. | Identidade institucional e corporativa do grupo que representa todo o ecossistema. |
| KHROMA ONE (Frente 02) | `khromaOne` | KHROMA ONE | Frente de tecnologia e soluções inteligentes por trás das entregas KHROMA. |
| KHROMA Indústria (Frente 03) | `khromaIndustry` | KHROMA Indústria | Frente de concepção, desenvolvimento, fabricação e fornecimento de equipamentos e infraestrutura física. |
| ORBITAL (Frente 04) | `orbitalNetwork` | ORBITAL | Estrutura e metodologia comercial que conecta núcleo (KHROMA), Master, Integradores e Clientes. |
| Operadora Khroma | `khromaOperator` | Operadora KHROMA | Entidade central que homologa equipamentos, gerencia estoque central, parametriza licenças e executa apurações. |
| Master (Gestor no CRM) | `managerPartner` | Master | Parceiro regional que desenvolve mercados e administra carteira de Integradores (identificador/enum interno no CRM permanece `GESTOR`). |
| Distribuidor Autorizado | `authorizedDistributor` | Distribuidor Autorizado | Master regional credenciado com Estoque de Distribuição físico para abastecimento de equipamentos aos integradores da carteira. |
| Integrador | `integratorPartner` | Integrador | Parceiro técnico e comercial credenciado que implanta soluções e equipamentos em clientes finais e gerencia Direitos de Uso. |
| Cliente | `consumerAccount` | Cliente (Condomínio, Residência, Empresa, Indústria, Comércio ou Propriedade Rural) | Organização ou pessoa física (CNPJ ou CPF) atendida pelo Integrador na ponta. |
| Equipamento Khroma | `khromaHardware` | Equipamento KHROMA | Totem, estrutura ou hardware oficial da KHROMA Indústria fornecido em **Comercialização**, **Locação** ou **Comodato** conforme cada equipamento, com rastreio por Número de Série (`S/N`) no CRM. |
| Equipamento Não-Khroma | `thirdPartyHardware` | Equipamento Compatível Existente | Hardware preexistente no cliente passível de homologação técnica pelo Integrador para acoplamento de soluções KHROMA ONE. |
| Modelos Comerciais de Hardware | `hardwareCommercialModels` | Comercialização, Locação ou Comodato (24, 36 ou 48 meses) | Três modalidades comerciais aplicáveis por equipamento na KHROMA Indústria: venda direta (**Comercialização**), assinatura operacional (**Locação**) ou cessão de uso B2B em **24, 36 ou 48 meses** (**Comodato**) contada a partir da instalação no cliente. |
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
| `taxId` | CPF ou CNPJ obrigatório na variante ORBITAL (`/parceiros`) para qualificação cadastral B2B | **Zero persistência na LP** | Khroma CRM (atualmente serializado como `[Doc: ...]` em `message`; avaliação `DT-02` para campo estruturado criptografado) |
| `message` | Perfil (`Parceiro B2B` ou `Cliente Final`) e contexto do interesse | **Zero persistência na LP** | Khroma CRM |
