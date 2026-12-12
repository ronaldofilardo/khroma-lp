import type { HeroContent } from './hero-b2b-content';
import type { HowItWorksContent, TrustPillar } from './how-it-works-b2b-content';
import type { ValuePillar } from './pillars-b2b-content';
import type { FaqEntry } from '@/modules/seo/graph-b2b-builder';

export const HERO_GESTOR_CONTENT: HeroContent = {
  eyebrow: 'Ecossistema ORBITAL · Parceiro Master',
  headline: 'Desenvolva mercados e redes de integradores com o CRM KHROMA',
  subtitle:
    'O parceiro Master desenvolve territórios, mercados e redes de integradores sem perder controle em planilhas. No CRM KHROMA (parte da estrutura operacional ORBITAL) você cadastra integradores e coordenadores, acompanha leads e licenças e pode operar Estoque de Distribuição regional.',
  primaryCta: { label: 'Quero ser Master KHROMA', href: '#cadastro-gestor' },
  secondaryCta: { label: 'Sou Integrador', href: '/para-integradores' },
  trustNote: 'Validação direta com a Operadora KHROMA · Custódia de carteira nativa',
};

export const KEY_TAKEAWAYS_GESTOR: readonly string[] = [
  'Plataforma CRM KHROMA dedicada para cadastrar e gerir integradores e coordenadores em carteira isolada.',
  'Acompanhamento em tempo real de leads regionais, licenças ativas e participação calculada por apuração.',
  'Modalidade Distribuidor Autorizado com Estoque de Distribuição físico e rastreio unitário por S/N.',
  'Custódia de carteira pela Operadora garantindo continuidade e histórico em qualquer transição.',
];

export const PILLARS_GESTOR: readonly ValuePillar[] = [
  {
    title: 'CRM KHROMA para Gerir Integradores',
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
  questionHeading: 'Como funciona a atuação do Master no CRM KHROMA?',
  directAnswer:
    'Para quem precisa gerir integradores sem planilhas soltas, o Master credenciado acessa o CRM KHROMA para cadastrar integradores e coordenadores, acompanhar leads e licenças ativas, operar Estoque de Distribuição quando autorizado e receber participação por apuração sobre fechamentos quitados com custódia nativa.',
  steps: [
    { stepNumber: '01', title: 'Credenciamento na Operadora', description: 'Validação institucional e liberação exclusiva do perfil Master pela Operadora KHROMA.' },
    { stepNumber: '02', title: 'Formação da carteira local', description: 'Cadastro de integradores e coordenadores sob sua gestão comercial regional.' },
    { stepNumber: '03', title: 'Abastecimento e acompanhamento', description: 'Gestão de leads, leitura de fechamentos e operação de Estoque de Distribuição quando autorizado.' },
    { stepNumber: '04', title: 'Apuração e distribuição', description: 'Consolidação periódica sobre licenças quitadas com transparência e auditoria.' },
  ],
};

export const TRUST_GESTOR_ITEMS: readonly TrustPillar[] = [
  { title: 'Isolamento de Carteira', description: 'Cada Master acessa exclusivamente os integradores, leads e fechamentos da sua própria carteira regional.' },
  { title: 'Auditoria Append-Only', description: 'Toda alteração de carteira, transferência ou apuração mantém registro imutável de estado anterior e posterior.' },
];

export const FAQ_GESTOR_ENTRIES: readonly FaqEntry[] = [
  {
    question: 'Qual o papel do Master regional dentro da plataforma CRM KHROMA?',
    answer:
      'Quem precisa de uma plataforma para gerir integradores usa o CRM KHROMA para cadastrar integradores e coordenadores na sua carteira regional. O Master não instala totens nem define preços ao cliente final; ele acompanha leads, licenças ativas e apurações em tempo real no sistema.',
  },
  {
    question: 'Qual a diferença entre Master comercial e Distribuidor Autorizado?',
    answer:
      'Todo Master administra uma carteira comercial de integradores e acompanha contratos e fechamentos no painel regional. Quando também é credenciado como Distribuidor Autorizado, o parceiro mantém Estoque de Distribuição físico local para abastecer os integradores da região com rastreabilidade unitária por número de série.',
  },
  {
    question: 'Como funciona a distribuição por apuração para o Master?',
    answer:
      'A KHROMA não utiliza split bancário automático. A participação do Master é calculada sobre todas as licenças efetivamente quitadas nos fechamentos mensais dos integradores da sua carteira regional, gerando apurações transparentes e auditáveis consolidadas pela Operadora após o fechamento de cada período.',
  },
  {
    question: 'O que acontece com a carteira se um Master deixar a rede?',
    answer:
      'A plataforma possui regime nativo de custódia de carteira. Se um Master se desligar, a Operadora KHROMA assume temporariamente a gestão sem recadastrar integradores ou clientes, preservando histórico contratual, cobranças em andamento e transferências auditadas para um novo Master responsável na região.',
  },
];
