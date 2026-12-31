import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/LanguageProvider';
import { JsonLdSchema } from '@/components/JsonLdSchema';
import { SITE_CONFIG } from '@/lib/i18n';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const siteTitle = 'Happy New Year 2027 Wishes, Photo Card Maker & 10 Templates | PDFTara';
const siteDescription =
  'Create Happy New Year 2027 greeting cards with your name and photo from 10 editable templates. Get Hindi & English wishes, Shayari, live countdown & WhatsApp share at happynewyear.pdftara.com.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: siteTitle,
    template: '%s | Happy New Year 2027 — PDFTara',
  },
  description: siteDescription,
  keywords: [
    'Happy New Year 2027',
    'Happy New Year 2027 Wishes in Hindi',
    'Happy New Year 2027 Wishes in English',
    'Happy New Year 2027 Photo Card Maker with Name',
    'Happy New Year 2027 Greeting Card Templates Free',
    'Happy New Year 2027 Shayari Hindi',
    'Happy New Year 2027 Countdown Live',
    'happynewyear.pdftara.com',
    'PDFTara Happy New Year 2027',
    'नव वर्ष 2027 की हार्दिक शुभकामनाएं',
    'हैप्पी न्यू ईयर 2027 फोटो फ्रेम नाम के साथ',
    'नए साल 2027 की शायरी हिन्दी में',
    'WhatsApp Happy New Year 2027 Status Images',
    'Pinterest Happy New Year 2027 Templates',
  ],
  authors: [{ name: 'PDFTara Editorial Team', url: 'https://www.happynewyear.pdftara.com' }],
  creator: 'PDFTara',
  publisher: 'PDFTara',
  alternates: {
    canonical: 'https://www.happynewyear.pdftara.com/en',
    languages: {
      en: 'https://www.happynewyear.pdftara.com/en',
      hi: 'https://www.happynewyear.pdftara.com/hi',
      'x-default': 'https://www.happynewyear.pdftara.com/en',
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon', type: 'image/png', sizes: '48x48' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-icon', type: 'image/png', sizes: '180x180' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: 'https://www.happynewyear.pdftara.com',
    siteName: 'HappyNewYear · PDFTara',
    locale: 'en_IN',
    alternateLocale: ['hi_IN'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#09090B] text-zinc-50 antialiased selection:bg-amber-500/30 selection:text-amber-200" suppressHydrationWarning>
        <JsonLdSchema includeFaq={true} />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
