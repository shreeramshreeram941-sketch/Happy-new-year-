import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Happy New Year 2027 (PDFTara)',
  description:
    'Terms and conditions governing the free use of www.happynewyear.pdftara.com New Year 2027 countdown, wishes generator, and 10 editable greeting card templates.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalPageShell
      titleEn="Terms & Conditions"
      titleHi="नियम और शर्तें (Terms & Conditions)"
      subtitleEn="By accessing www.happynewyear.pdftara.com, you agree to the fair and responsible use of our greeting tools, templates, and bilingual content."
      subtitleHi="www.happynewyear.pdftara.com का उपयोग करके आप हमारे ग्रीटिंग टूल्स, टेम्पलेट्स और सामग्री के उचित उपयोग की इन शर्तों से सहमत होते हैं।"
      updatedAt="December 2026"
      sections={[
        {
          headingEn: '1. Permitted Personal & Social Use',
          headingHi: '1. व्यक्तिगत और सामाजिक उपयोग की अनुमति',
          bodyEn: [
            'All New Year 2027 wishes, Shayari, and generated PNG greeting cards may be freely downloaded and shared for personal, family, and non-commercial social greetings on WhatsApp, Pinterest, and Instagram.',
            'Automated scraping, reselling of templates as standalone commercial stock packs, or embedding harmful scripts is prohibited.',
          ],
          bodyHi: [
            'आप सभी नव वर्ष 2027 शुभकामनाएं, शायरी और बनाए गए PNG कार्ड्स को अपने परिवार व दोस्तों के साथ WhatsApp, Pinterest और सोशल मीडिया पर मुफ्त साझा कर सकते हैं।',
            'टेम्पलेट्स की ऑटोमेटेड स्क्रैपिंग या उन्हें व्यावसायिक स्टॉक पैक के रूप में बेचना प्रतिबंधित है।',
          ],
        },
        {
          headingEn: '2. User-Provided Content & Photos',
          headingHi: '2. उपयोगकर्ता द्वारा जोड़ी गई फोटो और संदेश',
          bodyEn: [
            'You retain full responsibility and ownership of any photos or custom messages you insert into greeting cards inside your browser.',
          ],
          bodyHi: [
            'कार्ड मेकर में आपके द्वारा उपयोग की गई फोटो और कस्टम संदेश की पूरी जिम्मेदारी और स्वामित्व आपका अपना होता है।',
          ],
        },
        {
          headingEn: '3. Disclaimer & Availability',
          headingHi: '3. अस्वीकरण और सेवा उपलब्धता',
          bodyEn: [
            'Countdown clocks rely on your device clock and standard browser timezone data. While we strive for accuracy, www.happynewyear.pdftara.com is provided on an "as-is" basis without warranties.',
          ],
          bodyHi: [
            'काउंटडाउन आपके डिवाइस की घड़ी और ब्राउज़र टाइमज़ोन डेटा पर आधारित होता है। यह सेवा बिना किसी वारंटी के "जैसी है" आधार पर प्रदान की जाती है।',
          ],
        },
      ]}
    />
  );
}
