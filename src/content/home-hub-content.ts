import type { HeroContent } from './hero-b2b-content';
import type { CatalogTableRow } from '@/modules/catalog/components/CatalogSummaryTable';
export {
  HOME_BUSINESS_AREAS,
  HOME_ECOSYSTEM_FRONTS,
  type BusinessAreaCard,
  type EcosystemFrontCard,
} from './home-ecosystem-content';

export const HOME_HERO_CONTENT: HeroContent = {
  eyebrow: 'Ecossistema de tecnologia e automação',
  headline:
    'Somos um ecossistema de soluções inteligentes que reúne softwares analíticos para automação, segurança, gestão e eficiência operacional.',
  subtitle:
    'Nascemos no entendimento de que a automação, em geral, deixou de ser um luxo futurista, se tornando uma necessidade prática no cotidiano, gerando conforto, segurança, economia e valor ao seu patrimônio.',
  trustNote: 'Identidade institucional conectando Clientes, Parceiros, Soluções e Equipamentos',
};

export const ROLE_COMPARISON_ROWS: readonly CatalogTableRow[] = [
  {
    code: 'MASTER / DISTRIBUIDOR',
    name: 'Desenvolve territórios, mercados e redes de integradores pelo CRM KHROMA',
    primaryColumn: 'Cadastra integradores no CRM KHROMA, qualifica leads e acompanha apuração',
    secondaryColumn: 'Acesso regional ao CRM KHROMA (atuação B2B sem atendimento direto na ponta)',
  },
  {
    code: 'INTEGRADOR',
    name: 'Leva as soluções ao mercado, constrói carteira e relacionamentos recorrentes',
    primaryColumn: 'Controla estoque de equipamentos por S/N, licenças 1:1 e instalação final',
    secondaryColumn: 'CRM completo + cobrança por cliente via gateway Asaas integrado ou Canal Próprio',
  },
  {
    code: 'CLIENTE FINAL',
    name: 'Recebe a tecnologia e experimenta o valor das soluções em sua operação',
    primaryColumn: 'Atendimento regional conforme segmento via CPF ou CNPJ',
    secondaryColumn: 'Sem login no CRM · Triagem e encaminhamento centralizados na KHROMA',
  },
];
