import { renderBrandOpenGraphImage } from '@/lib/og-image-card';

export const dynamic = 'force-static';
export const alt = 'ORBITAL — Ecossistema de Parceiros Master e Integradores KHROMA & Co.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function ParceirosOpenGraphImage() {
  return renderBrandOpenGraphImage({
    badge: 'Parceiros · Ecossistema ORBITAL',
    headline: 'Ecossistemas fortes não crescem por imposição. Crescem por atração.',
    subtitle: 'Master · Integrador · Recorrência · CRM integrado ao pacote ORBITAL',
  });
}
