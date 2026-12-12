export interface ServiceCatalogEntry {
  code: string;
  name: string;
  audience: string;
  summary: string;
  mediaNote: string;
}

export interface ServiceCategoryGroup {
  id: string;
  title: string;
  subtitle: string;
  entries: readonly ServiceCatalogEntry[];
}

export const CRM_BASE_PRODUCT = {
  code: 'KMC-0101',
  name: 'CRM KHROMA (Estrutura Operacional ORBITAL)',
  summary:
    'Camada operacional do pacote de parceria ORBITAL para integradores e parceiros Master gerirem licenças 1:1, comodato, apurações e liberação de sinais aos serviços.',
} as const;

export const SERVICE_CATEGORIES: readonly ServiceCategoryGroup[] = [
  {
    id: 'portaria-e-emergencia',
    title: 'Portaria, Aplicativo e Emergência',
    subtitle: 'Serviços essenciais de atendimento, comunicação condominial e resposta rápida.',
    entries: [
      { code: 'KMS-0101', name: 'Personalização de APP', audience: 'Parceiros e Clientes', summary: 'Identidade visual dedicada no aplicativo de controle e interação da unidade.', mediaNote: 'Camada do parceiro; CRM KHROMA gerencia apenas a licença.' },
      { code: 'KMS-0102', name: 'Portaria Inteligente (videochamada + SIP + controle de acesso)', audience: 'Condomínios, Empresas e Indústrias', summary: 'Atendimento remoto com videochamada, telefonia SIP e acionamento controlado de acessos.', mediaNote: 'Áudio e vídeo operados pelo parceiro; CRM libera o sinal lógico.' },
      { code: 'KMS-0104', name: 'Vigilância Colaborativa + 7 Dias + Botão S.O.S.', audience: 'Condomínios, Empresas e Residências', summary: 'Monitoramento compartilhado com histórico de 7 dias e acionamento emergencial S.O.S.', mediaNote: 'Retenção de vídeo na camada operacional do parceiro.' },
      { code: 'KMS-0105', name: 'Botão S.O.S.', audience: 'Condomínios, Empresas, Indústrias e Residências', summary: 'Disparo imediato de alerta de emergência associado à unidade ou morador autorizado.', mediaNote: 'Acionamento lógico integrado ao fluxo de atendimento do integrador.' },
    ],
  },
  {
    id: 'visao-computacional-ia',
    title: 'Visão Computacional e Analíticos de IA',
    subtitle: 'Leitura automatizada de placas, biometria facial e inteligência espacial em vídeo.',
    entries: [
      { code: 'KMS-0106', name: 'LPR (Detecção de Placa de Veículo)', audience: 'Condomínios, Empresas e Indústrias', summary: 'Reconhecimento automático de placas veiculares para automação de cancelas e portões.', mediaNote: 'Processamento de imagem na camada do parceiro autorizado.' },
      { code: 'KMS-0108', name: 'LPR com 30 dias de retenção', audience: 'Condomínios, Empresas e Indústrias', summary: 'Leitura automática de placas veiculares acrescida de histórico estendido de 30 dias.', mediaNote: 'Armazenamento operacional sob custódia do parceiro executor.' },
      { code: 'KMS-0107', name: 'Biometria Facial (Detecção de Face)', audience: 'Condomínios, Empresas e Indústrias', summary: 'Identificação facial rápida para liberação de pedestres em portarias e acessos.', mediaNote: 'Captura e análise executadas pelo parceiro; CRM não guarda imagens.' },
      { code: 'KMS-0109', name: 'Biometria Facial com 30 dias de retenção', audience: 'Condomínios, Empresas e Indústrias', summary: 'Reconhecimento facial para controle de acesso com retenção auditável de 30 dias.', mediaNote: 'Retenção operada fora do CRM KHROMA conforme contrato regional.' },
      { code: 'KMS-0110', name: 'Mapa de Calor e Aglomeração', audience: 'Empresas, Varejo e Indústrias', summary: 'Análise espacial de fluxo e concentração de pessoas para gestão operacional.', mediaNote: 'Analítico de visão computacional na camada de serviços.' },
      { code: 'KMS-0111', name: 'Detecção e Contador de Objetos', audience: 'Empresas, Indústrias e Logística', summary: 'Contagem e identificação contínua de objetos em áreas monitoradas.', mediaNote: 'Processamento visual executado pelo parceiro tecnológico.' },
    ],
  },
  {
    id: 'vigilancia-perimetral',
    title: 'Vigilância e Proteção Perimetral',
    subtitle: 'Detecção preventiva de intrusão, pessoas e situações de risco no perímetro.',
    entries: [
      { code: 'KMS-0112', name: 'Detecção de Humano', audience: 'Condomínios, Empresas, Indústrias e Residências', summary: 'Identificação inteligente de presença humana reduzindo alarmes falsos em áreas externas.', mediaNote: 'Inferência executada na infraestrutura do parceiro.' },
      { code: 'KMS-0114', name: 'Vigilância Perimetral e Cruzamento de Linha', audience: 'Condomínios, Empresas, Indústrias e Residências', summary: 'Alerta automático quando há transposição de cercas virtuais ou zonas restritas.', mediaNote: 'Processamento de vídeo na camada de monitoramento do integrador.' },
      { code: 'KMS-0115', name: 'Detecção de Garupa', audience: 'Condomínios, Empresas, Indústrias e Residências', summary: 'Detecção de motocicletas com garupa em acessos e vias monitoradas para prevenção.', mediaNote: 'Analítico de vídeo operado pelo parceiro credenciado.' },
    ],
  },
];
