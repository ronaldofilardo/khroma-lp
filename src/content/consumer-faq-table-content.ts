import type { FaqEntry } from '@/modules/seo/graph-b2b-builder';
import type { ComparisonTableContent } from './pillars-b2b-content';

export const COMPARISON_CONSUMER: ComparisonTableContent = {
  title: 'Por que escolher a licença de uso mensal via integrador KHROMA',
  subtitle:
    'Comparação objetiva para residências, condomínios, empresas e indústrias entre comprar equipamentos e pagar recorrência mensal de licença de uso.',
  headers: ['Aspecto da Implantação', 'Compra Convencional', 'Licença Mensal (via Integrador)'],
  rows: [
    {
      criterion: 'Atualização de equipamentos',
      traditional: 'Equipamentos antigos e compra integral de hardware novo',
      khroma: 'Modelos comerciais adequados (comercialização, locação ou licença de uso) via rede credenciada',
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
    question: 'Como contratar equipamentos, vigilância e análise de fluxo para minha operação?',
    answer:
      'Condomínios, residências, empresas, indústrias, comércios e propriedades rurais solicitam atendimento informando região e necessidade (CPF ou CNPJ). Após triagem na KHROMA, a equipe regional avalia o local, indica os modelos comerciais aplicáveis e implanta vigilância, identificação facial ou LPR, fluxo de pessoal e comportamento.',
  },
  {
    question: 'Quais modelos comerciais estão disponíveis para os equipamentos KHROMA?',
    answer:
      'Os equipamentos físicos da KHROMA Indústria podem operar por comercialização, locação ou comodato conforme o equipamento e o projeto. O comodato B2B em 24, 36 ou 48 meses atende a rede credenciada, enquanto o cliente final contrata os formatos comerciais e serviços alinhados com o parceiro regional.',
  },
  {
    question: 'Como a KHROMA protege a privacidade e a conformidade LGPD dos clientes atendidos?',
    answer:
      'Os dados cadastrais do responsável (CPF ou CNPJ) e do local atendido são protegidos com criptografia avançada e consentimento formal conforme a LGPD. Já as imagens de portaria, vigilância ou analíticos permanecem sob operação isolada do integrador regional contratado, garantindo privacidade e controle seguro dos acessos.',
  },
  {
    question: 'Posso aproveitar câmeras existentes e analisar fluxo em ambientes grandes ou pequenos?',
    answer:
      'Sim. O integrador avalia equipamentos já instalados na residência, condomínio, empresa ou indústria para reaproveitar dispositivos compatíveis e modernizar o ambiente. Os serviços de Mapa de Calor, Contador de Objetos, Detecção de Humano, Biometria e Perímetro atendem desde imóveis pequenos até grandes operações.',
  },
];
