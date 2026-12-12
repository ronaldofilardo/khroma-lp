export interface OrbitalRoleCard {
  id: string;
  roleLabel: string;
  orbitLabel: string;
  description: string;
}

export const ORBITAL_ROLES: readonly OrbitalRoleCard[] = [
  {
    id: 'khroma-nucleo',
    roleLabel: 'KHROMA',
    orbitLabel: 'Núcleo',
    description: 'Tecnologia, produtos, marca, desenvolvimento, inteligência e infraestrutura.',
  },
  {
    id: 'master-planetas',
    roleLabel: 'MASTER',
    orbitLabel: 'Planetas',
    description: 'Desenvolve territórios, mercados e redes de Integradores.',
  },
  {
    id: 'integrador-satelites',
    roleLabel: 'INTEGRADOR',
    orbitLabel: 'Satélites',
    description: 'Leva as soluções ao mercado, desenvolve sua carteira de clientes e constrói relacionamentos recorrentes.',
  },
  {
    id: 'cliente-ponta',
    roleLabel: 'CLIENTE',
    orbitLabel: 'Ponta de valor',
    description: 'Recebe a tecnologia e experimenta o valor das soluções.',
  },
];

export const ORBITAL_VALUE_CHAIN = ['KHROMA', 'MASTER', 'INTEGRADOR', 'CLIENTE'] as const;

export const ORBITAL_RECURRENCE_CYCLE = [
  'Cliente',
  'Recorrência',
  'Carteira',
  'Previsibilidade',
  'Crescimento',
] as const;

export const ORBITAL_PARTNER_FRONTS = [
  {
    id: 'master',
    eyebrow: 'MASTER',
    title: 'Desenvolva mercados.',
    description:
      'Construa sua operação regional, desenvolva uma rede de Integradores e amplie a presença da KHROMA.',
    ctaLabel: 'Acessar detalhes para Master',
    href: '/para-gestores',
  },
  {
    id: 'integrador',
    eyebrow: 'INTEGRADOR',
    title: 'Construa seu negócio.',
    description:
      'Leve as soluções ao mercado, desenvolva sua carteira de clientes e construa relacionamentos comerciais recorrentes.',
    ctaLabel: 'Acessar detalhes para Integrador',
    href: '/para-integradores',
  },
] as const;
