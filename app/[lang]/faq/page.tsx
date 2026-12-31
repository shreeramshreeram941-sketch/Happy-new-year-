import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FaqClient } from '@/components/FaqClient';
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
    subPath: '/faq',
    titleEn: 'FAQ — Happy New Year 2027 Wishes & 10 Card Templates',
    titleHi: 'सवाल-जवाब (FAQ) — नव वर्ष 2027 शुभकामनाएं और 10 फोटो कार्ड टेम्पलेट्स',
    descriptionEn:
      'Frequently asked questions in Hindi and English about www.happynewyear.pdftara.com live countdown, local photo greeting card maker, WhatsApp sharing, and 10 templates.',
    descriptionHi:
      'www.happynewyear.pdftara.com पर नव वर्ष 2027 काउंटडाउन, नाम-फोटो कार्ड मेकर, WhatsApp शेयरिंग और 10 टेम्पलेट्स से जुड़े सभी सवालों के जवाब।',
  });
}

export default async function LocalizedFaqPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isSupportedLang(lang)) {
    notFound();
  }

  return <FaqClient />;
}
