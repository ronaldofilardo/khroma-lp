import type { HardwareCatalogEntry } from './hardware-catalog-groups';
import { COMODATO_TERMS_LABEL } from './hardware-totems-catalog';

export const HARDWARE_INFRA_ENTRIES: readonly HardwareCatalogEntry[] = [
  {
    code: 'KME-0205',
    name: 'Câmera IP 2MP',
    category: 'Monitoramento',
    pdfGroup: 'Câmeras e sistemas de captura de imagem',
    commercialModels: ['comercializacao', 'locacao', 'comodato'],
    specsStatus: 'pendente',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Portaria Inteligente (KMS-0102) e Vigilância Colaborativa (KMS-0104)',
    optionalCompatibility: '11 serviços opcionais de vídeo, LPR, facial e proteção perimetral',
    summary: 'Câmera IP de 2 megapixels homologada para portaria remota e analíticos de visão.',
  },
  {
    code: 'KME-0207',
    name: 'Chip 4G',
    category: 'Conectividade',
    pdfGroup: 'Equipamentos de conectividade',
    commercialModels: ['locacao', 'comodato'],
    specsStatus: 'pendente',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Sem serviço obrigatório fixo (telemetria e dados móveis)',
    optionalCompatibility: 'Compatível com os serviços de portaria, vigilância e IA',
    summary: 'Conectividade móvel dedicada para totens, câmeras e roteadores em campo.',
  },
  {
    code: 'KME-0206',
    name: 'Roteador 4G',
    category: 'Conectividade',
    pdfGroup: 'Roteadores e componentes',
    commercialModels: ['comercializacao', 'locacao', 'comodato'],
    specsStatus: 'pendente',
    comodatoMonths: COMODATO_TERMS_LABEL,
    mandatoryServices: 'Sem serviço obrigatório fixo (infraestrutura de link)',
    optionalCompatibility: 'Compatível com os serviços de portaria, vigilância e IA',
    summary: 'Roteador 4G para contingência ou operação em locais sem fibra óptica dedicada.',
  },
];
