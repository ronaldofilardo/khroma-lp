export interface HardwareCatalogEntry {
  code: string;
  name: string;
  category: 'Totem' | 'Monitoramento' | 'Conectividade';
  comodatoMonths: string;
  mandatoryServices: string;
  optionalCompatibility: string;
  summary: string;
}

export const COMODATO_TERMS_LABEL = '24, 36 ou 48 meses';

export const HARDWARE_CATALOG_ENTRIES: readonly HardwareCatalogEntry[] = [
  {
    code: 'KME-0202',
    name: 'Totem Piso 2,5 m',
    category: 'Totem',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Vigilância Colaborativa + 7 Dias + Botão S.O.S. (KMS-0104)',
    optionalCompatibility: '11 serviços opcionais (APP, S.O.S., LPR, Facial e Analíticos IA)',
    summary: 'Estrutura de piso de 2,5 metros para acessos principais, ruas e portarias externas.',
  },
  {
    code: 'KME-0203',
    name: 'Totem Parede 1,6 m',
    category: 'Totem',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Vigilância Colaborativa + 7 Dias + Botão S.O.S. (KMS-0104)',
    optionalCompatibility: '11 serviços opcionais (APP, S.O.S., LPR, Facial e Analíticos IA)',
    summary: 'Totem compacto de fixação em parede para halls, recepções e corredores internos.',
  },
  {
    code: 'KME-0204',
    name: 'Totem com LED 0,28×1,20 m',
    category: 'Totem',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Vigilância Colaborativa + 7 Dias + Botão S.O.S. (KMS-0104)',
    optionalCompatibility: '11 serviços opcionais (APP, S.O.S., LPR, Facial e Analíticos IA)',
    summary: 'Totem com painel luminoso de alta visibilidade para sinalização e acesso assistido.',
  },
  {
    code: 'KMS-0116',
    name: 'Mídia Outdoor — Totem',
    category: 'Totem',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Vigilância Colaborativa + 7 Dias + Botão S.O.S. (KMS-0104)',
    optionalCompatibility: '11 serviços opcionais (APP, S.O.S., LPR, Facial e Analíticos IA)',
    summary: 'Totem com frente de mídia outdoor unindo comunicação visual e segurança colaborativa.',
  },
  {
    code: 'KME-0205',
    name: 'Câmera IP 2MP',
    category: 'Monitoramento',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Portaria Inteligente (KMS-0102) e Vigilância Colaborativa (KMS-0104)',
    optionalCompatibility: '11 serviços opcionais de vídeo, LPR, facial e proteção perimetral',
    summary: 'Câmera IP de 2 megapixels homologada para portaria remota e analíticos de visão.',
  },
  {
    code: 'KME-0206',
    name: 'Roteador 4G',
    category: 'Conectividade',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Sem serviço obrigatório fixo (infraestrutura de link)',
    optionalCompatibility: 'Compatível com os serviços de portaria, vigilância e IA',
    summary: 'Roteador 4G para contingência ou operação em locais sem fibra óptica dedicada.',
  },
  {
    code: 'KME-0207',
    name: 'Chip 4G',
    category: 'Conectividade',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Sem serviço obrigatório fixo (telemetria e dados móveis)',
    optionalCompatibility: 'Compatível com os serviços de portaria, vigilância e IA',
    summary: 'Conectividade móvel dedicada para totens, câmeras e roteadores em campo.',
  },
];
