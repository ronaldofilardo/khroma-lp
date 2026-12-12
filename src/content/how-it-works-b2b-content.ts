export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface HowItWorksContent {
  questionHeading: string;
  directAnswer: string;
  steps: readonly HowItWorksStep[];
}

export interface TrustPillar {
  title: string;
  description: string;
}

export const HOW_IT_WORKS_B2B: HowItWorksContent = {
  questionHeading: 'Como funciona a operação de um parceiro na plataforma KHROMA?',
  directAnswer:
    'Após aprovação pela Operadora ou Master, o integrador acessa o CRM KHROMA para cadastrar o cliente final, acompanhar o estoque consignado por número de série, fazer a instalação em comodato, gerenciar licenças 1:1 e controlar a cobrança de cada cliente via gateway Asaas integrado ou Canal Próprio.',
  steps: [
    {
      stepNumber: '01',
      title: 'Credenciamento e cadastro do cliente',
      description: 'Após aprovação, cadastre clientes (Condomínio, Empresa, Indústria ou Residência — CPF/CNPJ) direto no CRM.',
    },
    {
      stepNumber: '02',
      title: 'Acompanhamento de estoque por S/N',
      description: 'Solicite remessas e acompanhe o estoque consignado por número de série até a saída para instalação.',
    },
    {
      stepNumber: '03',
      title: 'Instalação final e gestão de licenças',
      description: 'Conclua a instalação em comodato (24, 36 ou 48 meses) e gerencie licenças e serviços ativos de cada unidade.',
    },
    {
      stepNumber: '04',
      title: 'Cobrança por cliente via Asaas e ciclo 1:1',
      description: 'Gerencie cobranças por cliente com gateway Asaas integrado (ou Canal Próprio) e ciclo 1ª cheia, 2ª acerto, 3ª+ recorrente.',
    },
  ],
};

export const TRUST_AUTHORITY_ITEMS: readonly TrustPillar[] = [
  {
    title: 'Isolamento entre CRM e Serviços',
    description:
      'O CRM administrativo trafega apenas sinais lógicos (ONLINE, OFFLINE, ERROR, ACCESS_GRANTED), mantendo os fluxos de vídeo e analíticos isolados na camada operacional dos parceiros.',
  },
  {
    title: 'Criptografia AES-256-GCM',
    description:
      'Dados cadastrais sensíveis protegidos em repouso com busca determinística por hash e mascaramento em interface.',
  },
  {
    title: 'Auditoria Append-Only',
    description:
      'Registro imutável de estado anterior e posterior em alterações críticas de carteira, contratos e faturamento.',
  },
  {
    title: 'Conformidade LGPD Nativa',
    description:
      'Consentimento versionado por finalidade e isolamento rígido de dados entre organizações atendidas.',
  },
];
