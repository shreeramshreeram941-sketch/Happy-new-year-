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
    subPath: '/about',
    titleEn: 'About Us — Happy New Year 2027 (PDFTara)',
    titleHi: 'हमारे बारे में — नव वर्ष 2027 शुभकामनाएं और कार्ड मेकर (PDFTara)',
    descriptionEn:
      'Learn about www.happynewyear.pdftara.com, our bilingual Hindi and English Happy New Year 2027 countdown, wishes generator, and 10 editable photo greeting card templates.',
    descriptionHi:
      'www.happynewyear.pdftara.com के बारे में जानें — हिन्दी और अंग्रेज़ी नव वर्ष 2027 काउंटडाउन, शायरी जनरेटर और 10 एडिटेबल फोटो कार्ड टेम्पलेट्स।',
  });
}

export default async function LocalizedAboutPage({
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
      titleEn="About HappyNewYear · PDFTara"
      titleHi="www.happynewyear.pdftara.com (About Us) के बारे में"
      subtitleEn="A bilingual digital celebration platform by PDFTara built for sharing heartfelt New Year 2027 wishes and 10 customizable photo greeting cards without logins."
      subtitleHi="PDFTara द्वारा बिना किसी लॉगिन या शुल्क के हिन्दी और अंग्रेज़ी में नव वर्ष 2027 की शुभकामनाएं और 10 एडिटेबल फोटो ग्रीटिंग कार्ड साझा करने का प्लेटफॉर्म।"
      updatedAt="December 2026"
      sections={[
        {
          headingEn: 'Our Mission',
          headingHi: 'हमारा उद्देश्य',
          bodyEn: [
            'www.happynewyear.pdftara.com brings together a live New Year 2027 countdown, curated Hindi and English wishes, global timezone clocks, and 10 editable greeting card templates in one accessible web experience.',
            'Whether you are wishing family across India, friends on WhatsApp, or designing vertical pins for Pinterest, every tool runs instantaneously inside your browser.',
          ],
          bodyHi: [
            'www.happynewyear.pdftara.com एक ही स्थान पर लाइव न्यू ईयर 2027 काउंटडाउन, हिन्दी व अंग्रेज़ी शुभकामनाएं, विश्व के प्रमुख शहरों का समय और 10 एडिटेबल फोटो ग्रीटिंग कार्ड मेकर उपलब्ध कराता है।',
            'चाहे आप परिवार को व्हाट्सएप पर कार्ड भेजना चाहते हों या Pinterest के लिए वर्टिकल टेम्पलेट डाउनलोड करना चाहते हों, सभी टूल्स सीधे आपके ब्राउज़र में तुरंत काम करते हैं।',
          ],
        },
        {
          headingEn: 'Privacy-First Card Creation',
          headingHi: 'गोपनीयता-प्रथम कार्ड निर्माण',
          bodyEn: [
            'Unlike traditional card apps that upload personal portraits to remote servers, our HTML5 Canvas renderer processes your photo entirely on your own device.',
            'You can preview, customize, and export crisp PNG greeting cards without creating an account.',
          ],
          bodyHi: [
            'अन्य ऐप्स के विपरीत जो आपकी निजी तस्वीरें सर्वर पर अपलोड करते हैं, हमारा HTML5 Canvas टूल आपकी फोटो को पूरी तरह आपके ही डिवाइस पर प्रोसेस करता है।',
            'आप बिना अकाउंट बनाए तुरंत अपने नाम और फोटो वाला HD PNG कार्ड डाउनलोड कर सकते हैं।',
          ],
        },
        {
          headingEn: 'Contact & Feedback',
          headingHi: 'संपर्क और सुझाव',
          bodyEn: [
            'For partnerships, sponsorship inquiries, or feedback on Hindi and English templates, write to contact@pdftara.com.',
          ],
          bodyHi: [
            'सुझावों, विज्ञापन या टेम्पलेट अनुरोध के लिए आप हमें contact@pdftara.com पर ईमेल कर सकते हैं।',
          ],
        },
      ]}
    />
  );
}
