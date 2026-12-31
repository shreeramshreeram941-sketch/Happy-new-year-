import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LegalPageShell } from '@/components/LegalPageShell';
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
    subPath: '/cookies',
    titleEn: 'Cookie Policy — Happy New Year 2027 (PDFTara)',
    titleHi: 'कुकी नीति (Cookie Policy) — नव वर्ष 2027 (PDFTara)',
    descriptionEn:
      'Understand how www.happynewyear.pdftara.com uses essential browser storage and Google AdSense cookies, and how you can manage your cookie preferences.',
    descriptionHi:
      'www.happynewyear.pdftara.com पर आवश्यक ब्राउज़र स्टोरेज, भाषा प्राथमिकताओं और Google AdSense कुकीज़ की पूरी जानकारी।',
  });
}

export default async function LocalizedCookiesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isSupportedLang(lang)) {
    notFound();
  }

  return (
    <LegalPageShell
      titleEn="Cookie Policy"
      titleHi="कुकी नीति (Cookie Policy)"
      subtitleEn="Details on essential storage, performance preferences, and advertising cookies used across www.happynewyear.pdftara.com."
      subtitleHi="www.happynewyear.pdftara.com पर उपयोग की जाने वाली आवश्यक स्टोरेज, भाषा प्राथमिकताओं और विज्ञापन कुकीज़ की पूरी जानकारी।"
      updatedAt="December 2026"
      sections={[
        {
          headingEn: '1. Essential & Preference Storage',
          headingHi: '1. आवश्यक और प्राथमिकता स्टोरेज',
          bodyEn: [
            'We use browser localStorage keys to remember your preferred display language (Hindi or English) and your cookie consent choice so you are not prompted repeatedly.',
          ],
          bodyHi: [
            'आपकी पसंदीदा भाषा (हिन्दी या अंग्रेज़ी) और कुकी सहमति को याद रखने के लिए हम ब्राउज़र की आवश्यक स्टोरेज का उपयोग करते हैं।',
          ],
        },
        {
          headingEn: '2. Advertising & Measurement Cookies',
          headingHi: '2. विज्ञापन और मापन कुकीज़',
          bodyEn: [
            'Google AdSense and partner ad networks placed on our pages may set cookies to measure ad impressions, prevent repetitive ads, and deliver relevant content.',
          ],
          bodyHi: [
            'पेज पर प्रदर्शित Google AdSense या विज्ञापन नेटवर्क विज्ञापनों की गुणवत्ता और प्रासंगिकता मापने के लिए कुकीज़ का उपयोग कर सकते हैं।',
          ],
        },
        {
          headingEn: '3. Managing or Clearing Cookies',
          headingHi: '3. कुकीज़ को नियंत्रित या डिलीट करना',
          bodyEn: [
            'You can clear or block cookies anytime from your browser privacy settings (Chrome, Safari, Firefox, Edge). Blocking cookies will not prevent you from generating or downloading 2027 greeting cards.',
          ],
          bodyHi: [
            'आप अपने ब्राउज़र की प्राइवेसी सेटिंग्स से कभी भी कुकीज़ को ब्लॉक या डिलीट कर सकते हैं। कुकीज़ बंद करने पर भी कार्ड मेकर और विशेज जनरेटर पूरी तरह काम करते रहेंगे।',
          ],
        },
      ]}
    />
  );
}
