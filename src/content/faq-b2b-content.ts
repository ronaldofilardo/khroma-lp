import type { FaqEntry } from '@/modules/seo/graph-b2b-builder';

export const FAQ_B2B_ENTRIES: readonly FaqEntry[] = [
  {
    question: 'Como funciona o credenciamento e a plataforma do Integrador na KHROMA?',
    answer:
      'O interessado envia seus dados pela página informando região de atuação e contato. Após triagem da Operadora ou do Master regional, recebe acesso ao CRM KHROMA para cadastrar clientes finais, acompanhar estoque, gerenciar licenças, concluir instalações em comodato e cobrar via Asaas ou Canal Próprio.',
  },
  {
    question: 'Como funciona a disponibilização de equipamentos e o estoque consignado?',
    answer:
      'Os equipamentos da KHROMA Indústria atendem aos modelos de comercialização, locação ou comodato de 24, 36 ou 48 meses conforme o produto. Cada dispositivo elegível é rastreado por número de série do estoque central ou distribuidor autorizado até a consignação com o integrador e instalação final.',
  },
  {
    question: 'Como o CRM integrado ao gateway Asaas ajuda na cobrança de cada cliente?',
    answer:
      'No cadastro você escolhe Canal Próprio (sem taxa de boleto) ou integração com a plataforma de pagamento Asaas. Pelo gateway Asaas integrado ao CRM, o sistema emite boletos na sua conta e organiza a gestão e conciliação de cobrança por cliente, com taxa fixa por boleto pago.',
  },
  {
    question: 'Como funciona o licenciamento 1:1 sem saldo pré-pago e o ciclo de cobrança?',
    answer:
      'Sem saldo financeiro pré-pago. Na ativação do serviço, o parceiro paga a 1ª licença cheia; na 2ª cobrança ocorre o acerto proporcional (pró-rata) conforme o dia de vencimento escolhido; e da 3ª em diante segue a recorrência mensal contínua enquanto o serviço permanecer ativo.',
  },
  {
    question: 'O integrador tem autonomia para definir o preço cobrado dos seus clientes?',
    answer:
      'Sim. A KHROMA não tabela nem interfere no valor comercial repassado pelo integrador a condomínios, empresas, indústrias ou residências (CPF ou CNPJ). Cada integrador define livremente sua precificação e margem conforme os custos locais de instalação e suporte, pagando à Operadora apenas as licenças ativas.',
  },
];
