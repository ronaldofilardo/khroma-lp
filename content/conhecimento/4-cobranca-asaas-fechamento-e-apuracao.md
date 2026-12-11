---
dateModified: 2026-12-11
version: "1.1"
---

# 4. Cobrança, Gateway Asaas Integrado, Fechamento e Apuração

> **Em resumo:** O CRM Khroma opera integrado nativamente à plataforma de pagamento Asaas para ajudar o integrador na gestão de cobrança de cada cliente (ou via Canal Próprio), operando sem saldo pré-pago: 1ª licença cheia na ativação, acerto pró-rata na 2ª e recorrência da 3ª em diante.

## Como Funciona o Ciclo Sem Saldo Pré-Pago (Exemplo Prático)

Imagine que um integrador ative um serviço em um condomínio no **dia 10**, mas o cliente tenha escolhido o **dia 25** como data fixa de vencimento da mensalidade:

| Etapa do Ciclo | O que acontece na prática | Regra aplicada |
| :--- | :--- | :--- |
| **1ª Cobrança (Ativação)** | Emitida no ato da ativação (dia 10). | **1ª licença cheia** para liberar imediatamente o serviço. |
| **2ª Cobrança (Acerto)** | Emitida no ciclo seguinte antes da recorrência fixa. | **Acerto proporcional (pró-rata)** ajustando os dias entre a ativação (dia 10) e o vencimento escolhido (dia 25). |
| **3ª Cobrança em diante** | Todo dia 25 dos meses seguintes. | **Recorrência mensal contínua** dos serviços ativos no cliente. |

Esse modelo evita que o parceiro precise imobilizar capital em saldo pré-pago sem uso e alinha todas as cobranças da carteira à data escolhida por cada cliente.

## Escolha Fixa de Canal de Recebimento

| Modalidade | Como o Integrador Cobra o Cliente | Custo Operacional de Boleto |
| :--- | :--- | :--- |
| **Canal Próprio** | O integrador emite cobranças por meios financeiros próprios, mantendo gestão externa da régua. | Sem taxa adicional de boleto pela plataforma |
| **Gateway Asaas Integrado** | O CRM opera integrado à plataforma de pagamento Asaas na conta do integrador, facilitando emissão de boletos, conciliação e controle de cobrança de cada cliente no painel. | Taxa operacional fixa por boleto pago |

## Liberação e Apuração

1. A quitação da cobrança libera automaticamente os equipamentos e [Direitos de Uso](/conhecimento/3-licenciamento-direitos-de-uso-e-acesso-efetivo) vinculados à carteira.
2. Os repasses internos aos gestores e parceiros da cadeia ocorrem por **apuração transparente após confirmação de pagamento**, sem uso de split bancário automático.

## Perguntas Frequentes

### O integrador pode alternar entre Canal Próprio e gateway Asaas depois do cadastro?
A modalidade de cobrança é definida de forma fixa no credenciamento para preservar consistência fiscal e operacional da carteira.

### A Khroma tabela o valor que o integrador cobra do cliente final?
Não. O valor da mensalidade cobrado de residências, condomínios, empresas ou indústrias (CPF ou CNPJ) é definido exclusivamente pelo integrador regional. Veja mais em [Formação de Valor](/conhecimento/9-como-funciona-formacao-de-valor-sem-tabela-publica) e [/servicos](/servicos).
