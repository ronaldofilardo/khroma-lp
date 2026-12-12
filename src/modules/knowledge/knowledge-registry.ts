export interface KnowledgeModuleMeta {
  readonly slug: string;
  readonly fileName: string;
  readonly title: string;
  readonly summary: string;
  readonly status: 'publicado';
  readonly openQuestions: readonly string[];
}

export const KNOWLEDGE_MODULES: readonly KnowledgeModuleMeta[] = [
  {
    slug: '1-visao-geral-e-cadeia-hierarquica', fileName: '1-visao-geral-e-cadeia-hierarquica.md',
    title: 'Visão Geral e Cadeia Hierárquica KHROMA',
    summary: 'Papéis da Operadora, Master (Gestor no CRM KHROMA), Integrador e Cliente Final.',
    status: 'publicado', openQuestions: [],
  },
  {
    slug: '2-comodato-de-hardware-e-rastreabilidade-sn', fileName: '2-comodato-de-hardware-e-rastreabilidade-sn.md',
    title: 'Comodato de Hardware e Rastreabilidade por S/N',
    summary: 'Comodato B2B de 24, 36 ou 48 meses por S/N vs. licença mensal ao cliente final.',
    status: 'publicado', openQuestions: [],
  },
  {
    slug: '3-licenciamento-direitos-de-uso-e-acesso-efetivo', fileName: '3-licenciamento-direitos-de-uso-e-acesso-efetivo.md',
    title: 'Licenciamento 1:1, Direitos de Uso e Acesso Efetivo',
    summary: 'Sem saldo pré-pago: 1ª licença cheia, 2ª acerto pró-rata, 3ª+ recorrente.',
    status: 'publicado', openQuestions: [],
  },
  {
    slug: '4-cobranca-asaas-fechamento-e-apuracao', fileName: '4-cobranca-asaas-fechamento-e-apuracao.md',
    title: 'Cobrança, Gateway Asaas Integrado e Apuração',
    summary: 'Canal Próprio ou gateway Asaas integrado por cliente, ciclo 1ª/2ª/3ª cobrança.',
    status: 'publicado', openQuestions: [],
  },
  {
    slug: '5-seguranca-lgpd-e-arquitetura-crm', fileName: '5-seguranca-lgpd-e-arquitetura-crm.md',
    title: 'Segurança, LGPD e Arquitetura de Dados do CRM',
    summary: 'Criptografia AES-256-GCM, Argon2id, auditoria e isolamento entre CRM e mídia.',
    status: 'publicado', openQuestions: ['Validar canal oficial de DPO antes do go-live.'],
  },
  {
    slug: '6-custodia-de-carteira-e-continuidade-operacional', fileName: '6-custodia-de-carteira-e-continuidade-operacional.md',
    title: 'Custódia de Carteira e Continuidade Operacional',
    summary: 'Assunção temporária pela Operadora na saída de parceiros Master sem recadastro.',
    status: 'publicado', openQuestions: [],
  },
  {
    slug: '7-catalogo-de-servicos-e-analiticos-ia', fileName: '7-catalogo-de-servicos-e-analiticos-ia.md',
    title: 'Catálogo de Serviços e Analíticos de IA',
    summary: 'Portaria Inteligente, Vigilância Colaborativa, LPR, Biometria Facial e Perimetral.',
    status: 'publicado', openQuestions: [],
  },
  {
    slug: '8-equipamentos-em-comodato-e-conectividade-4g', fileName: '8-equipamentos-em-comodato-e-conectividade-4g.md',
    title: 'Equipamentos KHROMA Indústria e Conectividade 4G',
    summary: 'Totens, câmera IP 2MP e conectividade 4G em comercialização, locação ou comodato.',
    status: 'publicado', openQuestions: [],
  },
  {
    slug: '9-como-funciona-formacao-de-valor-sem-tabela-publica', fileName: '9-como-funciona-formacao-de-valor-sem-tabela-publica.md',
    title: 'Como Funciona a Formação de Valor Sem Tabela Pública',
    summary: 'Por que o integrador define o preço ao cliente e como opera o ciclo sem saldo pré-pago.',
    status: 'publicado', openQuestions: [],
  },
  {
    slug: '10-comparativo-comodato-b2b-compra-e-licenca-mensal', fileName: '10-comparativo-comodato-b2b-compra-e-licenca-mensal.md',
    title: 'Comparativo: Comodato B2B, Compra e Licença Mensal',
    summary: 'Diferenças entre comodato B2B, compra tradicional e assinatura de software puro.',
    status: 'publicado', openQuestions: [],
  },
  {
    slug: '11-como-se-credenciar-integrador-ou-gestor', fileName: '11-como-se-credenciar-integrador-ou-gestor.md',
    title: 'Como se Credenciar como Integrador ou Master KHROMA',
    summary: 'Passo a passo de solicitação, triagem, escolha de cobrança e início no CRM.',
    status: 'publicado', openQuestions: [],
  },
];
