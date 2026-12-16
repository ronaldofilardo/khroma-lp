import { renderBrandOpenGraphImage } from '@/lib/og-image-card';

export const dynamic = 'force-static';
export const alt =
  'KHROMA & Co. — Atendimento para Condomínios, Residências, Empresas, Indústrias, Comércios e Propriedades rurais';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function ConsumersOpenGraphImage() {
  return renderBrandOpenGraphImage({
    badge: 'Clientes · CPF ou CNPJ',
    headline: 'Soluções inteligentes, equipamentos e atendimento regional para seu dia-a-dia',
    subtitle: 'Condomínios · Residências · Empresas · Indústrias · Comércios · Propriedades rurais',
  });
}
