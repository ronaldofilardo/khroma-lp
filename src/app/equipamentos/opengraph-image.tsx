import { renderBrandOpenGraphImage } from '@/lib/og-image-card';

export const dynamic = 'force-static';
export const alt = 'KHROMA Indústria — Desenvolvimento, fabricação e fornecimento de equipamentos';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function EquipamentosOpenGraphImage() {
  return renderBrandOpenGraphImage({
    badge: 'Equipamentos · KHROMA Indústria',
    headline: 'Totens, estruturas de monitoramento, câmeras e conectividade',
    subtitle: 'Comercialização · Locação · Comodato (conforme equipamento)',
  });
}
