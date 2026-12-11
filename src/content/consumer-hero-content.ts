import type { HeroContent } from './hero-b2b-content';
import type { HowItWorksContent, TrustPillar } from './how-it-works-b2b-content';

export const HERO_CONSUMER_CONTENT: HeroContent = {
  eyebrow: 'Para residências, condomínios (casas ou empresariais), empresas e indústrias',
  headline: 'Atualize equipamentos e melhore vigilância, identificação e análise de fluxo',
  subtitle:
    'Pague uma recorrência mensal ao integrador pela licença de uso dos equipamentos e serviços, sem comprar hardware. Ideal para residências, condomínios residenciais ou empresariais, empresas e indústrias — em ambientes grandes ou pequenos.',
  primaryCta: { label: 'Solicitar atendimento regional', href: '#contato-cliente' },
  secondaryCta: { label: 'Sou integrador ou gestor', href: '/#perfis' },
  trustNote: 'Atendimento via CPF ou CNPJ na sua região · Sem compra de equipamentos',
};

export const KEY_TAKEAWAYS_CONSUMER: readonly string[] = [
  'Sem compra de hardware: atualize equipamentos antigos pagando recorrência mensal de licença de uso ao integrador regional ou aproveite câmeras compatíveis já instaladas.',
  'Residências e condomínios (de casas, apartamentos ou empresariais): vigilância colaborativa com 7 dias de gravação, Botão S.O.S., portaria inteligente, biometria facial e leitura de placas (LPR).',
  'Empresas, varejo e indústrias: análise de fluxo de pessoal e comportamento de pessoas com Mapa de Calor e Aglomeração, Contador de Objetos, Detecção de Humano, Cruzamento de Linha e alerta preventivo de motocicleta com garupa.',
  'Suporte local via DDD: um integrador credenciado da sua região avalia o local, faz a instalação e garante atendimento contínuo dentro da LGPD.',
];

export const HOW_IT_WORKS_CONSUMER: HowItWorksContent = {
  questionHeading: 'Como contratar equipamentos e serviços de segurança sem comprar hardware?',
  directAnswer:
    'Ao enviar seu contato com DDD pela página (via CPF ou CNPJ), o integrador regional avalia o local, fornece equipamentos por licença de uso mensal ou aproveita os existentes e ativa vigilância, identificação e análise de fluxo e comportamento sem que você compre hardware.',
  steps: [
    { stepNumber: '01', title: 'Envio do contato com DDD', description: 'Informe se o local é residência, condomínio (residencial ou empresarial), empresa ou indústria para encaminharmos ao integrador da região.' },
    { stepNumber: '02', title: 'Avaliação técnica no local', description: 'O integrador analisa acessos, perímetro e eventuais câmeras ou equipamentos compatíveis já existentes.' },
    { stepNumber: '03', title: 'Instalação por licença de uso mensal', description: 'O integrador instala os equipamentos e ativa os serviços sem que você precise comprar hardware, com manutenção e substituição incluídas.' },
    { stepNumber: '04', title: 'Operação segura e suporte regional', description: 'Vigilância, monitoramento, identificação e analíticos operando com suporte local e proteção de dados conforme a LGPD.' },
  ],
};

export const TRUST_CONSUMER_ITEMS: readonly TrustPillar[] = [
  { title: 'Contratação via CPF ou CNPJ', description: 'Modelo preparado para residências, condomínios (casas, apartamentos ou empresariais), empresas e indústrias com atendimento consultivo local.' },
  { title: 'Recorrência Mensal Sem Comprar Hardware', description: 'Você paga ao integrador a recorrência mensal pela licença de uso dos equipamentos e serviços, preservando o orçamento da família, do condomínio ou da empresa.' },
  { title: 'Privacidade e LGPD', description: 'Dados cadastrais protegidos com criptografia e consentimento formal; imagens operadas isoladamente pelo integrador contratado.' },
  { title: 'Continuidade Garantida', description: 'Em caso de troca do integrador regional, a rede garante continuidade do atendimento e dos equipamentos sem interrupção.' },
];
