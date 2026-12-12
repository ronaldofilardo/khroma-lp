import type { HeroContent } from './hero-b2b-content';
import type { CatalogTableRow } from '@/modules/catalog/components/CatalogSummaryTable';

export interface BusinessAreaCard {
  id: string;
  title: string;
  summary: string;
  href: string;
}

export interface EcosystemFrontCard {
  id: string;
  brand: string;
  pageLabel: string;
  summary: string;
  href: string;
  ctaLabel: string;
}

export const HOME_HERO_CONTENT: HeroContent = {
  eyebrow: 'KHROMA & Co. · Ecossistema de tecnologia e automação',
  headline: 'KHROMA & Co.: soluções inteligentes de automação, equipamentos e rede de parceiros em todo o Brasil',
  subtitle:
    'A KHROMA & Co. é um ecossistema de tecnologia que desenvolve soluções inteligentes, equipamentos e oportunidades de negócios para diferentes segmentos do mercado.',
  primaryCta: { label: 'Conhecer soluções (KHROMA One)', href: '/solucoes' },
  secondaryCta: { label: 'Falar com a KHROMA', href: '/para-clientes#formulario' },
  trustNote: 'KHROMA & Co.: identidade institucional conectando Clientes, Parceiros, Soluções e Equipamentos',
};

export const HOME_BUSINESS_AREAS: readonly BusinessAreaCard[] = [
  {
    id: 'residenciais',
    title: 'Soluções residenciais',
    summary: 'Portaria inteligente, automação e segurança.',
    href: '/para-clientes',
  },
  {
    id: 'corporativas',
    title: 'Soluções corporativas',
    summary: 'Indústria 5.0 e Comércio Inteligente.',
    href: '/solucoes#corporativo',
  },
  {
    id: 'agropecuarias',
    title: 'Soluções agropecuárias',
    summary: 'Monitoramento, segurança, automação e inteligência para propriedades e operações rurais.',
    href: '/solucoes#agropecuario',
  },
  {
    id: 'vigilancia-colaborativa',
    title: 'Vigilância colaborativa',
    summary: 'Os totens de monitoramento como parte da proposta.',
    href: '/solucoes#vigilancia-colaborativa',
  },
];

export const HOME_ECOSYSTEM_FRONTS: readonly EcosystemFrontCard[] = [
  {
    id: 'khroma-one',
    brand: 'KHROMA One',
    pageLabel: 'Página Soluções',
    summary: 'Desenvolve e apresenta as soluções e a tecnologia.',
    href: '/solucoes',
    ctaLabel: 'Explorar soluções',
  },
  {
    id: 'khroma-industria',
    brand: 'KHROMA Indústria',
    pageLabel: 'Página Equipamentos',
    summary: 'Desenvolve, fabrica e fornece os equipamentos.',
    href: '/equipamentos',
    ctaLabel: 'Ver equipamentos',
  },
  {
    id: 'orbital',
    brand: 'ORBITAL',
    pageLabel: 'Página Parceiros',
    summary: 'Estrutura o relacionamento comercial e a rede de parceiros.',
    href: '/parceiros',
    ctaLabel: 'Conhecer ORBITAL',
  },
];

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
