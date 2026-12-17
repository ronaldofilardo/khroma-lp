import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    short_name: SITE_CONFIG.brandName,
    description:
      'Ecossistema KHROMA & Co.: soluções inteligentes KHROMA ONE, equipamentos KHROMA Indústria, rede de parceiros ORBITAL e atendimento a clientes.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    lang: SITE_CONFIG.locale,
    categories: ['business', 'security'],
    icons: [
      {
        src: '/icon',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
