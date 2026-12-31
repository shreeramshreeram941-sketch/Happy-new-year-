import { CARD_THEMES, FAQ_ITEMS, SITE_CONFIG } from '@/lib/i18n';

export function JsonLdSchema({ includeFaq = true }: { includeFaq?: boolean }) {
  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, '');

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: 'PDFTara — Happy New Year 2027',
      url: baseUrl,
      email: SITE_CONFIG.contactEmail,
    },
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      name: 'Happy New Year 2027 Wishes, Photo Card Maker & Templates — PDFTara',
      alternateName: 'नव वर्ष 2027 शुभकामनाएं और फोटो कार्ड मेकर — PDFTara',
      url: baseUrl,
      inLanguage: ['en', 'hi'],
      publisher: { '@id': `${baseUrl}/#organization` },
    },
    {
      '@type': 'WebApplication',
      '@id': `${baseUrl}/#webapp`,
      name: 'PDFTara Happy New Year 2027 Photo Card & Wishes Studio',
      url: baseUrl,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'All',
      inLanguage: ['en', 'hi'],
      description:
        'Free bilingual Hindi and English Happy New Year 2027 countdown, wishes generator, and 10 editable photo greeting card templates for WhatsApp and Pinterest.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    },
    {
      '@type': 'Event',
      '@id': `${baseUrl}/#event`,
      name: 'Happy New Year 2027 Global Midnight Countdown & Celebration',
      startDate: '2026-12-31T23:59:59+05:30',
      endDate: '2027-01-01T23:59:59+05:30',
      eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'VirtualLocation',
        url: baseUrl,
      },
      organizer: { '@id': `${baseUrl}/#organization` },
      description:
        'Live New Year 2027 countdown across global timezones with interactive fireworks, celebration music, and 10 editable Hindi & English greeting card templates.',
    },
    {
      '@type': 'ItemList',
      '@id': `${baseUrl}/#templates`,
      name: '10 Editable Happy New Year 2027 Greeting Card Templates',
      numberOfItems: CARD_THEMES.length,
      itemListElement: CARD_THEMES.map((tpl, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `${tpl.nameEn} (${tpl.nameHi})`,
        url: `${baseUrl}/?template=${tpl.id}`,
      })),
    },
  ];

  if (includeFaq) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${baseUrl}/#faq`,
      mainEntity: FAQ_ITEMS.flatMap((item) => [
        {
          '@type': 'Question',
          name: item.qEn,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.aEn,
          },
        },
        {
          '@type': 'Question',
          name: item.qHi,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.aHi,
          },
        },
      ]),
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
