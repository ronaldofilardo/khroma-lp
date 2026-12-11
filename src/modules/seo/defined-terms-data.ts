import { TERMSET_ID } from './graph-base-entities';

export const DEFINED_TERMS = [
  {
    id: 'comodato-hardware',
    name: 'Comodato de Hardware Khroma',
    description:
      'Modelo B2B de cessão de uso de totens, câmera IP 2MP, roteador 4G e chip 4G entre a Khroma e o Integrador em ciclos de 24, 36 ou 48 meses contados da instalação, permitindo ao integrador ofertar licença de uso mensal ao cliente final sem compra de hardware.',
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
      'Regra técnica interna do CRM Khroma que trafega e armazena apenas sinais lógicos (ONLINE, OFFLINE, ERROR, ACCESS_GRANTED) para liberar a operação aos parceiros, os quais executam os serviços de imagem e vídeo conforme a LGPD.',
  },
  {
    id: 'custodia-de-carteira',
    name: 'Custódia de Carteira',
    description:
      'Mecanismo nativo de continuidade operacional em que a Operadora Khroma assume temporariamente a gestão de integradores e clientes quando um gestor se desliga da rede, preservando histórico, licenças e cobranças até transferência auditada.',
  },
  {
    id: 'portaria-inteligente',
    name: 'Portaria Inteligente',
    description:
      'Serviço operacional (KMS-0102) executado pelo parceiro credenciado combinando videochamada, telefonia SIP e controle remoto de acesso condominial ou corporativo após liberação lógica do CRM Khroma.',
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
] as const;

export function buildDefinedTermSetNode() {
  const termSetReference = {
    '@type': 'DefinedTermSet',
    '@id': TERMSET_ID,
    name: 'Glossário Técnico Khroma',
  };

  return {
    ...termSetReference,
    hasDefinedTerm: DEFINED_TERMS.map((term) => ({
      '@type': 'DefinedTerm',
      name: term.name,
      description: term.description,
      inDefinedTermSet: termSetReference,
    })),
  };
}
