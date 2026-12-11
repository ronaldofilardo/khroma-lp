import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandName} — Plataforma B2B de Comodato e Automação`,
    short_name: SITE_CONFIG.brandName,
    description:
      'Plataforma B2B de licenciamento 1:1, comodato em 24, 36 ou 48 meses e serviços de portaria inteligente, LPR, biometria facial e IA.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0f3d5e',
    lang: SITE_CONFIG.locale,
    categories: ['business', 'security'],
    icons: [
      {
        src: '/icon',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
