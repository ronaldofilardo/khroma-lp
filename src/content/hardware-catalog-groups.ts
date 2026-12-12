export type HardwarePdfGroup =
  | 'Totens de vigilância'
  | 'Totens de piso'
  | 'Totens de parede'
  | 'Estruturas de monitoramento desenvolvidas pela KHROMA'
  | 'Câmeras e sistemas de captura de imagem'
  | 'Equipamentos de conectividade'
  | 'Roteadores e componentes';

export type CommercialModelKey = 'comercializacao' | 'locacao' | 'comodato';

export interface HardwareCatalogEntry {
  code: string;
  name: string;
  category: 'Totem' | 'Monitoramento' | 'Conectividade';
  pdfGroup: HardwarePdfGroup;
  commercialModels: readonly CommercialModelKey[];
  specsStatus: 'confirmada' | 'pendente';
  comodatoMonths: string;
  mandatoryServices: string;
  optionalCompatibility: string;
  summary: string;
}

export const HARDWARE_PDF_GROUPS: readonly {
  title: HardwarePdfGroup;
  description: string;
  hasPendingSpecs?: boolean;
}[] = [
  { title: 'Totens de vigilância', description: 'Totens sinalizados com iluminação e recursos de vigilância ativa.' },
  { title: 'Totens de piso', description: 'Estruturas verticais de piso para portarias externas, ruas e acessos.' },
  { title: 'Totens de parede', description: 'Unidades compactas para fixação em parede, halls e recepções.' },
  {
    title: 'Estruturas de monitoramento desenvolvidas pela KHROMA',
    description: 'Estruturas físicas proprietárias e frentes de mídia outdoor integradas.',
    hasPendingSpecs: true,
  },
  { title: 'Câmeras e sistemas de captura de imagem', description: 'Dispositivos ópticos homologados para portaria, acesso e analíticos.' },
  { title: 'Equipamentos de conectividade', description: 'Soluções de conectividade móvel dedicada para operação em campo.' },
  { title: 'Roteadores e componentes', description: 'Roteadores e componentes de rede para contingência e operação contínua.' },
];

export const HARDWARE_SHOWCASE_ELEMENTS: readonly { title: string; statusLabel: string }[] = [
  { title: 'Fotografias dos equipamentos', statusLabel: '[ a preencher ]' },
  { title: 'Imagens de fabricação', statusLabel: '[ a preencher ]' },
  { title: 'Projetos e estruturas', statusLabel: '[ a preencher ]' },
  { title: 'Aplicações práticas', statusLabel: '[ a preencher ]' },
  { title: 'Diferenciais construtivos', statusLabel: '[ a preencher ]' },
  { title: 'Especificações técnicas confirmadas', statusLabel: '[ a preencher ]' },
];

export const COMMERCIAL_MODEL_LABELS: Record<CommercialModelKey, string> = {
  comercializacao: 'Comercialização',
  locacao: 'Locação',
  comodato: 'Comodato',
};

export const COMMERCIAL_MODELS_SUMMARY: readonly { key: CommercialModelKey; title: string; description: string }[] = [
  {
    key: 'comercializacao',
    title: 'Comercialização',
    description: 'Venda direta de equipamentos físicos conforme o portfólio aplicável e condições comerciais.',
  },
  {
    key: 'locacao',
    title: 'Locação',
    description: 'Disponibilização por assinatura operacional quando aplicável ao equipamento e projeto.',
  },
  {
    key: 'comodato',
    title: 'Comodato',
    description: 'Fornecimento em 24, 36 ou 48 meses com rastreio por S/N para projetos elegíveis na rede.',
  },
];

export function formatCommercialModelsLabel(models: readonly CommercialModelKey[]): string {
  return models.map((modelKey) => COMMERCIAL_MODEL_LABELS[modelKey]).join(' · ');
}
