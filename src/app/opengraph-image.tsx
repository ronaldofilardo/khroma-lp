import { renderBrandOpenGraphImage } from '@/lib/og-image-card';

export const dynamic = 'force-static';
export const alt = 'KHROMA & Co. — Ecossistema ORBITAL, KHROMA ONE e KHROMA Indústria';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return renderBrandOpenGraphImage({
    badge: 'KHROMA ONE · KHROMA Indústria · ORBITAL',
    headline: 'Soluções inteligentes, equipamentos e oportunidades de negócios em ecossistema integrado',
    subtitle: 'Para Master, Integradores e Clientes Finais em todo o Brasil',
  });
}
