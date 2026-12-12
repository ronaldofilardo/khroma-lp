import type { ComparisonTableContent } from './pillars-b2b-content';

export const COMPARISON_GESTOR: ComparisonTableContent = {
  title: 'Por que gerir sua rede de integradores no CRM KHROMA',
  subtitle:
    'Comparação direta entre acompanhar parceiros em planilhas soltas e operar tudo na plataforma CRM KHROMA.',
  headers: ['Desafio do Master', 'Gestão Manual / Planilhas', 'Plataforma CRM KHROMA'],
  rows: [
    {
      criterion: 'Gestão de integradores e coordenadores',
      traditional: 'Cadastros espalhados sem visão unificada de leads e carteira',
      khroma: 'Gestão centralizada de integradores, leads regionais e licenças ativas no CRM KHROMA',
    },
    {
      criterion: 'Estoque regional e abastecimento',
      traditional: 'Controle manual de remessas sem rastreio unitário por série',
      khroma: 'Estoque de Distribuição opcional com rastreio por número de série (S/N)',
    },
    {
      criterion: 'Apuração financeira',
      traditional: 'Conferência manual de fechamentos e repasses sem trilha única',
      khroma: 'Apuração transparente e auditável sobre licenças quitadas, sem split bancário',
    },
    {
      criterion: 'Continuidade da carteira',
      traditional: 'Risco de perda de base e recadastro em trocas operacionais',
      khroma: 'Custódia nativa pela Operadora preservando contratos e todo o histórico',
    },
  ],
};
