import type { HardwareCatalogEntry } from './hardware-catalog-groups';

export const COMODATO_TERMS_LABEL = '24, 36 ou 48 meses';

export const HARDWARE_TOTEM_ENTRIES: readonly HardwareCatalogEntry[] = [
  {
    code: 'KME-0204',
    name: 'Totem com LED 0,28×1,20 m',
    category: 'Totem',
    pdfGroup: 'Totens de vigilância',
    commercialModels: ['comercializacao', 'locacao', 'comodato'],
    specsStatus: 'pendente',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Vigilância Colaborativa + 7 Dias + Botão S.O.S. (KMS-0104)',
    optionalCompatibility: '11 serviços opcionais (APP, S.O.S., LPR, Facial e Analíticos IA)',
    summary: 'Totem com painel luminoso de alta visibilidade para sinalização e acesso assistido.',
  },
  {
    code: 'KME-0202',
    name: 'Totem Piso 2,5 m',
    category: 'Totem',
    pdfGroup: 'Totens de piso',
    commercialModels: ['comercializacao', 'locacao', 'comodato'],
    specsStatus: 'pendente',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Vigilância Colaborativa + 7 Dias + Botão S.O.S. (KMS-0104)',
    optionalCompatibility: '11 serviços opcionais (APP, S.O.S., LPR, Facial e Analíticos IA)',
    summary: 'Estrutura de piso de 2,5 metros para acessos principais, ruas e portarias externas.',
  },
  {
    code: 'KME-0203',
    name: 'Totem Parede 1,6 m',
    category: 'Totem',
    pdfGroup: 'Totens de parede',
    commercialModels: ['comercializacao', 'locacao', 'comodato'],
    specsStatus: 'pendente',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Vigilância Colaborativa + 7 Dias + Botão S.O.S. (KMS-0104)',
    optionalCompatibility: '11 serviços opcionais (APP, S.O.S., LPR, Facial e Analíticos IA)',
    summary: 'Totem compacto de fixação em parede para halls, recepções e corredores internos.',
  },
  {
    code: 'KMS-0116',
    name: 'Mídia Outdoor — Totem',
    category: 'Totem',
    pdfGroup: 'Estruturas de monitoramento desenvolvidas pela KHROMA',
    commercialModels: ['comercializacao', 'locacao', 'comodato'],
    specsStatus: 'pendente',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Vigilância Colaborativa + 7 Dias + Botão S.O.S. (KMS-0104)',
    optionalCompatibility: '11 serviços opcionais (APP, S.O.S., LPR, Facial e Analíticos IA)',
    summary: 'Estrutura de monitoramento desenvolvida pela KHROMA com frente de mídia outdoor.',
  },
];
