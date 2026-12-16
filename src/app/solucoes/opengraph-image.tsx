import { renderBrandOpenGraphImage } from '@/lib/og-image-card';

export const dynamic = 'force-static';
export const alt =
  'KHROMA ONE — Soluções inteligentes para residencial, corporativo, agropecuário e vigilância colaborativa';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function SolucoesOpenGraphImage() {
  return renderBrandOpenGraphImage({
    badge: 'Soluções · KHROMA ONE',
    headline: 'KHROMA ONE: a inteligência por trás das soluções',
    subtitle: 'Residencial · Corporativo · Agropecuário · Vigilância colaborativa',
  });
}
