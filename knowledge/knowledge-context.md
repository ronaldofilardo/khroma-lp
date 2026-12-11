# Khroma — Base de Conhecimento (Modern SEO, GEO, AEO, AIO & RAG)

> **Status:** Versão 1.0 (Fase 1 Elephant — Sem código gerado)  
> **Política de Veracidade:** Proibido inventar métricas, números de clientes, depoimentos ou avaliações (`Review`/`AggregateRating`). Toda afirmação abaixo deriva exclusivamente de `c:\apps\khroma\docs\PRD.md`, `c:\apps\khroma\docs\glossario.md` e `c:\apps\khroma\docs\escopo-consolidado-khroma-crm.md`.

---

## 1. Entity Profile (Perfil da Entidade)

- **Nome da Marca:** Khroma
- **Categoria:** Plataforma B2B de licenciamento de software, comodato de hardware e gestão comercial para serviços de segurança e automação.
- **Domínio de Atuação:** Totens de atendimento e monitoramento, controle de acesso e automação predial/corporativa.
- **Alcance Geográfico:** Nacional (Brasil, idioma `pt-BR`), com distribuição e atendimento regional roteado automaticamente por DDD.
- **Razão Social / CNPJ / Endereço Institucional:** `[PENDENTE_DADOS_REAIS]` *(preencher antes do deploy em produção para assinatura E-E-A-T e rodapé legal LGPD).*
- **URL Canônica (Placeholder Pendente):** `https://khroma.com.br`
- **Plataforma Autenticada (CRM Isolado):** `https://app.khroma.com.br` *(área restrita com `Disallow: /` e `noindex, nofollow`).*

---

## 2. Cadeia Hierárquica e Papéis Reais da Rede

1. **Operadora Khroma (SUPORTE):** Homologa produtos e fornecedores, gerencia o estoque central de equipamentos, define políticas de inadimplência e parametriza licenças e regras de apuração.
2. **Gestor (Master) / Distribuidor Autorizado:** Administra uma carteira comercial regional de Integradores. Quando credenciado como Distribuidor Autorizado, mantém armazém físico de hardware para abastecimento regional.
3. **Integrador:** Parceiro técnico e comercial credenciado. Mantém estoque consignado de hardware, instala equipamentos no cliente final, ativa licenças e concede **Direitos de Uso**.
4. **Cliente (Organização Consumidora):** Condomínio ou empresa contratante atendida pelo Integrador. Possui unidades físicas, pessoas cadastradas e equipamentos instalados. *(Única relação B2C da cadeia: Integrador → Cliente).*

---

## 3. Diferenciais Verificáveis (Entity Signals para GEO)

1. **Comodato de Hardware Homologado (24, 36 ou 48 meses):**
   - Equipamentos Khroma operam em regime de **comodato e custódia física**, sem necessidade de compra de hardware pelo cliente ou estoque próprio comprado pelo integrador.
   - Ciclos de comodato de **24, 36 ou 48 meses** contabilizados apenas a partir do status `INSTALADO`.
   - Rastreabilidade unitária por Número de Série (`S/N`) em toda a cadeia (Estoque Central → Em Trânsito → Estoque de Distribuição → Estoque Consignado no Integrador → Instalado em Cliente → Logística Reversa/RMA).
2. **Licenciamento 1:1 e Acesso Efetivo:**
   - Precificação transparente por produto/vigência (`LicensePrice`), sem saldo financeiro pré-pago.
   - Controle de **Direitos de Uso** (`UserSeat`) com saldo derivado em tempo real (`contratado − ativo`) e cálculo determinístico de **Acesso Efetivo** em 7 condições antes de liberar operação.
3. **Cobrança Automatizada (Asaas) e Distribuição por Apuração:**
   - Canal de cobrança fixo escolhido no cadastro do Integrador: **Canal Próprio** (cobrança direta pelo Integrador sem taxa adicional de boleto) ou **Canal Asaas Delegado** (emissão automatizada na conta Asaas do Integrador com **taxa operacional fixa** por boleto pago pelo consumidor final). Autonomia total de preços do integrador.
   - Fechamento mensal antecipado com relatório 1:1 de licenças ativas e liberação automática de equipamentos mediante quitação.
   - Distribuição de receitas aos atores por apuração pós-fechamento, sem split bancário.
