import { Plus_Jakarta_Sans } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SITE_CONFIG } from '@/lib/site-config';
import { ContextualContactBar } from '@/modules/landing/components/ContextualContactBar';
import { SiteFooter } from '@/modules/landing/components/SiteFooter';
import { SiteHeader } from '@/modules/landing/components/SiteHeader';
import { SmoothScrollProvider } from '@/modules/landing/components/SmoothScrollProvider';
import 'lenis/dist/lenis.css';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-brand-sans',
  display: 'swap',
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'dark',
  themeColor: '#000000',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.canonicalUrl),
  title: {
    default: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    'Ecossistema KHROMA & Co.: soluções inteligentes KHROMA ONE, equipamentos KHROMA Indústria, rede de parceiros ORBITAL e atendimento a clientes.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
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
    <html lang={SITE_CONFIG.locale} className={plusJakartaSans.variable}>
      <head>
        <link rel="describedby" href="/llms.txt" />
      </head>
      <body className="flex min-h-[100dvh] flex-col overflow-x-clip">
        <SmoothScrollProvider />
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
        <main id="conteudo-principal" className="relative flex-1">
          <div
            id="top-scroll-sentinel"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-[360px] w-px"
          />
          {children}
        </main>
        <SiteFooter />
        <ContextualContactBar />
      </body>
    </html>
  );
}
