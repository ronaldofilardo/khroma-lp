export interface SolutionSegmentGroup {
  id: string;
  title: string;
  entries: readonly string[];
}

export const KHROMA_ONE_PILLARS = [
  'Tecnologia',
  'Inteligência',
  'Integração',
  'Resultado',
] as const;

export const KHROMA_ONE_SEGMENTS: readonly SolutionSegmentGroup[] = [
  {
    id: 'residencial',
    title: 'Residencial',
    entries: [
      'Portaria inteligente',
      'Videochamada',
      'Automação',
      'Reconhecimento facial',
      'Controle de acesso',
      'Vigilância colaborativa',
      'Monitoramento inteligente',
    ],
  },
  {
    id: 'corporativo',
    title: 'Corporativo',
    entries: [
      'Indústria 5.0',
      'Comércio Inteligente',
      'Monitoramento e análise de operações',
      'Inteligência artificial aplicada aos ambientes',
      'Análise de fluxo e mapa de calor',
      'Contagem e identificação de objetos',
    ],
  },
  {
    id: 'agropecuario',
    title: 'Agropecuário',
    entries: [
      'Monitoramento de propriedades rurais',
      'Segurança de perímetro',
      'Detecção humana',
      'Monitoramento inteligente',
      'Automação e inteligência artificial',
    ],
  },
  {
    id: 'vigilancia-colaborativa',
    title: 'Vigilância colaborativa',
    entries: [
      'Monitoramento por totens',
      'Integração de câmeras',
      'Conectividade',
      'Monitoramento compartilhado',
    ],
  },
];