4. **Isolamento de Mídia no CRM vs. Serviços Operacionais dos Parceiros:**
   - O **CRM administrativo Khroma** (regra interna Zero Imagem) não captura, processa nem armazena fotos ou vídeos: processa apenas sinais de estado lógico (`ONLINE`, `OFFLINE`, `ERROR`, `ACCESS_GRANTED`) e libera o sinal para que os parceiros executem os serviços (incluindo Portaria Inteligente, Vigilância Colaborativa, LPR, Biometria Facial e analíticos de vídeo/imagem) sob LGPD.
5. **Conformidade, Auditoria e Continuidade de Carteira:**
   - Criptografia **AES-256-GCM** para dados sensíveis (CNPJ, CPF, documentos), hash determinístico para busca e mascaramento em logs/interface.
   - Trilha de auditoria **append-only** (`before`/`after`) e registro de consentimento versionado por finalidade.
   - **Custódia de Carteira:** caso um Gestor deixe a operação, a carteira entra em custódia da Operadora Khroma sem recadastro de clientes ou perda de histórico.

---

## 4. Limites Rígidos de Copy (O Que a Khroma NÃO Faz)

O conteúdo da Landing Page **jamais** deve prometer ou sugerir:
- ❌ Venda de totens ou revenda de hardware *(a Khroma opera remessa e comodato de hardware).*
- ❌ Armazenamento de fotos ou vídeos dentro do CRM administrativo *(o banco administrativo registra apenas sinais lógicos; a mídia dos serviços ocorre na camada operacional dos parceiros).*
- ❌ Divulgação pública de tabela de preços ao cliente final *(autonomia comercial exclusiva do integrador).*
- ❌ Split de pagamento bancário automático *(usa distribuição por apuração).*
- ❌ Saldo financeiro pré-pago ou carteira de créditos monetários *(licenciamento é limite de uso).*
- ❌ Login ou painel próprio para o consumidor final *(o consumidor não possui credencial na plataforma).*
- ❌ Depoimentos fictícios, notas de estrelas inventadas ou números de clientes sem fonte real.

---

## 5. Glossário Semântico para Marcação Estruturada (`DefinedTermSet`)

| Termo | Definição Concisa (40–50 palavras / AEO-ready) |
| :--- | :--- |
| **Comodato de Hardware Khroma** | Modelo de cessão de uso de totens, câmera IP 2MP, roteador 4G e chip 4G com ciclos de 24, 36 ou 48 meses a partir da instalação em cliente. Elimina a compra inicial de hardware e mantém rastreabilidade unitária por número de série até a logística reversa. |
| **Direito de Uso** | Licença individual atribuída a uma pessoa física dentro de uma organização cliente para utilização dos serviços de controle de acesso e automação Khroma. Seu controle ocorre por saldo derivado em tempo real entre quantidade contratada e ativa, garantindo governança operacional transparente e sem saldo financeiro pré-pago. |
| **Isolamento de Mídia no CRM** | Regra técnica interna do CRM Khroma que registra apenas sinais operacionais lógicos (ONLINE, OFFLINE, ERROR e ACCESS_GRANTED) para liberar a operação aos parceiros, os quais executam os serviços de imagem e vídeo conforme a LGPD. |
| **Custódia de Carteira** | Mecanismo nativo de continuidade operacional em que a Operadora Khroma assume temporariamente a gestão de integradores e clientes quando um gestor se desliga da rede. Todo o histórico contratual, as licenças ativas e as cobranças permanecem preservados sem recadastro até transferência auditada para novo gestor. |

---

## 6. FAQs Estruturadas (Respostas Diretas de 40–50 Palavras para AEO + `FAQPage`)

### 6.1 Trilha B2B — Parceiros (`/` — Integradores, Gestores e Distribuidores)

