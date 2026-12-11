import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SITE_CONFIG } from '@/lib/site-config';
import { GoogleAnalytics } from '@/modules/analytics/GoogleAnalytics';
import { SiteFooter } from '@/modules/landing/components/SiteFooter';
import { SiteHeader } from '@/modules/landing/components/SiteHeader';
import './globals.css';

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#0f3d5e',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.canonicalUrl),
  title: {
    default: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    'Plataforma B2B de licenciamento 1:1, comodato em 24, 36 ou 48 meses e serviços de portaria inteligente, LPR, biometria facial e IA.',
  icons: {
    icon: [{ url: '/icon', sizes: '192x192', type: 'image/png' }],
    apple: '/icon',
  },
  verification:
    googleVerification || bingVerification
      ? {
          google: googleVerification,
          other: bingVerification ? { 'msvalidate.01': bingVerification } : undefined,
        }
      : undefined,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={SITE_CONFIG.locale}>
      <head>
        <link rel="describedby" href="/llms.txt" />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:px-4 focus:py-2"
          style={{
            backgroundColor: 'var(--surface-accent)',
            color: 'var(--ink-inverse)',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          Pular para o conteúdo principal
        </a>
        <SiteHeader />
        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
