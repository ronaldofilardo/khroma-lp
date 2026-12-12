import type { FaqEntry } from '@/modules/seo/graph-b2b-builder';

export const HOME_KEY_TAKEAWAYS: readonly string[] = [
  'Três frentes integradas: KHROMA One (soluções e inteligência), KHROMA Indústria (desenvolvimento, fabricação e fornecimento de equipamentos) e ORBITAL (rede comercial de parceiros).',
  'Separação clara de atuação: a relação B2B ocorre entre a KHROMA e parceiros Master e Integradores; cada Integrador atende clientes finais B2B ou B2C na ponta.',
  'Modelos comerciais flexíveis por equipamento (comercialização, locação ou comodato B2B) e licenciamento 1:1 sem saldo pré-pago no CRM integrado ao pacote ORBITAL.',
  'Triagem centralizada na KHROMA e governança LGPD com isolamento entre dados cadastrais no CRM e mídia operacional nos parceiros regionais.',
];

export const HOME_FAQ_ENTRIES: readonly FaqEntry[] = [
  {
    question: 'O que é a KHROMA & Co.?',
    answer:
      'A KHROMA & Co. é um ecossistema de tecnologia com três frentes integradas: a KHROMA One desenvolve soluções inteligentes de portaria, segurança e automação; a KHROMA Indústria fabrica e fornece os equipamentos físicos; e a rede ORBITAL conecta parceiros Master e Integradores ao mercado regional.',
  },
  {
    question: 'Quem pode ser parceiro da KHROMA & Co.?',
    answer:
      'Empresas interessadas em desenvolver mercados regionais como parceiro Master ou em implantar e atender clientes finais como Integrador credenciado. Toda solicitação enviada pela página ORBITAL passa por triagem direta da equipe KHROMA antes da habilitação operacional, do acesso ao CRM integrado e da ativação da carteira.',
  },
  {
    question: 'Sou cliente final. Como solicito atendimento na minha região?',
    answer:
      'Condomínios, residências, empresas, indústrias, comércios e propriedades rurais enviam o formulário na página Clientes informando o segmento de interesse, a cidade/estado e uma breve descrição da necessidade. A KHROMA realiza a triagem inicial e encaminha o atendimento para o parceiro regional adequado ao projeto.',
  },
];
