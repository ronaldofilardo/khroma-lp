export interface ValuePillar {
  title: string;
  summary: string;
}

export interface ComparisonRow {
  criterion: string;
  traditional: string;
  khroma: string;
}

export interface ComparisonTableContent {
  title: string;
  subtitle: string;
  headers: readonly [string, string, string];
  rows: readonly ComparisonRow[];
}

export const PILLARS_B2B: readonly ValuePillar[] = [
  {
    title: 'Fornecedor de Equipamentos de Ponta + IA Embarcada',
    summary:
      'Conte com totens, câmera IP 2MP e 4G em comodato (24, 36 ou 48 meses) combinados a serviços com IA embarcada (LPR, Biometria Facial, Mapa de Calor, Contador de Objetos, Humano, Garupa e Perímetro) sem imobilizar capital.',
  },
  {
    title: 'Carteira de Clientes Finais e Estoque por S/N',
    summary:
      'Gerencie toda a carteira de clientes finais (CPF ou CNPJ) e acompanhe o estoque de equipamentos por número de série (S/N) desde o cadastro até a instalação final.',
  },
  {
    title: 'Gateway Asaas Integrado e Licenças 1:1',
    summary:
      'Cadastre e gerencie licenças 1:1 sem saldo pré-pago (1ª cheia, 2ª acerto, 3ª+ recorrente) e cobre cada cliente via gateway Asaas integrado ou Canal Próprio.',
  },
  {
    title: 'Custódia de Carteira Sem Recadastro',
    summary:
      'Em caso de saída de um Master, a carteira passa para custódia temporária da Operadora KHROMA preservando contratos, histórico operacional e faturamentos até transferência auditada.',
  },
];

export const COMPARISON_B2B: ComparisonTableContent = {
  title: 'Comparativo operacional para parceiros de segurança e automação',
  subtitle:
    'Diferenças estruturais entre operações fragmentadas em planilhas e a gestão centralizada na plataforma KHROMA.',
  headers: ['Critério Operacional', 'Operação Tradicional', 'Plataforma KHROMA'],
  rows: [
    {
      criterion: 'Fornecedor e IA embarcada',
      traditional: 'Aquisição integral sem suporte contínuo e serviços de IA fragmentados em terceiros',
      khroma: 'Equipamentos de ponta em comodato (24, 36 ou 48 meses) com serviços de IA embarcada',
    },
    {
      criterion: 'Carteira e estoque de equipamentos',
      traditional: 'Planilhas soltas para clientes, estoque e instalação sem histórico',
      khroma: 'CRM único com gestão da carteira de clientes finais e estoque de equipamentos por S/N',
    },
    {
      criterion: 'Gestão de cobrança e licenças',
      traditional: 'Boleto manual fora do sistema e conferência paralela de licenças',
      khroma: 'Gateway Asaas integrado para cobrar cada cliente (ou Canal Próprio) e licenças 1:1 sem saldo pré-pago',
    },
    {
      criterion: 'Isolamento de dados e LGPD',
      traditional: 'Sistemas administrativos misturando arquivos de mídia com dados cadastrais',
      khroma: 'CRM administrativo isolado com sinais lógicos; mídia operada exclusivamente na camada do parceiro',
    },
    {
      criterion: 'Continuidade de carteira',
      traditional: 'Risco de perda de base e recadastro manual na troca de gestão',
      khroma: 'Custódia nativa pela Operadora preservando todo o histórico',
    },
  ],
};
