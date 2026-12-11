import Script from 'next/script';
import { isPreviewStage } from '@/lib/site-config';

export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  if (!gaId || isPreviewStage()) {
    return null;
  }

  const initScript = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="khroma-ga4-init" strategy="afterInteractive">
        {initScript}
      </Script>
    </>
  );
}
