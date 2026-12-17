---
version: "2.0"
dateModified: "2026-12-16"
description: "Veja como funciona o licenciamento 1:1 sem saldo pré-pago no CRM KHROMA: 1ª licença cheia, acerto pró-rata na 2ª e recorrência mensal da 3ª em diante."
---

# 3. Licenciamento 1:1, Direitos de Uso e Acesso Efetivo

> **Em resumo:** O CRM KHROMA opera licenciamento 1:1 sem saldo financeiro pré-pago: a ativação gera a 1ª licença cheia, a 2ª cobrança realiza o acerto proporcional (pró-rata) até o vencimento escolhido e a partir da 3ª segue a recorrência mensal contínua.

## Como Funciona o Licenciamento 1:1 Sem Saldo Pré-Pago

Em modelos tradicionais, o integrador precisa comprar pacotes antecipados de créditos mesmo antes de concluir a venda ou a instalação. No ecossistema ORBITAL, o CRM KHROMA vincula cada licença diretamente à ativação real do cliente (`1:1`), eliminando capital parado em carteira pré-paga:

| Etapa do Ciclo | Momento de Emissão | Regra Financeira e Operacional |
| :--- | :--- | :--- |
| **1ª Cobrança (Ativação)** | No ato em que o serviço é ativado no cliente | Cobra-se a **1ª licença cheia** para liberação imediata do Direito de Uso |
| **2ª Cobrança (Acerto Pró-Rata)** | No ciclo seguinte antes da data fixa escolhida | Calcula-se o **acerto proporcional** entre o dia da ativação e o dia de vencimento fixo do cliente |
| **3ª Cobrança em Diante** | Todo mês na data de vencimento escolhida | **Recorrência mensal contínua** enquanto o serviço permanecer ativo |

## Exemplo Prático de Ativação e Pró-Rata

Considere um Integrador que ativa a [Portaria Inteligente](/servicos) (`KMS-0102`) em um condomínio no **dia 10**, mas o síndico escolheu o **dia 25** como data padrão de vencimento mensal:

1. **Dia 10 (Ativação):** é gerada a 1ª licença cheia, liberando imediatamente os acessos e sinais operacionais do condomínio.
2. **Ciclo seguinte (Acerto):** a 2ª cobrança ajusta exatamente a diferença proporcional de dias entre o dia 10 e o dia 25, alinhando a conta ao calendário do cliente.
3. **Meses seguintes (Recorrência):** a partir da 3ª cobrança, todas as faturas vencem regularmente todo dia 25 sem ajustes manuais.

## Direitos de Uso e Validação de Acesso Efetivo

O controle de **Direitos de Uso** acompanha em tempo real o saldo derivado entre o volume contratado e os acessos ativos na organização cliente. Antes de liberar um sinal operacional para o serviço executado pelo parceiro, o CRM valida de forma determinística sete condições de integridade (vigência do contrato, status do equipamento, adimplência do ciclo, permissões do titular e estado da licença).

## Substituição de Hardware Sem Perda de Licenças

Quando um totem ou câmera precisa de troca técnica por manutenção ou RMA, o vínculo da licença 1:1 acompanha o cliente final e é transferido para o novo número de série (`S/N`) dentro do mesmo registro, evitando recadastro manual de moradores ou colaboradores.

## Perguntas Frequentes

### Preciso depositar saldo pré-pago antes de cadastrar clientes no CRM?
Não. Não existe saldo financeiro pré-pago nem carteira de créditos na KHROMA. O Integrador só passa pelo ciclo de licenciamento quando ativa um cliente real.

### Como funciona o controle para múltiplos clientes em uma mesma carteira?
Cada cliente cadastrado pelo Integrador (via CPF ou CNPJ) mantém suas próprias licenças 1:1, datas de vencimento e serviços vinculados, permitindo ativar, suspender ou ampliar módulos de forma independente.

### O que acontece se um cliente atrasar o pagamento ou for suspenso?
A validação de Acesso Efetivo reflete o status de regularidade do ciclo, suspendendo ou liberando automaticamente o sinal lógico dos serviços conforme a política configurada na rede.

## Referências Relacionadas

- Veja o exemplo completo com Gateway Asaas e Canal Próprio em [Cobrança, Asaas e Apuração](/conhecimento/4-cobranca-asaas-fechamento-e-apuracao).
- Consulte a lista completa de serviços vinculáveis em [Catálogo de Serviços e IA](/conhecimento/7-catalogo-de-servicos-e-analiticos-ia).
- Compare as soluções licenciáveis por segmento em [Soluções KHROMA ONE](/solucoes) e o catálogo técnico em [Serviços KHROMA](/servicos).
