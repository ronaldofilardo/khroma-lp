import type { HeroContent } from './hero-b2b-content';
import type { HowItWorksContent, TrustPillar } from './how-it-works-b2b-content';

export const HERO_CONSUMER_CONTENT: HeroContent = {
  eyebrow: 'Condomínios, Residências, Empresas, Indústrias, Comércios e Propriedades rurais',
  headline: 'Soluções inteligentes, equipamentos e atendimento regional para a sua operação',
  subtitle:
    'Contrate portaria inteligente, vigilância, identificação e análise de fluxo com equipamentos disponibilizados por comercialização, locação ou licença de uso via parceiro regional credenciado. Ideal para residências, condomínios, empresas, indústrias, comércios e propriedades rurais.',
  primaryCta: { label: 'Quero conhecer as soluções', href: '#formulario' },
  secondaryCta: { label: 'Sou Master ou Integrador', href: '/parceiros' },
  trustNote: 'Atendimento via CPF ou CNPJ · Triagem e encaminhamento centralizados na KHROMA',
};

export const KEY_TAKEAWAYS_CONSUMER: readonly string[] = [
  'Flexibilidade comercial: equipamentos disponíveis conforme o modelo aplicável (comercialização, locação ou licença de uso mensal) ou aproveitamento de câmeras compatíveis já instaladas.',
  'Residências e condomínios: vigilância colaborativa com 7 dias de gravação, Botão S.O.S., portaria inteligente, biometria facial e leitura de placas (LPR).',
  'Empresas, comércios, indústrias e agropecuário: análise de fluxo e mapa de calor, contagem de objetos, detecção humana, segurança de perímetro e alerta preventivo.',
  'Suporte regional: após triagem na KHROMA, um integrador credenciado da sua região avalia o local, realiza a implantação e garante atendimento contínuo dentro da LGPD.',
];

export const HOW_IT_WORKS_CONSUMER: HowItWorksContent = {
  questionHeading: 'Como contratar equipamentos e serviços de segurança na KHROMA?',
  directAnswer:
    'Ao enviar seu contato pela página (via CPF ou CNPJ), a equipe KHROMA direciona o atendimento regional para avaliar o local, disponibilizar equipamentos no modelo comercial adequado ou aproveitar os existentes, ativando vigilância, identificação e análise de fluxo com suporte técnico contínuo.',
  steps: [
    { stepNumber: '01', title: 'Envio do contato para triagem', description: 'Informe seu segmento e cidade/estado para que a KHROMA realize a triagem e o encaminhamento ao parceiro regional adequado.' },
    { stepNumber: '02', title: 'Avaliação técnica no local', description: 'O integrador analisa acessos, perímetro e eventuais câmeras ou equipamentos compatíveis já existentes.' },
    { stepNumber: '03', title: 'Implantação no modelo adequado', description: 'Implantação dos equipamentos e ativação dos serviços conforme o modelo comercial aplicável ao projeto, com suporte técnico estruturado.' },
    { stepNumber: '04', title: 'Operação segura e suporte regional', description: 'Vigilância, monitoramento, identificação e analíticos operando com suporte local e proteção de dados conforme a LGPD.' },
  ],
};

export const TRUST_CONSUMER_ITEMS: readonly TrustPillar[] = [
  { title: 'Contratação via CPF ou CNPJ', description: 'Modelo preparado para condomínios, residências, empresas, indústrias, comércios e propriedades rurais com atendimento consultivo local.' },
  { title: 'Modelos Comerciais Flexíveis', description: 'Disponibilização de equipamentos por comercialização, locação ou licença de uso mensal via rede credenciada, conforme o equipamento e o projeto.' },
  { title: 'Privacidade e LGPD', description: 'Dados cadastrais protegidos com criptografia e consentimento formal; imagens operadas isoladamente pelo integrador contratado.' },
  { title: 'Continuidade Garantida', description: 'Em caso de troca do integrador regional, a rede garante continuidade do atendimento e dos equipamentos sem interrupção.' },
];
