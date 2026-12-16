export interface BackdropCircle {
  cx: number;
  cy: number;
  radius: number;
  stroke: string;
}

export interface AreaBackdropSpec {
  animationClass: 'khroma-svg-float' | 'khroma-svg-pulse';
  basePaths: readonly string[];
  accentPaths: readonly string[];
  circles: readonly BackdropCircle[];
}

export const AREA_BACKDROP_SPECS: Record<string, AreaBackdropSpec> = {
  residenciais: {
    animationClass: 'khroma-svg-pulse',
    basePaths: [
      'M34 156V86l56-38 56 38v70',
      'M68 156v-44h44v44',
      'M16 156h188',
    ],
    accentPaths: [
      'M142 64a22 22 0 0 1 22 22',
      'M142 48a38 38 0 0 1 38 38',
      'M142 32a54 54 0 0 1 54 54',
    ],
    circles: [
      { cx: 142, cy: 86, radius: 6, stroke: 'var(--brand-lilac)' },
      { cx: 90, cy: 134, radius: 4, stroke: 'var(--brand-gold)' },
    ],
  },
  corporativas: {
    animationClass: 'khroma-svg-float',
    basePaths: [
      'M24 156V56h54v100',
      'M78 156V32h64v124',
      'M142 156V76h54v80',
      'M38 80h26M38 104h26M94 56h32M94 82h32M94 108h32',
    ],
    accentPaths: [
      'M51 56V36h27',
      'M170 76V46h-28',
      'M110 156v-26',
    ],
    circles: [
      { cx: 51, cy: 36, radius: 5, stroke: 'var(--brand-lilac)' },
      { cx: 170, cy: 46, radius: 5, stroke: 'var(--brand-gold)' },
      { cx: 110, cy: 126, radius: 10, stroke: 'var(--brand-lilac)' },
    ],
  },
  agropecuarias: {
    animationClass: 'khroma-svg-pulse',
    basePaths: [
      'M12 146c36-22 72-22 108 0s60 14 88-8',
      'M12 124c44-28 84-26 122 0s48 16 74-4',
      'M154 148V64',
    ],
    accentPaths: [
      'M128 46a34 34 0 0 1 52 0',
      'M114 32a52 52 0 0 1 80 0',
    ],
    circles: [
      { cx: 154, cy: 60, radius: 6, stroke: 'var(--brand-lilac)' },
      { cx: 64, cy: 114, radius: 14, stroke: 'var(--brand-gold)' },
      { cx: 64, cy: 114, radius: 4, stroke: 'var(--brand-lilac)' },
    ],
  },
  'vigilancia-colaborativa': {
    animationClass: 'khroma-svg-float',
    basePaths: [
      'M98 158V48h24v110',
      'M84 158h52',
      'M110 62l78-28v56l-78-28z',
    ],
    accentPaths: [
      'M44 52l54 14',
      'M44 114l54-36',
      'M176 118l-54-42',
    ],
    circles: [
      { cx: 110, cy: 62, radius: 5, stroke: 'var(--brand-lilac)' },
      { cx: 44, cy: 52, radius: 10, stroke: 'var(--brand-lilac)' },
      { cx: 44, cy: 114, radius: 8, stroke: 'var(--brand-gold)' },
      { cx: 176, cy: 118, radius: 11, stroke: 'var(--brand-lilac)' },
    ],
  },
};
