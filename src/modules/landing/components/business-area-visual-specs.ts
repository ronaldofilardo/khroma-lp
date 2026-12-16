export interface StrokeSegment {
  readonly pathData: string;
  readonly accent?: boolean;
}

export interface AreaVisualSpec {
  readonly imageSrc: string;
  readonly alt: string;
  readonly iconStrokes: readonly StrokeSegment[];
}

const DEFAULT_VISUAL_SPEC: AreaVisualSpec = {
  imageSrc: '/images/areas/area-residenciais.jpg',
  alt: 'Ilustração isométrica de residência inteligente com painéis solares e câmeras de segurança',
  iconStrokes: [
    { pathData: 'M4 11l8-6.5L20 11' },
    { pathData: 'M6 9.5V19h12V9.5' },
    { pathData: 'M10 19v-5h4v5', accent: true },
  ],
};

const AREA_VISUAL_SPECS: Record<string, AreaVisualSpec> = {
  residenciais: DEFAULT_VISUAL_SPEC,
  corporativas: {
    imageSrc: '/images/areas/area-corporativas.jpg',
    alt: 'Ilustração isométrica de complexo corporativo e galpão automatizado Indústria 5.0',
    iconStrokes: [
      { pathData: 'M5 19V5h8v14' },
      { pathData: 'M13 9h6v10' },
      { pathData: 'M8 8h2M8 11.5h2M15.5 12h1.5M15.5 15h1.5', accent: true },
      { pathData: 'M3 19h18' },
    ],
  },
  agropecuarias: {
    imageSrc: '/images/areas/area-agropecuarias.jpg',
    alt: 'Ilustração isométrica de propriedade rural conectada com silos, trator e drone de monitoramento',
    iconStrokes: [
      { pathData: 'M4 12.5L9 7l5 5.5' },
      { pathData: 'M5.5 11v6h7v-6' },
      { pathData: 'M15 8v9M17.5 6.5v10.5' },
      { pathData: 'M3 19.5c4-2 10-2 18 0', accent: true },
    ],
  },
  'vigilancia-colaborativa': {
    imageSrc: '/images/areas/area-vigilancia.jpg',
    alt: 'Ilustração isométrica de totem inteligente de vigilância colaborativa em cruzamento urbano',
    iconStrokes: [
      { pathData: 'M10 19V7.5a2 2 0 114 0V19' },
      { pathData: 'M8 19h8' },
      { pathData: 'M12 10.5h.01M12 14v2', accent: true },
      { pathData: 'M6.5 6.5a6.5 6.5 0 000 6M17.5 6.5a6.5 6.5 0 010 6', accent: true },
    ],
  },
};

export function resolveAreaVisualSpec(areaId: string): AreaVisualSpec {
  return AREA_VISUAL_SPECS[areaId] ?? DEFAULT_VISUAL_SPEC;
}
