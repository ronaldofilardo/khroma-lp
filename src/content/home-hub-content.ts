import type { HeroContent } from './hero-b2b-content';
import type { CatalogTableRow } from '@/modules/catalog/components/CatalogSummaryTable';

export interface AudiencePathCard {
  id: string;
  eyebrow: string;
  title: string;
  audienceSummary: string;
  highlights: readonly string[];
  ctaLabel: string;
  href: string;
}

export const HOME_HERO_CONTENT: HeroContent = {
  eyebrow: 'Ecossistema Nacional de Segurança, Comodato e Automação',
  headline: 'Portaria inteligente, controle de acesso e equipamentos em rede nacional',
  subtitle:
    'A Khroma conecta quem estrutura carteiras regionais, quem implanta equipamentos em comodato com serviços de portaria e IA, e quem contrata segurança na ponta — em condomínios, empresas, indústrias ou residências (CPF ou CNPJ).',
  primaryCta: { label: 'Escolher meu perfil', href: '#perfis' },
  secondaryCta: { label: 'Explorar serviços', href: '/servicos' },
  trustNote: 'Atuação nacional em pt-BR · Roteamento automático por DDD · Sem venda de hardware',
};

export const AUDIENCE_PATH_CARDS: readonly AudiencePathCard[] = [
  {
    id: 'perfil-gestor',
    eyebrow: 'Expansão Regional',
    title: 'Para Gestores e Distribuidores',
    audienceSummary: 'Plataforma Khroma CRM para gerir integradores, leads regionais, estoque e apurações em um só lugar.',
    highlights: [
      'Gerencie integradores e coordenadores direto no Khroma CRM',
      'Opere Estoque de Distribuição regional (opcional) por S/N',
      'Receba distribuição por apuração sobre licenças quitadas',
    ],
    ctaLabel: 'Acessar área de Gestores',
    href: '/para-gestores',
  },
  {
    id: 'perfil-integrador',
    eyebrow: 'Operação e Venda',
    title: 'Para Integradores',
    audienceSummary: 'Fornecedor de equipamentos de ponta com IA embarcada, gestão de carteira de clientes finais e estoque.',
    highlights: [
      'Equipamentos de ponta com IA embarcada em comodato (24, 36 ou 48 meses)',
      'Gestão da carteira de clientes finais (CPF/CNPJ) e estoque por S/N no CRM',
      'Cobrança por cliente via gateway Asaas integrado (ou Canal Próprio) + preço livre',
    ],
    ctaLabel: 'Acessar área de Integradores',
    href: '/para-integradores',
  },
  {
    id: 'perfil-cliente',
    eyebrow: 'Atendimento na Ponta (CPF ou CNPJ)',
    title: 'Para Clientes Finais',
    audienceSummary: 'Atualize equipamentos e melhore vigilância, identificação, fluxo de pessoal e comportamento em ambientes grandes ou pequenos.',
    highlights: [
      'Modernize equipamentos para residência ou condomínio sem comprar hardware',
      'Fluxo de pessoal e comportamento de pessoas (Mapa de Calor, Contador, Perímetro)',
      'Identificação facial, placas LPR e vigilância com suporte regional via DDD',
    ],
    ctaLabel: 'Solicitar atendimento regional',
    href: '/para-clientes',
  },
];

export const ROLE_COMPARISON_ROWS: readonly CatalogTableRow[] = [
  {
    code: 'GESTOR / DISTRIBUIDOR',
    name: 'Gere integradores e coordenadores em carteira regional pelo Khroma CRM',
    primaryColumn: 'Cadastra integradores no Khroma CRM, qualifica leads e acompanha apuração',
    secondaryColumn: 'Acesso regional ao Khroma CRM (sem venda direta ao cliente final)',
  },
  {
    code: 'INTEGRADOR',
    name: 'Recebe equipamentos de ponta com IA embarcada e gere a carteira de clientes finais',
    primaryColumn: 'Controla estoque de equipamentos por S/N, licenças 1:1 e instalação final',
    secondaryColumn: 'CRM completo + cobrança por cliente via gateway Asaas integrado ou Canal Próprio',
  },
  {
    code: 'CLIENTE FINAL',
    name: 'Atualiza equipamentos e melhora vigilância, identificação, fluxo e comportamento',
    primaryColumn: 'Atendimento em ambientes grandes ou pequenos via integrador local (DDD)',
    secondaryColumn: 'Sem login no CRM · Recorrência mensal de licença de uso via integrador (CPF ou CNPJ)',
  },
];
