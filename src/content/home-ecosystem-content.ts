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

export const HOME_BUSINESS_AREAS: readonly BusinessAreaCard[] = [
  {
    id: 'residenciais',
    title: 'Soluções residenciais',
    summary: 'Portaria inteligente, automação e segurança.',
    href: '/solucoes',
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
    brand: 'KHROMA ONE',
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