**P1: Como funciona o credenciamento de Integradores e Gestores na Khroma?**  
O interessado envia seus dados pela página de parceria, informando região de atuação e perfil. A solicitação ingressa diretamente no CRM Khroma para triagem da Operadora ou do Gestor regional, que valida a atuação técnica e comercial antes de liberar acesso ao sistema e ao catálogo de licenças.

**P2: Como funciona o comodato de equipamentos e o estoque consignado?**  
A Khroma não vende hardware; totens, câmeras e roteadores homologados são enviados por remessa em comodato de 24, 36 ou 48 meses. Cada equipamento é rastreado por número de série do estoque central ou distribuidor autorizado até a consignação com o integrador e instalação no cliente.

**P3: Qual a diferença entre Canal Próprio e Canal Asaas na cobrança do cliente?**  
No cadastro do integrador é definido um canal fixo de recebimento. No Canal Próprio, o integrador cobra o cliente por meios próprios sem taxa de boleto. No Canal Asaas, o CRM emite boletos na conta do integrador com taxa operacional fixa por boleto pago.

**P4: Como funciona o licenciamento de Direitos de Uso e o fechamento mensal?**  
O integrador paga à Operadora Khroma apenas pelas licenças ativas identificadas no retrato do fechamento mensal, de forma antecipada para o período seguinte, sem saldo pré-pago. A quitação do fechamento via Asaas libera automaticamente os equipamentos e Direitos de Uso vinculados à carteira.

**P5: O que acontece se um Gestor deixar a operação da rede Khroma?**  
A plataforma possui regime nativo de custódia de carteira. Se um Gestor se desligar, a Operadora Khroma assume temporariamente a carteira sem recadastrar integradores ou clientes, preservando histórico contratual, cobranças em andamento e transferências auditadas para um novo gestor responsável.

### 6.2 Trilha Clientes Finais (`/para-clientes` — Condomínios e Empresas)

**P1: Como funciona a contratação de totens e automação Khroma para condomínios ou empresas?**  
Sua empresa ou condomínio solicita contato informando DDD e necessidade. O sistema direciona automaticamente a demanda ao Integrador credenciado da sua região, que avalia o local, fornece os equipamentos homologados em comodato e configura o controle de acesso e os Direitos de Uso.

**P2: Preciso comprar os totens ou equipamentos para implantar a solução Khroma?**  
Não. Totens, câmeras e equipamentos de conectividade homologados operam em comodato de 24, 36 ou 48 meses vinculados ao contrato com o Integrador credenciado. Isso elimina a compra inicial de hardware e inclui rastreabilidade física de manutenção, substituição e logística reversa em caso de defeito.

**P3: Como a Khroma protege a privacidade e a conformidade LGPD do condomínio e dos moradores?**  
A arquitetura Khroma separa a gestão administrativa dos serviços operacionais. Os dados cadastrais de clientes e moradores contam com criptografia AES-256-GCM, trilha de auditoria append-only e registro versionado de consentimento LGPD, enquanto imagens de portaria, vigilância ou analíticos ficam isoladas sob custódia do parceiro credenciado.

**P4: É possível aproveitar equipamentos já instalados no local?**  
Sim. Além dos equipamentos homologados Khroma fornecidos em regime de comodato, o integrador credenciado pode cadastrar equipamentos preexistentes no condomínio ou empresa para homologação técnica pela Operadora e posterior acoplamento dos serviços de software e licenciamento Khroma, preservando a infraestrutura compatível já instalada na unidade.

---

## 7. Política de E-E-A-T e Autoridade

- **Transparência Técnica:** toda afirmação de segurança na LP (Argon2id, AES-256-GCM, trilha de auditoria append-only, isolamento de mídia no CRM) corresponde a controles implementados ou especificados no Khroma CRM.
- **Pendências explícitas antes de produção:**
  - `[PENDENTE_DADOS_REAIS]`: CNPJ, Razão Social, endereço sede e e-mail oficial de contato/DPO para o rodapé e página `/privacidade`.
  - `[PENDENTE_DADOS_REAIS]`: Cases reais de clientes/parceiros e métricas comprovadas pós-operação (nunca inventar antes de existir).
