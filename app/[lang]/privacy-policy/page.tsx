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
    subPath: '/privacy-policy',
    titleEn: 'Privacy Policy — Happy New Year 2027 (PDFTara)',
    titleHi: 'गोपनीयता नीति (Privacy Policy) — नव वर्ष 2027 (PDFTara)',
    descriptionEn:
      'Read the Privacy Policy for www.happynewyear.pdftara.com, including local browser photo processing, Google AdSense advertising cookies, and user data protection.',
    descriptionHi:
      'www.happynewyear.pdftara.com की गोपनीयता नीति — स्थानीय ब्राउज़र फोटो प्रोसेसिंग, Google AdSense कुकीज़ और यूज़र डेटा सुरक्षा की पूरी जानकारी।',
  });
}

export default async function LocalizedPrivacyPolicyPage({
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
      titleEn="Privacy Policy"
      titleHi="गोपनीयता नीति (Privacy Policy)"
      subtitleEn="We respect your privacy. Learn how local photo rendering, browser storage, and third-party advertising partners operate on www.happynewyear.pdftara.com."
      subtitleHi="हम आपकी गोपनीयता का सम्मान करते हैं। जानें कि www.happynewyear.pdftara.com पर फोटो प्रोसेसिंग, ब्राउज़र स्टोरेज और विज्ञापन सेवाएं कैसे काम करती हैं।"
      updatedAt="December 2026"
      sections={[
        {
          headingEn: '1. Local Photo Processing (Zero Server Upload)',
          headingHi: '1. स्थानीय फोटो प्रोसेसिंग (सर्वर पर कोई अपलोड नहीं)',
          bodyEn: [
            'When you upload a photo inside the New Year 2027 Greeting Card Maker, the image file is read exclusively inside your local browser memory using HTML5 FileReader and Canvas APIs.',
            'We do not upload, store, inspect, or share your personal photographs on any backend server or cloud storage.',
          ],
          bodyHi: [
            'जब आप ग्रीटिंग कार्ड मेकर में अपनी फोटो चुनते हैं, तो वह केवल आपके ब्राउज़र की स्थानीय मेमोरी (HTML5 Canvas) में प्रोसेस होती है।',
            'आपकी कोई भी निजी फोटो हमारे सर्वर या किसी क्लाउड डेटाबेस पर अपलोड या सेव नहीं की जाती है।',
          ],
        },
        {
          headingEn: '2. Google AdSense & Third-Party Advertising',
          headingHi: '2. गूगल एडसेंस और तृतीय-पक्ष विज्ञापन',
          bodyEn: [
            'To keep this platform free, we display advertisements via Google AdSense or verified ad partners above the interactive studio.',
            'Third-party vendors, including Google, may use cookies to serve ads based on a user’s prior visits to this website or other websites. You may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com).',
          ],
          bodyHi: [
            'इस वेबसाइट को मुफ्त बनाए रखने के लिए टूल के ऊपर विज्ञापन स्थान (Google AdSense) का उपयोग किया जाता है।',
            'Google और तृतीय-पक्ष विज्ञापनदाता पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ का उपयोग कर सकते हैं। आप Google Ads Settings पर जाकर पर्सनलाइज्ड विज्ञापनों को बंद कर सकते हैं।',
          ],
        },
        {
          headingEn: '3. Local Browser Preferences',
          headingHi: '3. ब्राउज़र प्राथमिकताएं (LocalStorage)',
          bodyEn: [
            'We store only lightweight preferences such as your chosen language (Hindi or English) and cookie banner decision in your browser localStorage.',
          ],
          bodyHi: [
            'हम केवल आपकी चुनी हुई भाषा (हिन्दी या अंग्रेज़ी) और कुकी सहमति की जानकारी आपके ब्राउज़र के localStorage में सुरक्षित रखते हैं।',
          ],
        },
      ]}
    />
  );
}
