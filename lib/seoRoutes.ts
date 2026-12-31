import type { Metadata } from 'next';
import { Lang, SITE_CONFIG } from '@/lib/i18n';

export const SUPPORTED_LANGS: Lang[] = ['en', 'hi'];

export function isSupportedLang(value: string): value is Lang {
  return value === 'en' || value === 'hi';
}

export function getLocalizedUrl(lang: Lang, subPath = ''): string {
  const base = SITE_CONFIG.domain.replace(/\/$/, '');
  const cleanSub = subPath ? (subPath.startsWith('/') ? subPath : `/${subPath}`) : '';
  return `${base}/${lang}${cleanSub}`;
}

export function buildLocalizedMetadata({
  lang,
  subPath = '',
  titleEn,
  titleHi,
  descriptionEn,
  descriptionHi,
}: {
  lang: Lang;
  subPath?: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
}): Metadata {
  const title = lang === 'hi' ? titleHi : titleEn;
  const description = lang === 'hi' ? descriptionHi : descriptionEn;
  const canonical = getLocalizedUrl(lang, subPath);
  const enUrl = getLocalizedUrl('en', subPath);
  const hiUrl = getLocalizedUrl('hi', subPath);

  return {
    title: subPath === '' ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: {
        en: enUrl,
        hi: hiUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'HappyNewYear · PDFTara',
      locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
      alternateLocale: lang === 'hi' ? ['en_IN'] : ['hi_IN'],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
