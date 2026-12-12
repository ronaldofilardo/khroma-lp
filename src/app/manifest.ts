import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    short_name: SITE_CONFIG.brandName,
    description:
      'Ecossistema KHROMA & Co.: soluções inteligentes KHROMA One, equipamentos KHROMA Indústria, rede de parceiros ORBITAL e atendimento a clientes.',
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
