import { buildCanonicalUrl } from '@/lib/site-config';
import { TERMSET_ID } from './graph-base-entities';

export const DEFINED_TERMS = [
  {
    id: 'comodato-hardware',
    name: 'Comodato de Hardware KHROMA',
    description:
      'Modelo B2B de cessão de uso de equipamentos elegíveis entre a KHROMA e o Integrador em ciclos de 24, 36 ou 48 meses contados da instalação, coexistindo com opções de comercialização e locação conforme cada equipamento.',
  },
  {
    id: 'direito-de-uso',
    name: 'Direito de Uso',
    description:
      'Licença individual vinculada ao serviço ativo sem saldo financeiro pré-pago: cobra-se a 1ª licença cheia na ativação, realiza-se o acerto proporcional ao dia de vencimento na 2ª cobrança e segue-se em recorrência mensal a partir da 3ª.',
  },
  {
    id: 'isolamento-de-midia-crm',
    name: 'Isolamento de Mídia no CRM',
    description:
      'Regra técnica interna do CRM KHROMA que trafega e armazena apenas sinais lógicos (ONLINE, OFFLINE, ERROR, ACCESS_GRANTED) para liberar a operação aos parceiros, os quais executam os serviços de imagem e vídeo conforme a LGPD.',
  },
  {
    id: 'custodia-de-carteira',
    name: 'Custódia de Carteira',
    description:
      'Mecanismo nativo de continuidade operacional em que a Operadora KHROMA assume temporariamente a gestão de integradores e clientes quando um Master se desliga da rede, preservando histórico, licenças e cobranças até transferência auditada.',
  },
  {
    id: 'portaria-inteligente',
    name: 'Portaria Inteligente',
    description:
      'Serviço operacional (KMS-0102) executado pelo parceiro credenciado combinando videochamada, telefonia SIP e controle remoto de acesso condominial ou corporativo após liberação lógica do CRM KHROMA.',
  },
  {
    id: 'lpr-leitura-de-placas',
    name: 'LPR (Leitura de Placas)',
    description:
      'Serviço de visão computacional (KMS-0106 e KMS-0108 com 30 dias de retenção) para reconhecimento automático de placas veiculares em acessos e cancelas na camada operacional do parceiro.',
  },
  {
    id: 'biometria-facial',
    name: 'Biometria Facial',
    description:
      'Serviço de reconhecimento facial (KMS-0107 e KMS-0109 com 30 dias de retenção) para autenticação de pedestres em portarias, operado na infraestrutura do integrador e parceiros sob LGPD.',
  },
  {
    id: 'orbital',
    name: 'ORBITAL',
    description:
      'Arquitetura de parceria da KHROMA & Co. que organiza núcleo (KHROMA), planetas (Master), satélites (Integradores) e clientes em ciclo contínuo de recorrência, com o CRM integrado à estrutura operacional.',
  },
  {
    id: 'master',
    name: 'Master',
    description:
      'Parceiro regional do ecossistema ORBITAL responsável por desenvolver territórios, mercados e redes de Integradores, podendo atuar também como Distribuidor Autorizado com Estoque de Distribuição.',
  },
  {
    id: 'khroma-one',
    name: 'KHROMA ONE',
    description:
      'Frente de soluções e inteligência da KHROMA & Co. voltada a aplicações residenciais, corporativas (Indústria 5.0 e Comércio Inteligente), agropecuárias e de vigilância colaborativa.',
  },
  {
    id: 'khroma-industria',
    name: 'KHROMA Indústria',
    description:
      'Frente responsável pelo desenvolvimento, fabricação e fornecimento de equipamentos físicos (totens, estruturas de monitoramento, câmeras e conectividade) em comercialização, locação ou comodato.',
  },
] as const;

export function buildDefinedTermSetNode() {
  const glossaryUrl = buildCanonicalUrl('/glossario');
  return {
    '@type': 'DefinedTermSet',
    '@id': TERMSET_ID,
    name: 'Glossário Técnico KHROMA & Co.',
    url: glossaryUrl,
    hasDefinedTerm: DEFINED_TERMS.map((term) => ({
      '@type': 'DefinedTerm',
      '@id': `${glossaryUrl}#${term.id}`,
      url: `${glossaryUrl}#${term.id}`,
      name: term.name,
      description: term.description,
      inDefinedTermSet: { '@id': TERMSET_ID },
    })),
  };
}
