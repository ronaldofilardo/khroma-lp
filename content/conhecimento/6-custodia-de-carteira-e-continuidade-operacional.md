---
version: "2.0"
dateModified: "2026-12-16"
description: "Entenda como a Custódia de Carteira protege Integradores e Clientes Finais caso um parceiro Master deixe a rede, sem recadastro nem interrupção."
---

# 6. Custódia de Carteira e Continuidade Operacional

> **Em resumo:** A Custódia de Carteira é um mecanismo nativo da plataforma KHROMA que protege Integradores e Clientes Finais caso um parceiro Master se desligue da rede, preservando contratos, equipamentos, licenças ativas e cobranças sem exigir recadastro.

## O Risco de Ruptura em Redes Tradicionais

Em estruturas comerciais convencionais baseadas em planilhas ou contratos isolados, a saída de um distribuidor ou parceiro regional intermediário costuma gerar paralisação de suporte, perda de histórico de instalações, necessidade de assinar novos termos e risco de interrupção no [controle de acesso de condomínios e empresas](/para-clientes).

## Como a Custódia Nativa Opera no CRM KHROMA

Na arquitetura ORBITAL, a continuidade da operação é garantida diretamente no nível da plataforma:

1. **Assunção Temporária pela Operadora KHROMA:** se um parceiro Master deixar a rede, toda a carteira de Integradores e clientes finais vinculados passa temporariamente para a gestão direta da Operadora KHROMA.
2. **Preservação Integral do Histórico:** permanecem intactos os cadastros de clientes, equipamentos rastreados por S/N, [licenças ativas](/conhecimento/3-licenciamento-direitos-de-uso-e-acesso-efetivo), faturas e históricos de apuração.
3. **Transferência Auditada para Novo Master:** quando um novo parceiro Master assume a região, a migração da carteira ocorre dentro do próprio CRM com registro imutável (`append-only`) de estado anterior e posterior.

## Benefícios Práticos Para Cada Participante

| Participante | Garantia Durante a Transição |
| :--- | :--- |
| **Cliente Final** | Portaria, vigilância, LPR, biometria facial e analíticos continuam funcionando sem interrupção nem assinatura de novo cadastro |
| **Integrador** | Mantém sua carteira, estoque consignado por S/N, canal de cobrança (Asaas ou Canal Próprio) e autonomia comercial |
| **Operadora KHROMA** | Preserva a continuidade do atendimento regional e a integridade auditável dos contratos da rede |

## Perguntas Frequentes

### O cliente final precisa assinar tudo de novo se o parceiro Master mudar?
Não. A custódia nativa preserva o cadastro do Integrador e dos clientes finais sem interrupção dos serviços nem recadastro obrigatório.

### As licenças 1:1 e os equipamentos instalados param durante a transição?
Não. Todos os equipamentos instalados e licenças ativas continuam operando normalmente sob supervisão temporária da Operadora KHROMA até a habilitação do novo Master regional.

### A troca de gestão regional altera o canal de cobrança configurado pelo Integrador?
Não. O canal fixo do Integrador (Canal Próprio ou Gateway Asaas integrado) e os vínculos com sua carteira permanecem preservados durante toda a custódia.

## Referências Relacionadas

- Entenda a cadeia de papéis em [Visão Geral e Cadeia Hierárquica](/conhecimento/1-visao-geral-e-cadeia-hierarquica).
- Veja como os dados ficam protegidos em [Segurança, LGPD e Arquitetura do CRM](/conhecimento/5-seguranca-lgpd-e-arquitetura-crm).
- Conheça o programa para parceiros Master e Distribuidores em [KHROMA para Master](/para-gestores).
