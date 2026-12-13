export interface KnowledgeTeaserLink {
  readonly href: string;
  readonly label: string;
  readonly note: string;
}

export interface KnowledgeTeaserContent {
  readonly title: string;
  readonly links: readonly KnowledgeTeaserLink[];
}

export const KNOWLEDGE_TEASERS = {
  home: {
    title: 'Guias técnicos do ecossistema KHROMA',
    links: [
      { href: '/conhecimento/1-visao-geral-e-cadeia-hierarquica', label: 'Visão Geral e Cadeia Hierárquica KHROMA', note: 'Papéis da Operadora, Master, Integrador e Cliente Final e como a rede ORBITAL se organiza.' },
      { href: '/conhecimento/7-catalogo-de-servicos-e-analiticos-ia', label: 'Catálogo de Serviços e Analíticos de IA', note: 'Portaria inteligente, LPR, biometria facial e analíticos de IA explicados módulo a módulo.' },
      { href: '/conhecimento/5-seguranca-lgpd-e-arquitetura-crm', label: 'Segurança, LGPD e Arquitetura de Dados do CRM', note: 'Criptografia, auditoria e isolamento entre dados administrativos e mídia sob LGPD.' },
    ],
  },
  clientes: {
    title: 'Guias para condomínios e empresas',
    links: [
      { href: '/conhecimento/5-seguranca-lgpd-e-arquitetura-crm', label: 'Segurança, LGPD e Arquitetura de Dados do CRM', note: 'Como a arquitetura KHROMA protege dados de condomínios, empresas e moradores.' },
      { href: '/conhecimento/10-comparativo-comodato-b2b-compra-e-licenca-mensal', label: 'Comparativo: Comodato B2B, Compra e Licença Mensal', note: 'Diferenças entre comodato B2B, compra de equipamentos e licença mensal de software.' },
      { href: '/conhecimento/8-equipamentos-em-comodato-e-conectividade-4g', label: 'Equipamentos KHROMA Indústria e Conectividade 4G', note: 'Totens, câmeras IP e conectividade 4G disponíveis para implantação via integrador.' },
    ],
  },
  gestores: {
    title: 'Guias para Masters e Distribuidores',
    links: [
      { href: '/conhecimento/6-custodia-de-carteira-e-continuidade-operacional', label: 'Custódia de Carteira e Continuidade Operacional', note: 'O que acontece com a carteira quando um Master sai da rede, sem recadastro.' },
      { href: '/conhecimento/4-cobranca-asaas-fechamento-e-apuracao', label: 'Cobrança, Gateway Asaas Integrado e Apuração', note: 'Canal Próprio ou Asaas, fechamento mensal e distribuição por apuração sem split.' },
      { href: '/conhecimento/1-visao-geral-e-cadeia-hierarquica', label: 'Visão Geral e Cadeia Hierárquica KHROMA', note: 'Papéis da Operadora, Master, Integrador e Cliente Final na cadeia hierárquica.' },
    ],
  },
  integradores: {
    title: 'Guias para Integradores',
    links: [
      { href: '/conhecimento/11-como-se-credenciar-integrador-ou-gestor', label: 'Como se Credenciar como Integrador ou Master KHROMA', note: 'Passo a passo de solicitação, triagem, escolha de cobrança e início no CRM.' },
      { href: '/conhecimento/9-como-funciona-formacao-de-valor-sem-tabela-publica', label: 'Como Funciona a Formação de Valor Sem Tabela Pública', note: 'Por que o integrador define o preço e como opera o ciclo sem saldo pré-pago.' },
      { href: '/conhecimento/3-licenciamento-direitos-de-uso-e-acesso-efetivo', label: 'Licenciamento 1:1, Direitos de Uso e Acesso Efetivo', note: '1ª licença cheia, acerto pró-rata na 2ª e recorrência mensal da 3ª em diante.' },
    ],
  },
  parceiros: {
    title: 'Guias da rede ORBITAL',
    links: [
      { href: '/conhecimento/11-como-se-credenciar-integrador-ou-gestor', label: 'Como se Credenciar como Integrador ou Master KHROMA', note: 'Passo a passo de solicitação, triagem e liberação de acesso ao sistema.' },
      { href: '/conhecimento/1-visao-geral-e-cadeia-hierarquica', label: 'Visão Geral e Cadeia Hierárquica KHROMA', note: 'Papéis da Operadora, Master, Integrador e Cliente Final e os fluxos da rede.' },
      { href: '/conhecimento/6-custodia-de-carteira-e-continuidade-operacional', label: 'Custódia de Carteira e Continuidade Operacional', note: 'Continuidade operacional e custódia da carteira em caso de saída de um Master.' },
    ],
  },
  solucoes: {
    title: 'Guias de soluções e serviços',
    links: [
      { href: '/conhecimento/7-catalogo-de-servicos-e-analiticos-ia', label: 'Catálogo de Serviços e Analíticos de IA', note: 'Portaria, vigilância colaborativa, LPR, biometria e perimetral com códigos KMS.' },
      { href: '/conhecimento/1-visao-geral-e-cadeia-hierarquica', label: 'Visão Geral e Cadeia Hierárquica KHROMA', note: 'Como soluções, equipamentos e a rede comercial se conectam por segmento.' },
      { href: '/conhecimento/5-seguranca-lgpd-e-arquitetura-crm', label: 'Segurança, LGPD e Arquitetura de Dados do CRM', note: 'Segurança e LGPD por trás das soluções residenciais, corporativas e agropecuárias.' },
    ],
  },
  equipamentos: {
    title: 'Guias de equipamentos e comodato',
    links: [
      { href: '/conhecimento/8-equipamentos-em-comodato-e-conectividade-4g', label: 'Equipamentos KHROMA Indústria e Conectividade 4G', note: 'Totens, câmera IP 2MP e conectividade 4G em comercialização, locação ou comodato.' },
      { href: '/conhecimento/2-comodato-de-hardware-e-rastreabilidade-sn', label: 'Comodato de Hardware e Rastreabilidade por S/N', note: 'Regras do comodato de 24, 36 ou 48 meses e rastreabilidade por número de série.' },
      { href: '/conhecimento/10-comparativo-comodato-b2b-compra-e-licenca-mensal', label: 'Comparativo: Comodato B2B, Compra e Licença Mensal', note: 'Comparativo entre comodato B2B, compra tradicional e assinatura de software.' },
    ],
  },
  servicos: {
    title: 'Guias técnicos de serviços',
    links: [
      { href: '/conhecimento/7-catalogo-de-servicos-e-analiticos-ia', label: 'Catálogo de Serviços e Analíticos de IA', note: 'Catálogo completo de serviços KHROMA com códigos, públicos e forma de execução.' },
      { href: '/conhecimento/5-seguranca-lgpd-e-arquitetura-crm', label: 'Segurança, LGPD e Arquitetura de Dados do CRM', note: 'Isolamento entre CRM e camada de mídia e controles técnicos de proteção de dados.' },
    ],
  },
} satisfies Record<string, KnowledgeTeaserContent>;
