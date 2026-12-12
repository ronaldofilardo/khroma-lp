import type { Metadata } from 'next';
import { SITE_CONFIG, buildCanonicalUrl, isPreviewStage } from '@/lib/site-config';

interface PageMetadataInput {
  title: string;
  description: string;
  routePath: string;
  indexable: boolean;
  ogImagePath?: string;
  ogType?: 'website' | 'article';
  modifiedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  routePath,
  indexable,
  ogImagePath = '/opengraph-image',
  ogType = 'website',
  modifiedTime,
}: PageMetadataInput): Metadata {
  const canonicalUrl = buildCanonicalUrl(routePath);
  const ogImageUrl = buildCanonicalUrl(ogImagePath);
  const effectiveIndexable = indexable && !isPreviewStage();
  const allowFollow = !isPreviewStage();
  const googleBotPolicy = effectiveIndexable
    ? {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large' as const,
        'max-video-preview': -1,
      }
    : {
        index: false,
        follow: allowFollow,
      };

  return {
    title: { absolute: title },
    description,
    authors: [{ name: SITE_CONFIG.brandName, url: SITE_CONFIG.canonicalUrl }],
    creator: SITE_CONFIG.brandName,
    publisher: SITE_CONFIG.brandName,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: effectiveIndexable,
      follow: allowFollow,
      googleBot: googleBotPolicy,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      locale: 'pt_BR',
      type: ogType,
      ...(ogType === 'article' && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  };
}
