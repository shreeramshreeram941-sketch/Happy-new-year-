import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomeClient } from '@/components/HomeClient';
import { buildLocalizedMetadata, isSupportedLang, SUPPORTED_LANGS } from '@/lib/seoRoutes';

export const dynamicParams = false;

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isSupportedLang(lang)) return {};

  return buildLocalizedMetadata({
    lang,
    subPath: '',
    titleEn: 'Happy New Year 2027 Wishes, Photo Card Maker & 10 Templates | PDFTara',
    titleHi: 'नव वर्ष 2027 शुभकामनाएं, फोटो कार्ड मेकर व 10 एडिटेबल टेम्पलेट्स | PDFTara',
    descriptionEn:
      'Create Happy New Year 2027 greeting cards with your name and photo from 10 editable templates. Get Hindi & English wishes, Shayari, live countdown & WhatsApp share.',
    descriptionHi:
      '10 हाई-क्वालिटी नव वर्ष 2027 ग्रीटिंग कार्ड टेम्पलेट्स को अपने नाम और फोटो के साथ एडिट करें। हिन्दी व अंग्रेज़ी शायरी, लाइव काउंटडाउन और WhatsApp शेयर पाएँ।',
  });
}

export default async function LocalizedHomePage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ template?: string; from?: string; to?: string }>;
}) {
  const { lang } = await params;
  if (!isSupportedLang(lang)) {
    notFound();
  }

  const resolved = await searchParams;
  return (
    <HomeClient
      initialTemplate={resolved?.template}
      initialFrom={resolved?.from}
      initialTo={resolved?.to}
    />
  );
}
