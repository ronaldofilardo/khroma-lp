import type { HeroContent } from './hero-b2b-content';
import type { HowItWorksContent, TrustPillar } from './how-it-works-b2b-content';
import type { ValuePillar } from './pillars-b2b-content';
import type { FaqEntry } from '@/modules/seo/graph-b2b-builder';

export const HERO_GESTOR_CONTENT: HeroContent = {
  eyebrow: 'Plataforma Khroma CRM para Gestão de Integradores',
  headline: 'Precisa gerir integradores em escala? O Khroma CRM centraliza sua rede',
  subtitle:
    'O Gestor precisa de uma plataforma única para gerir integradores sem perder controle em planilhas. No Khroma CRM você cadastra integradores e coordenadores, acompanha leads e licenças em tempo real, participa da apuração e pode operar Estoque de Distribuição regional.',
  primaryCta: { label: 'Quero ser Gestor Khroma', href: '#cadastro-gestor' },
  secondaryCta: { label: 'Sou Integrador', href: '/para-integradores' },
  trustNote: 'Validação direta com a Operadora Khroma · Custódia de carteira nativa',
};

export const KEY_TAKEAWAYS_GESTOR: readonly string[] = [
  'Plataforma Khroma CRM dedicada para cadastrar e gerir integradores e coordenadores em carteira isolada.',
  'Acompanhamento em tempo real de leads regionais, licenças ativas e participação calculada por apuração.',
  'Modalidade Distribuidor Autorizado com Estoque de Distribuição físico e rastreio unitário por S/N.',
  'Custódia de carteira pela Operadora garantindo continuidade e histórico em qualquer transição.',
];

export const PILLARS_GESTOR: readonly ValuePillar[] = [
  {
    title: 'Khroma CRM para Gerir Integradores',
    summary: 'Habilite e acompanhe integradores e coordenadores em uma plataforma única, vendo leads, licenças ativas e fechamentos sem planilhas paralelas.',
  },
  {
    title: 'Estoque de Distribuição (Opcional)',
    summary: 'Como Distribuidor Autorizado, receba lotes da Operadora e abasteça integradores locais com rastreio por número de série.',
  },
  {
    title: 'Distribuição por Apuração',
    summary: 'Receba sua parcela apurada sobre fechamentos quitados pelos integradores da carteira, com trilha auditável.',
  },
  {
    title: 'Custódia Nativa de Carteira',
    summary: 'Contratos, históricos e licenças dos integradores vinculados permanecem protegidos em qualquer mudança operacional.',
  },
];

export const HOW_IT_WORKS_GESTOR: HowItWorksContent = {
  questionHeading: 'Como funciona a gestão de integradores no Khroma CRM?',
  directAnswer:
    'Para quem precisa gerir integradores sem planilhas soltas, o Gestor credenciado acessa o Khroma CRM para cadastrar integradores e coordenadores, acompanhar leads e licenças ativas, operar Estoque de Distribuição quando autorizado e receber participação por apuração sobre fechamentos quitados com custódia nativa.',
  steps: [
    { stepNumber: '01', title: 'Credenciamento na Operadora', description: 'Validação institucional e liberação exclusiva do perfil Gestor pela Operadora Khroma.' },
    { stepNumber: '02', title: 'Formação da carteira local', description: 'Cadastro de integradores e coordenadores sob sua gestão comercial regional.' },
    { stepNumber: '03', title: 'Abastecimento e acompanhamento', description: 'Gestão de leads, leitura de fechamentos e operação de Estoque de Distribuição quando autorizado.' },
    { stepNumber: '04', title: 'Apuração e distribuição', description: 'Consolidação periódica sobre licenças quitadas com transparência e auditoria.' },
  ],
};

export const TRUST_GESTOR_ITEMS: readonly TrustPillar[] = [
  { title: 'Isolamento de Carteira', description: 'Cada Gestor acessa exclusivamente os integradores, leads e fechamentos da sua própria carteira regional.' },
  { title: 'Auditoria Append-Only', description: 'Toda alteração de carteira, transferência ou apuração mantém registro imutável de estado anterior e posterior.' },
];

export const FAQ_GESTOR_ENTRIES: readonly FaqEntry[] = [
  {
    question: 'Qual o papel do Gestor regional dentro da plataforma Khroma CRM?',
    answer:
      'Quem precisa de uma plataforma para gerir integradores usa o Khroma CRM para cadastrar integradores e coordenadores na sua carteira regional. O Gestor não instala totens nem define preços ao cliente final; ele acompanha leads, licenças ativas e apurações em tempo real no sistema.',
  },
  {
    question: 'Qual a diferença entre Gestor comercial e Distribuidor Autorizado?',
    answer:
      'Todo Gestor administra uma carteira comercial de integradores e acompanha contratos e fechamentos no painel regional. Quando também é credenciado como Distribuidor Autorizado, o parceiro mantém Estoque de Distribuição físico local para abastecer os integradores da região com rastreabilidade unitária por número de série.',
  },
  {
    question: 'Como funciona a distribuição por apuração para o Gestor?',
    answer:
      'A Khroma não utiliza split bancário automático. A participação do Gestor é calculada sobre todas as licenças efetivamente quitadas nos fechamentos mensais dos integradores da sua carteira regional, gerando apurações transparentes e auditáveis consolidadas pela Operadora após o fechamento de cada período.',
  },
  {
    question: 'O que acontece com a carteira se um Gestor deixar a rede?',
    answer:
      'A plataforma possui regime nativo de custódia de carteira. Se um Gestor se desligar, a Operadora Khroma assume temporariamente a gestão sem recadastrar integradores ou clientes, preservando histórico contratual, cobranças em andamento e transferências auditadas para um novo gestor responsável na região.',
  },
];
