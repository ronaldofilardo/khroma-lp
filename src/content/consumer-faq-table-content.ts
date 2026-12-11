import type { FaqEntry } from '@/modules/seo/graph-b2b-builder';
import type { ComparisonTableContent } from './pillars-b2b-content';

export const COMPARISON_CONSUMER: ComparisonTableContent = {
  title: 'Por que escolher a licença de uso mensal via integrador Khroma',
  subtitle:
    'Comparação objetiva para residências, condomínios, empresas e indústrias entre comprar equipamentos e pagar recorrência mensal de licença de uso.',
  headers: ['Aspecto da Implantação', 'Compra Convencional', 'Licença Mensal (via Integrador)'],
  rows: [
    {
      criterion: 'Atualização de equipamentos',
      traditional: 'Equipamentos antigos e compra integral de hardware novo',
      khroma: 'Recorrência mensal de licença de uso dos equipamentos paga ao integrador, sem compra de hardware',
    },
    {
      criterion: 'Vigilância, monitoramento e fluxo',
      traditional: 'Gravação passiva sem identificação automática nem leitura de comportamento',
      khroma: 'Vigilância, identificação, fluxo de pessoal e comportamento em ambientes grandes ou pequenos',
    },
    {
      criterion: 'Infraestrutura existente',
      traditional: 'Substituição forçada mesmo de dispositivos funcionais',
      khroma: 'Avaliação e aproveitamento de equipamentos compatíveis já instalados',
    },
    {
      criterion: 'Privacidade e LGPD',
      traditional: 'Dados cadastrais misturados a gravações sem isolamento de camada',
      khroma: 'Proteção de dados cadastrais (CPF/CNPJ) e operação isolada das imagens sob LGPD',
    },
    {
      criterion: 'Suporte regional',
      traditional: 'Atendimento sem histórico centralizado nem substituição ágil',
      khroma: 'Integrador regional credenciado com manutenção e substituição ágil',
    },
  ],
};

export const FAQ_CONSUMER_ENTRIES: readonly FaqEntry[] = [
  {
    question: 'Como contratar equipamentos, vigilância e análise de fluxo sem comprar hardware?',
    answer:
      'Residências, condomínios (de casas, apartamentos ou empresariais), empresas e indústrias solicitam atendimento informando o DDD (CPF ou CNPJ). O integrador da região avalia o local, disponibiliza equipamentos por recorrência mensal de licença de uso e ativa vigilância, identificação facial ou LPR, fluxo de pessoal e comportamento.',
  },
  {
    question: 'Preciso comprar equipamentos ou contratar comodato direto com a Khroma?',
    answer:
      'Não. Quem contrata o comodato B2B é apenas o integrador. O cliente final (residência, condomínio, empresa ou indústria, via CPF ou CNPJ) não compra hardware nem paga comodato: paga ao integrador regional uma recorrência mensal pela licença de uso dos equipamentos e serviços contratados.',
  },
  {
    question: 'Como a Khroma protege a privacidade e a conformidade LGPD dos clientes atendidos?',
    answer:
      'Os dados cadastrais do responsável (CPF ou CNPJ) e do local atendido são protegidos com criptografia avançada e consentimento formal conforme a LGPD. Já as imagens de portaria, vigilância ou analíticos permanecem sob operação isolada do integrador regional contratado, garantindo privacidade e controle seguro dos acessos.',
  },
  {
    question: 'Posso aproveitar câmeras existentes e analisar fluxo em ambientes grandes ou pequenos?',
    answer:
      'Sim. O integrador avalia equipamentos já instalados na residência, condomínio, empresa ou indústria para reaproveitar dispositivos compatíveis e modernizar o ambiente. Os serviços de Mapa de Calor, Contador de Objetos, Detecção de Humano, Biometria e Perímetro atendem desde imóveis pequenos até grandes operações.',
  },
];
