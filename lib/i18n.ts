export type Lang = 'en' | 'hi';

export type WishCategory = 'love' | 'family' | 'friends' | 'business' | 'shayari';

export type TemplateArtStyle =
  | 'fireworks-gala'
  | 'royal-arch'
  | 'champagne-rays'
  | 'celestial-night'
  | 'rose-floral'
  | 'ivory-editorial'
  | 'peacock-emerald'
  | 'lantern-sunset'
  | 'velvet-monogram'
  | 'aurora-gold';

export interface WishItem {
  id: string;
  category: WishCategory;
  lang: 'en' | 'hi';
  text: string;
}

export interface WorldCity {
  id: string;
  cityEn: string;
  cityHi: string;
  countryEn: string;
  countryHi: string;
  timeZone: string;
  traditionEn: string;
  traditionHi: string;
}

export interface CardTemplatePreset {
  id: string;
  artStyle: TemplateArtStyle;
  nameEn: string;
  nameHi: string;
  badgeEn: string;
  badgeHi: string;
  bgPrimary: string;
  bgSecondary: string;
  accent: string;
  accentSecondary: string;
  textPrimary: string;
  textMuted: string;
  defaultHeadlineEn: string;
  defaultHeadlineHi: string;
  defaultWishEn: string;
  defaultWishHi: string;
  pinterestTitleEn: string;
  pinterestTitleHi: string;
}

export interface FaqEntry {
  qEn: string;
  qHi: string;
  aEn: string;
  aHi: string;
}

function resolveSiteDomain(): string {
  const candidate = process.env.NEXT_PUBLIC_SITE_URL;
  if (candidate && /^https?:\/\/.+/.test(candidate) && !candidate.includes('MY_APP_URL')) {
    return candidate.replace(/\/$/, '');
  }
  return 'https://www.happynewyear.pdftara.com';
}

export const SITE_CONFIG = {
  brandName: 'HappyNewYear · PDFTara',
  shortBrand: 'PDFTara 2027',
  domain: resolveSiteDomain(),
  contactEmail: 'contact@pdftara.com',
  year: 2027,
};

export const UI_COPY = {
  en: {
    nav: {
      countdown: 'Countdown',
      wishes: 'Wishes',
      cardMaker: '10 Templates',
      world: 'World',
      faq: 'FAQ',
      cta: 'Edit Card',
    },
    hero: {
      kicker: 'www.happynewyear.pdftara.com · Bilingual 2027 Celebration Studio',
      title: 'Happy New Year 2027 Wishes, Photo Card Maker & 10 Editable Templates',
      subtitle:
        'Customize 10 high-quality New Year 2027 greeting card templates with your name and photo, generate Hindi & English wishes, and share instantly on WhatsApp & Pinterest.',
      primaryCta: 'Edit 2027 Templates',
      secondaryCta: 'Browse Wishes & Shayari',
      fireworksBtn: 'Launch Fireworks',
      musicPlay: 'Play Celebration Music',
      musicPause: 'Pause Music',
      previewMidnight: 'Preview Midnight Mode',
      exitPreview: 'Live Countdown',
    },
    countdown: {
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      arrivedTitle: 'Happy New Year 2027!',
      arrivedSubtitle: 'May 2027 bring peace, prosperity, and unforgettable moments to you and your family.',
      localClockLabel: 'Your Local Time',
    },
    adSlot: {
      label: 'Advertisement',
      placeholderTitle: 'Sponsor / Google AdSense Leaderboard (728 × 90 · Responsive)',
      placeholderDesc: 'AdSense-ready slot placed directly above the interactive studio with zero layout shift.',
    },
    studio: {
      heading: '01. Happy New Year 2027 Editable Templates & Wishes Studio',
      subheading: 'Pick any of our 10 designer templates to customize with your name, photo, and message—or generate instant Hindi & English wishes.',
      tabs: {
        cardMaker: '10 Editable Templates',
        wishes: 'Wishes & Shayari',
        pinterest: 'Pinterest Pin Gallery',
      },
    },
    wishes: {
      categories: {
        love: 'Girlfriend / Boyfriend',
        family: 'Family',
        friends: 'Friends',
        business: 'Professional',
        shayari: 'Hindi Shayari',
      },
      filterAll: 'All Languages',
      filterEn: 'English',
      filterHi: 'हिन्दी',
      recipientLabel: 'Recipient Name (Optional)',
      recipientPlaceholder: 'e.g. Aarav, Priya',
      senderLabel: 'Your Name (Optional)',
      senderPlaceholder: 'e.g. Manish',
      shuffleBtn: 'Next Wish',
      copyBtn: 'Copy Wish',
      copiedBtn: 'Copied',
      whatsappBtn: 'Share on WhatsApp',
    },
    cardMaker: {
      templateGalleryTitle: 'Choose from 10 Editable Designer Templates',
      headlineLabel: 'Card Headline',
      yourNameLabel: 'Your Name',
      yourNamePlaceholder: 'Enter your name',
      recipientLabel: 'Recipient Name (Optional)',
      recipientPlaceholder: 'Dear Friend / Family',
      messageLabel: 'Greeting Message (Editable)',
      photoLabel: 'Upload Your Photo (Processed Locally)',
      photoHint: 'PNG or JPG · Never uploaded to any server',
      removePhoto: 'Remove Photo',
      photoShapeLabel: 'Photo Frame',
      photoShapes: {
        circle: 'Circle Portrait',
        arch: 'Royal Arch',
        rounded: 'Editorial Frame',
      },
      formatLabel: 'Card Size & Aspect Ratio',
      formats: {
        square: 'Square (1:1) · WhatsApp / IG',
        pinterest: 'Pinterest Pin (2:3) · Vertical',
        story: 'Status / Story (9:16)',
      },
      downloadBtn: 'Download HD PNG',
      nativeShareBtn: 'Share Card Image',
      copyLinkBtn: 'Copy Share Link',
      copiedLinkBtn: 'Link Copied!',
      whatsappShareBtn: 'WhatsApp',
      pinterestShareBtn: 'Pinterest',
      facebookShareBtn: 'Facebook',
      xShareBtn: 'Share on X',
      previewHeading: 'Live High-Resolution Card Preview',
    },
    pinterest: {
      heading: '10 Pinterest-Ready 2027 Greeting Templates',
      subheading: 'Click Edit Template on any design to add your photo and name, or download the 2:3 vertical Pin immediately.',
      customizeBtn: 'Edit This Template',
      downloadBtn: 'Download PNG',
      pinBtn: 'Pinterest',
    },
    world: {
      heading: '02. Global New Year 2027 Celebrations',
      subheading: 'Watch midnight arrive across iconic cities worldwide with live local clocks and cultural traditions.',
      localTime: 'Local Time',
      countdownLabel: 'Time to 2027',
      celebrated: 'Celebrated 2027',
    },
    seoGuide: {
      heading: '03. Best Happy New Year 2027 Wishes, Photo Cards & Hindi Shayari Guide',
      p1: 'Welcome to happynewyear.pdftara.com — your complete bilingual platform for Happy New Year 2027 wishes in Hindi and English, live midnight countdowns, and 10 high-quality editable greeting card templates with name and photo. Whether you want romantic Happy New Year 2027 messages for girlfriend or boyfriend, warm family blessings, or viral 2027 Hindi Shayari for WhatsApp Status and Pinterest, every template is free to customize and download in HD PNG.',
      p2: 'Every card you edit is rendered directly inside your browser using HTML5 Canvas. Your personal photo never leaves your device, giving you instant sharing via WhatsApp, Pinterest, Facebook, and native mobile share.',
      popularKeywordsLabel: 'Popular 2027 Searches:',
      popularKeywords: [
        'Happy New Year 2027 Wishes in Hindi',
        'New Year 2027 Photo Card Maker With Name',
        'Happy New Year 2027 Shayari',
        '2027 WhatsApp Status Greeting Cards',
        'Pinterest New Year 2027 Vertical Templates',
        'Happy New Year 2027 Countdown Live',
      ],
    },
    footer: {
      tagline: 'Official New Year 2027 celebration portal by PDFTara (www.happynewyear.pdftara.com) featuring 10 editable photo card templates, bilingual wishes, and live countdown.',
      toolsTitle: 'Celebration Tools',
      legalTitle: 'Information & Legal',
      links: {
        about: 'About Us',
        faq: 'FAQ',
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
        cookies: 'Cookie Policy',
      },
      copyright: '© 2026–2027 www.happynewyear.pdftara.com (PDFTara). All rights reserved.',
    },
    cookieBanner: {
      message: 'We use essential cookies and Google AdSense measurement preferences to keep happynewyear.pdftara.com free.',
      accept: 'Accept All',
      essential: 'Essential Only',
      learnMore: 'Cookie Policy',
    },
  },
  hi: {
    nav: {
      countdown: 'काउंटडाउन',
      wishes: 'शुभकामनाएं',
      cardMaker: '10 टेम्पलेट्स',
      world: 'विश्व उत्सव',
      faq: 'सवाल-जवाब',
      cta: 'कार्ड एडिट करें',
    },
    hero: {
      kicker: 'www.happynewyear.pdftara.com · द्विभाषी नव वर्ष 2027 प्लेटफॉर्म',
      title: 'नव वर्ष 2027 की शुभकामनाएं, फोटो कार्ड मेकर और 10 एडिटेबल टेम्पलेट्स',
      subtitle:
        '10 हाई-क्वालिटी न्यू ईयर 2027 ग्रीटिंग कार्ड टेम्पलेट्स को अपने नाम और फोटो के साथ एडिट करें, हिन्दी व अंग्रेज़ी शायरी बनाएं और WhatsApp व Pinterest पर तुरंत शेयर करें।',
      primaryCta: '10 टेम्पलेट्स एडिट करें',
      secondaryCta: 'विशेज व शायरी देखें',
      fireworksBtn: 'आतिशबाजी चलाएं',
      musicPlay: 'जश्न का संगीत चलाएं',
      musicPause: 'संगीत रोकें',
      previewMidnight: 'मिडनाइट प्रीव्यू देखें',
      exitPreview: 'लाइव काउंटडाउन',
    },
    countdown: {
      days: 'दिन',
      hours: 'घंटे',
      minutes: 'मिनट',
      seconds: 'सेकंड',
      arrivedTitle: 'नव वर्ष 2027 की हार्दिक शुभकामनाएं!',
      arrivedSubtitle: 'ईश्वर करे नया साल 2027 आपके और आपके परिवार के लिए सुख, शांति और समृद्धि लेकर आए।',
      localClockLabel: 'आपका स्थानीय समय',
    },
    adSlot: {
      label: 'विज्ञापन',
      placeholderTitle: 'स्पॉन्सर / गूगल एडसेंस बैनर स्थान (728 × 90 · रेस्पॉन्सिव)',
      placeholderDesc: 'टूल के ठीक ऊपर विज्ञापन के लिए सुरक्षित स्थान ताकि पेज लेआउट बिल्कुल स्थिर रहे।',
    },
    studio: {
      heading: '01. नव वर्ष 2027 एडिटेबल टेम्पलेट्स और विशेज स्टूडियो',
      subheading: 'हमारे 10 डिज़ाइनर टेम्पलेट्स में से कोई भी चुनें, अपना नाम व फोटो लगाकर एडिट करें और तुरंत शेयर करें।',
      tabs: {
        cardMaker: '10 एडिटेबल टेम्पलेट्स',
        wishes: 'विशेज व शायरी',
        pinterest: 'पिंटरेस्ट गैलरी',
      },
    },
    wishes: {
      categories: {
        love: 'गर्लफ्रेंड / बॉयफ्रेंड',
        family: 'परिवार के लिए',
        friends: 'दोस्तों के लिए',
        business: 'प्रोफेशनल',
        shayari: 'हिन्दी शायरी',
      },
      filterAll: 'सभी भाषाएं',
      filterEn: 'English',
      filterHi: 'हिन्दी',
      recipientLabel: 'प्राप्तकर्ता का नाम (वैकल्पिक)',
      recipientPlaceholder: 'जैसे: आरव, प्रिया',
      senderLabel: 'आपका नाम (वैकल्पिक)',
      senderPlaceholder: 'जैसे: मनीष',
      shuffleBtn: 'अगली शुभकामना',
      copyBtn: 'कॉपी करें',
      copiedBtn: 'कॉपी हो गया',
      whatsappBtn: 'WhatsApp पर भेजें',
    },
    cardMaker: {
      templateGalleryTitle: '10 हाई-क्वालिटी एडिटेबल टेम्पलेट्स चुनें',
      headlineLabel: 'कार्ड की हेडलाइन',
      yourNameLabel: 'आपका नाम',
      yourNamePlaceholder: 'अपना नाम लिखें',
      recipientLabel: 'जिसे भेजना है उनका नाम (वैकल्पिक)',
      recipientPlaceholder: 'प्रिय मित्र / परिवार',
      messageLabel: 'शुभकामना संदेश (एडिट करें)',
      photoLabel: 'अपनी फोटो अपलोड करें (पूरी तरह सुरक्षित)',
      photoHint: 'PNG या JPG · फोटो आपके ब्राउज़र से बाहर नहीं जाती',
      removePhoto: 'फोटो हटाएं',
      photoShapeLabel: 'फोटो फ्रेम स्टाइल',
      photoShapes: {
        circle: 'सर्कल फ्रेम',
        arch: 'रॉयल आर्च',
        rounded: 'एडिटोरियल फ्रेम',
      },
      formatLabel: 'कार्ड का आकार',
      formats: {
        square: 'स्क्वायर (1:1) · WhatsApp / IG',
        pinterest: 'पिंटरेस्ट पिन (2:3) · वर्टिकल',
        story: 'स्टेटस / स्टोरी (9:16)',
      },
      downloadBtn: 'HD PNG डाउनलोड करें',
      nativeShareBtn: 'कार्ड इमेज शेयर करें',
      copyLinkBtn: 'लिंक कॉपी करें',
      copiedLinkBtn: 'लिंक कॉपी हो गया!',
      whatsappShareBtn: 'WhatsApp',
      pinterestShareBtn: 'Pinterest',
      facebookShareBtn: 'Facebook',
      xShareBtn: 'X (Twitter)',
      previewHeading: 'लाइव हाई-रेज़ोल्यूशन प्रीव्यू',
    },
    pinterest: {
      heading: 'Pinterest के लिए 10 विशेष 2027 ग्रीटिंग टेम्पलेट्स',
      subheading: 'किसी भी टेम्पलेट पर "एडिट करें" दबाकर अपना नाम व फोटो जोड़ें या सीधे 2:3 वर्टिकल Pin डाउनलोड करें।',
      customizeBtn: 'इस टेम्पलेट को एडिट करें',
      downloadBtn: 'PNG डाउनलोड',
      pinBtn: 'Pinterest',
    },
    world: {
      heading: '02. अलग-अलग देशों में नव वर्ष 2027 का जश्न',
      subheading: 'दुनिया के प्रमुख शहरों का लाइव समय, 2027 काउंटडाउन और वहां की अनोखी परंपराएं जानें।',
      localTime: 'स्थानीय समय',
      countdownLabel: '2027 में शेष समय',
      celebrated: '2027 का स्वागत हो चुका',
    },
    seoGuide: {
      heading: '03. नव वर्ष 2027 शुभकामनाएं, फोटो कार्ड मेकर और हिन्दी शायरी गाइड',
      p1: 'www.happynewyear.pdftara.com पर आपका स्वागत है — यहाँ आपको नव वर्ष 2027 की हार्दिक शुभकामनाएं, हिन्दी और अंग्रेज़ी शायरी, लाइव काउंटडाउन और अपना नाम व फोटो लगाकर एडिट करने के लिए 10 हाई-क्वालिटी ग्रीटिंग कार्ड टेम्पलेट्स बिल्कुल मुफ्त मिलते हैं। अपने कार्ड को WhatsApp, Pinterest, Facebook और Instagram पर तुरंत शेयर करें।',
      p2: 'हमारे कार्ड मेकर में आपकी फोटो पूरी तरह आपके डिवाइस के ब्राउज़र में ही प्रोसेस होती है और किसी सर्वर पर अपलोड नहीं की जाती।',
      popularKeywordsLabel: 'लोकप्रिय 2027 खोजें:',
      popularKeywords: [
        'नव वर्ष 2027 की हार्दिक शुभकामनाएं',
        'हैप्पी न्यू ईयर 2027 फोटो फ्रेम नाम के साथ',
        'Happy New Year 2027 Shayari in Hindi',
        '2027 WhatsApp Status Greeting Cards',
        'Pinterest New Year 2027 Templates',
        'New Year 2027 Live Countdown India',
      ],
    },
    footer: {
      tagline: 'PDFTara (www.happynewyear.pdftara.com) का आधिकारिक नव वर्ष 2027 प्लेटफॉर्म — 10 एडिटेबल कार्ड टेम्पलेट्स, हिन्दी व अंग्रेज़ी शुभकामनाएं और लाइव काउंटडाउन।',
      toolsTitle: 'उत्सव टूल्स',
      legalTitle: 'जानकारी और नीतियां',
      links: {
        about: 'हमारे बारे में',
        faq: 'सवाल-जवाब (FAQ)',
        privacy: 'गोपनीयता नीति',
        terms: 'नियम और शर्तें',
        cookies: 'कुकी नीति',
      },
      copyright: '© 2026–2027 www.happynewyear.pdftara.com (PDFTara). सर्वाधिकार सुरक्षित।',
    },
    cookieBanner: {
      message: 'www.happynewyear.pdftara.com को मुफ्त रखने और विज्ञापन प्राथमिकता के लिए हम कुकीज़ का उपयोग करते हैं।',
      accept: 'सभी स्वीकार करें',
      essential: 'केवल आवश्यक',
      learnMore: 'कुकी नीति',
    },
  },
};

export const WISHES_BANK: WishItem[] = [
  {
    id: 'love-en-1',
    category: 'love',
    lang: 'en',
    text: 'As 2027 begins, my favorite resolution is simply loving you more deeply every single day. Happy New Year, my heart.',
  },
  {
    id: 'love-en-2',
    category: 'love',
    lang: 'en',
    text: 'Every midnight becomes brighter with you by my side. Here is to 365 new chapters of laughter, warmth, and togetherness in 2027.',
  },
  {
    id: 'love-hi-1',
    category: 'love',
    lang: 'hi',
    text: 'नया साल 2027 तभी खास है जब हर सुबह की शुरुआत तुम्हारी मुस्कान से हो। तुम मेरी ज़िंदगी की सबसे खूबसूरत दुआ हो। हैप्पी न्यू ईयर जान!',
  },
  {
    id: 'love-hi-2',
    category: 'love',
    lang: 'hi',
    text: 'साल बदल रहा है लेकिन मेरा प्यार तुम्हारे लिए हर दिन और गहरा होता जा रहा है। 2027 में भी हमारा साथ यूँ ही बना रहे।',
  },
  {
    id: 'family-en-1',
    category: 'family',
    lang: 'en',
    text: 'May our home stay filled with health, gratitude, and quiet joy throughout 2027. Wishing my wonderful family a blessed Happy New Year.',
  },
  {
    id: 'family-en-2',
    category: 'family',
    lang: 'en',
    text: 'Thank you for being my strength in every season. Praying that 2027 brings peace, good health, and abundance to every corner of our family.',
  },
  {
    id: 'family-hi-1',
    category: 'family',
    lang: 'hi',
    text: 'ईश्वर से प्रार्थना है कि नव वर्ष 2027 हमारे पूरे परिवार के लिए उत्तम स्वास्थ्य, सुख-शांति और अपार खुशियां लेकर आए।',
  },
  {
    id: 'family-hi-2',
    category: 'family',
    lang: 'hi',
    text: 'परिवार का साथ ही जीवन की सबसे बड़ी दौलत है। आप सभी को नए साल 2027 की हार्दिक शुभकामनाएं और ढेर सारा प्यार।',
  },
  {
    id: 'friends-en-1',
    category: 'friends',
    lang: 'en',
    text: 'Cheers to late-night talks, fearless goals, and unforgettable road trips in 2027. Happy New Year to a friend who makes every year legendary.',
  },
  {
    id: 'friends-en-2',
    category: 'friends',
    lang: 'en',
    text: 'May 2027 upgrade your dreams into reality and keep our friendship stronger than ever. Happy New Year!',
  },
  {
    id: 'friends-hi-1',
    category: 'friends',
    lang: 'hi',
    text: 'दोस्ती पुरानी हो या नई, असली मज़ा साथ मुस्कुराने में है। दुआ है 2027 में तेरी हर ख्वाहिश पूरी हो मेरे दोस्त! हैप्पी न्यू ईयर!',
  },
  {
    id: 'friends-hi-2',
    category: 'friends',
    lang: 'hi',
    text: 'नया साल 2027 तेरे जीवन में नई कामयाबी, मस्ती और ढेर सारी खुशियाँ लाए। पार्टी तो बनती है यार, हैप्पी न्यू ईयर 2027!',
  },
  {
    id: 'business-en-1',
    category: 'business',
    lang: 'en',
    text: 'Wishing you and your team a year of remarkable growth, meaningful partnerships, and sustained success in 2027. Happy New Year.',
  },
  {
    id: 'business-en-2',
    category: 'business',
    lang: 'en',
    text: 'Thank you for your trust and collaboration. May 2027 bring fresh opportunities, clarity of vision, and milestone achievements.',
  },
  {
    id: 'business-hi-1',
    category: 'business',
    lang: 'hi',
    text: 'आपके सहयोग और विश्वास के लिए धन्यवाद। नव वर्ष 2027 आपके व्यवसाय और करियर में नई ऊंचाइयां व अपार सफलता लेकर आए।',
  },
  {
    id: 'shayari-hi-1',
    category: 'shayari',
    lang: 'hi',
    text: 'गुल ने गुलशन से गुलफाम भेजा है, सितारों ने आसमान से सलाम भेजा है; मुबारक हो आपको नया साल 2027, हमने दिल से यह पैगाम भेजा है।',
  },
  {
    id: 'shayari-hi-2',
    category: 'shayari',
    lang: 'hi',
    text: 'बीत गया जो साल उसे भूल जाइए, इस नए साल को गले लगाइए; करते हैं दुआ रब से सर झुका के, इस साल के सारे सपने आपके पूरे हो जाएं।',
  },
  {
    id: 'shayari-hi-3',
    category: 'shayari',
    lang: 'hi',
    text: 'नए रंग हों नई उमंगें, आंखों में उल्लास नया; नए गगन को छू लेने का, मन में हो विश्वास नया। नव वर्ष 2027 मंगलमय हो!',
  },
  {
    id: 'shayari-en-1',
    category: 'shayari',
    lang: 'en',
    text: 'Leave behind yesterday’s doubts like fallen leaves; step into 2027 with quiet courage and a heart ready to bloom.',
  },
];

export const WORLD_CITIES: WorldCity[] = [
  {
    id: 'sydney',
    cityEn: 'Sydney',
    cityHi: 'सिडनी',
    countryEn: 'Australia',
    countryHi: 'ऑस्ट्रेलिया',
    timeZone: 'Australia/Sydney',
    traditionEn: 'Harbour Bridge pyrotechnics illuminate the Southern Hemisphere midnight sky.',
    traditionHi: 'सिडनी हार्बर ब्रिज पर दुनिया की सबसे प्रसिद्ध आतिशबाजी के साथ स्वागत होता है।',
  },
  {
    id: 'tokyo',
    cityEn: 'Tokyo',
    cityHi: 'टोक्यो',
    countryEn: 'Japan',
    countryHi: 'जापान',
    timeZone: 'Asia/Tokyo',
    traditionEn: 'Temples ring bronze bells 108 times (Joya no Kane) to welcome a purified new year.',
    traditionHi: 'बौद्ध मंदिरों में 108 बार घंटे बजाकर (जोया नो काने) नए साल का स्वागत किया जाता है।',
  },
  {
    id: 'delhi',
    cityEn: 'New Delhi',
    cityHi: 'नई दिल्ली',
    countryEn: 'India',
    countryHi: 'भारत',
    timeZone: 'Asia/Kolkata',
    traditionEn: 'Families exchange sweets, visit temples at dawn, and celebrate with music and lights.',
    traditionHi: 'परिवार मिठाइयां बांटते हैं, सुबह मंदिर दर्शन करते हैं और रोशनी व संगीत से जश्न मनाते हैं।',
  },
  {
    id: 'dubai',
    cityEn: 'Dubai',
    cityHi: 'दुबई',
    countryEn: 'UAE',
    countryHi: 'संयुक्त अरब अमीरात',
    timeZone: 'Asia/Dubai',
    traditionEn: 'Burj Khalifa stages an iconic synchronized LED, laser, and fountain fireworks show.',
    traditionHi: 'बुर्ज खलीफा पर भव्य लेज़र शो और आतिशबाजी के साथ नए साल का स्वागत होता है।',
  },
  {
    id: 'paris',
    cityEn: 'Paris',
    cityHi: 'पेरिस',
    countryEn: 'France',
    countryHi: 'फ्रांस',
    timeZone: 'Europe/Paris',
    traditionEn: 'Crowds gather along the Champs-Élysées for midnight projections on the Arc de Triomphe.',
    traditionHi: 'शांज़-एलीज़े और आर्क डी ट्रायम्फ पर भव्य लाइट शो के साथ जश्न मनाया जाता है।',
  },
  {
    id: 'london',
    cityEn: 'London',
    cityHi: 'लंदन',
    countryEn: 'United Kingdom',
    countryHi: 'यूनाइटेड किंगडम',
    timeZone: 'Europe/London',
    traditionEn: 'Big Ben chimes twelve strokes over the River Thames fireworks display.',
    traditionHi: 'बिग बेन की 12 घंटियों और टेम्स नदी के ऊपर आतिशबाजी से नए साल की शुरुआत होती है।',
  },
  {
    id: 'newyork',
    cityEn: 'New York',
    cityHi: 'न्यूयॉर्क',
    countryEn: 'United States',
    countryHi: 'संयुक्त राज्य अमेरिका',
    timeZone: 'America/New_York',
    traditionEn: 'The crystal Times Square Ball descends at 11:59 PM amid confetti and Auld Lang Syne.',
    traditionHi: 'टाइम्स स्क्वायर पर प्रसिद्ध क्रिस्टल बॉल ड्रॉप और आतिशबाजी के साथ स्वागत होता है।',
  },
  {
    id: 'rio',
    cityEn: 'Rio de Janeiro',
    cityHi: 'रियो डी जनेरियो',
    countryEn: 'Brazil',
    countryHi: 'ब्राज़ील',
    timeZone: 'America/Sao_Paulo',
    traditionEn: 'Revelers dress in white on Copacabana Beach and jump seven waves for good fortune.',
    traditionHi: 'कोपाकबाना बीच पर सफेद कपड़े पहनकर समुद्र की 7 लहरों पर कूदने की परंपरा निभाई जाती है।',
  },
];

export const CARD_THEMES: CardTemplatePreset[] = [
  {
    id: 'midnight-gold',
    artStyle: 'fireworks-gala',
    nameEn: '01. Midnight Gold Gala',
    nameHi: '01. मिडनाइट गोल्ड गाला',
    badgeEn: 'Fireworks Classic',
    badgeHi: 'आतिशबाजी क्लासिक',
    bgPrimary: '#09090B',
    bgSecondary: '#18181B',
    accent: '#F59E0B',
    accentSecondary: '#FDE68A',
    textPrimary: '#FAFAFA',
    textMuted: '#D4D4D8',
    defaultHeadlineEn: 'HAPPY NEW YEAR',
    defaultHeadlineHi: 'नव वर्ष की हार्दिक शुभकामनाएं',
    defaultWishEn: 'May 2027 shine bright with health, love, and endless success.',
    defaultWishHi: 'नव वर्ष 2027 आपके जीवन में सुख, शांति और अपार सफलता की रोशनी लाए।',
    pinterestTitleEn: 'Golden Midnight 2027',
    pinterestTitleHi: 'सुनहरा नव वर्ष 2027',
  },
  {
    id: 'royal-crimson',
    artStyle: 'royal-arch',
    nameEn: '02. Royal Crimson Arch',
    nameHi: '02. रॉयल क्रिमसन आर्च',
    badgeEn: 'Traditional Luxe',
    badgeHi: 'शाही उत्सव',
    bgPrimary: '#240710',
    bgSecondary: '#4A0E20',
    accent: '#FBBF24',
    accentSecondary: '#FDA4AF',
    textPrimary: '#FFFBEB',
    textMuted: '#FDE68A',
    defaultHeadlineEn: 'WARM NEW YEAR WISHES',
    defaultHeadlineHi: 'शुभ नव वर्ष 2027',
    defaultWishEn: 'Wishing you warmth, abundance, and unforgettable joy throughout 2027.',
    defaultWishHi: 'नए साल 2027 की पावन बेला पर आपके घर-आंगन में खुशियां बरसें।',
    pinterestTitleEn: 'Royal Crimson Wishes 2027',
    pinterestTitleHi: 'मंगलमय नव वर्ष संदेश',
  },
  {
    id: 'champagne-soiree',
    artStyle: 'champagne-rays',
    nameEn: '03. Champagne Sunburst',
    nameHi: '03. शैंपेन सनबर्स्ट',
    badgeEn: 'Art Deco Rays',
    badgeHi: 'आर्ट डेको किरणें',
    bgPrimary: '#14110B',
    bgSecondary: '#2A2213',
    accent: '#FCD34D',
    accentSecondary: '#F59E0B',
    textPrimary: '#FEFCE8',
    textMuted: '#E7E5E4',
    defaultHeadlineEn: 'CHEERS TO 2027',
    defaultHeadlineHi: 'नए साल का जश्न 2027',
    defaultWishEn: 'Raise a toast to bold dreams, bright mornings, and cherished friendships in 2027.',
    defaultWishHi: 'नए संकल्प, नई ऊर्जा और खुशहाल यादों के साथ नव वर्ष 2027 का स्वागत करें।',
    pinterestTitleEn: 'Art Deco Champagne 2027',
    pinterestTitleHi: 'जश्न-ए-नव वर्ष 2027',
  },
  {
    id: 'sapphire-starlight',
    artStyle: 'celestial-night',
    nameEn: '04. Celestial Starlight',
    nameHi: '04. सेलेस्टियल स्टारलाइट',
    badgeEn: 'Constellation Sky',
    badgeHi: 'सितारों भरा आकाश',
    bgPrimary: '#080F24',
    bgSecondary: '#162246',
    accent: '#FBBF24',
    accentSecondary: '#7DD3FC',
    textPrimary: '#F8FAFC',
    textMuted: '#CBD5E1',
    defaultHeadlineEn: 'SHINE IN 2027',
    defaultHeadlineHi: 'सितारों जैसा चमके 2027',
    defaultWishEn: 'Under the midnight stars of 2027, wishing your family peace and wonder.',
    defaultWishHi: 'तारों भरी इस रात के साथ नव वर्ष 2027 आपके हर सपने को साकार करे।',
    pinterestTitleEn: 'Celestial Starlight 2027',
    pinterestTitleHi: 'सितारों भरा नव वर्ष',
  },
  {
    id: 'rose-quartz',
    artStyle: 'rose-floral',
    nameEn: '05. Rosewood Romance',
    nameHi: '05. रोज़वुड रोमांस',
    badgeEn: 'Couples & Love',
    badgeHi: 'लव और कपल्स',
    bgPrimary: '#240E19',
    bgSecondary: '#42182D',
    accent: '#FDBA74',
    accentSecondary: '#FB7185',
    textPrimary: '#FFF1F2',
    textMuted: '#FECDD3',
    defaultHeadlineEn: 'MY FAVORITE YEAR WITH YOU',
    defaultHeadlineHi: 'हमारा प्यारा नव वर्ष 2027',
    defaultWishEn: 'Every year gets sweeter with you by my side. Happy New Year 2027, my love.',
    defaultWishHi: 'हमारा प्यार हर साल और निखरे — नव वर्ष 2027 की ढेरों शुभकामनाएं।',
    pinterestTitleEn: 'Romantic 2027 Love Card',
    pinterestTitleHi: 'प्यार भरा नव वर्ष कार्ड',
  },
  {
    id: 'ivory-editorial',
    artStyle: 'ivory-editorial',
    nameEn: '06. Classic Ivory Foil',
    nameHi: '06. क्लासिक आइवरी फॉयल',
    badgeEn: 'Minimalist Print',
    badgeHi: 'मिनिमलिस्ट प्रिंट',
    bgPrimary: '#FAF7F0',
    bgSecondary: '#EFE9DC',
    accent: '#B45309',
    accentSecondary: '#D97706',
    textPrimary: '#18181B',
    textMuted: '#52525B',
    defaultHeadlineEn: 'WITH WARMEST REGARDS',
    defaultHeadlineHi: 'सादर नव वर्ष शुभकामनाएं',
    defaultWishEn: 'With gratitude for yesterday and bright hopes for a graceful 2027.',
    defaultWishHi: 'बीते वर्ष की मधुर यादों के साथ नव वर्ष 2027 की हार्दिक शुभकामनाएं।',
    pinterestTitleEn: 'Minimalist Ivory Foil 2027',
    pinterestTitleHi: 'क्लासिक ग्रीटिंग कार्ड 2027',
  },
  {
    id: 'emerald-peacock',
    artStyle: 'peacock-emerald',
    nameEn: '07. Emerald Peacock',
    nameHi: '07. एमराल्ड पीकॉक',
    badgeEn: 'Festive Jewel',
    badgeHi: 'उत्सव रत्न',
    bgPrimary: '#051F19',
    bgSecondary: '#0C3D31',
    accent: '#FCD34D',
    accentSecondary: '#34D399',
    textPrimary: '#ECFDF5',
    textMuted: '#A7F3D0',
    defaultHeadlineEn: 'PROSPEROUS NEW YEAR',
    defaultHeadlineHi: 'मंगलमय एवं समृद्ध 2027',
    defaultWishEn: 'New beginnings, calm mornings, and bold milestones await you in 2027.',
    defaultWishHi: 'नई उम्मीदें, नए संकल्प और नई कामयाबी — आपका 2027 मंगलमय हो।',
    pinterestTitleEn: 'Emerald Peacock 2027 Pin',
    pinterestTitleHi: 'समृद्धि और शांति 2027',
  },
  {
    id: 'lantern-sunset',
    artStyle: 'lantern-sunset',
    nameEn: '08. Golden Lantern Glow',
    nameHi: '08. गोल्डन लालटेन ग्लो',
    badgeEn: 'Warm Celebration',
    badgeHi: 'रोशनी का पर्व',
    bgPrimary: '#1F1108',
    bgSecondary: '#3B1F0E',
    accent: '#FB923C',
    accentSecondary: '#FDE047',
    textPrimary: '#FFF7ED',
    textMuted: '#FED7AA',
    defaultHeadlineEn: 'LIGHT UP 2027',
    defaultHeadlineHi: 'रोशनी और खुशियों का 2027',
    defaultWishEn: 'May every lantern you light in 2027 guide your home toward peace and laughter.',
    defaultWishHi: 'नया साल 2027 आपके जीवन में नई रोशनी, आरोग्य और अपार आनंद लेकर आए।',
    pinterestTitleEn: 'Golden Lanterns 2027',
    pinterestTitleHi: 'रोशनी भरा नव वर्ष 2027',
  },
  {
    id: 'velvet-obsidian',
    artStyle: 'velvet-monogram',
    nameEn: '09. Obsidian Monogram',
    nameHi: '09. ऑब्सिडियन मोनोग्राम',
    badgeEn: 'Executive & Business',
    badgeHi: 'बिज़नेस और प्रोफेशनल',
    bgPrimary: '#0D0E12',
    bgSecondary: '#1B1E26',
    accent: '#EAB308',
    accentSecondary: '#94A3B8',
    textPrimary: '#F8FAFC',
    textMuted: '#CBD5E1',
    defaultHeadlineEn: 'SEASON’S GREETINGS',
    defaultHeadlineHi: 'नव वर्ष 2027 अभिनंदन',
    defaultWishEn: 'Wishing you and your team a landmark year of leadership, health, and success in 2027.',
    defaultWishHi: 'आपके व्यवसाय, करियर और परिवार के लिए नव वर्ष 2027 अत्यंत सफल और मंगलकारी हो।',
    pinterestTitleEn: 'Executive Gala Card 2027',
    pinterestTitleHi: 'प्रोफेशनल नव वर्ष कार्ड',
  },
  {
    id: 'aurora-gold',
    artStyle: 'aurora-gold',
    nameEn: '10. Aurora Twilight',
    nameHi: '10. ऑरोरा ट्वाइलाइट',
    badgeEn: 'Modern Gradient',
    badgeHi: 'मॉडर्न ग्रेडिएंट',
    bgPrimary: '#130D24',
    bgSecondary: '#271A47',
    accent: '#FBBF24',
    accentSecondary: '#C084FC',
    textPrimary: '#FAF5FF',
    textMuted: '#E9D5FF',
    defaultHeadlineEn: 'HELLO 2027',
    defaultHeadlineHi: 'स्वागत है 2027',
    defaultWishEn: 'Step boldly into 2027 with joy in your heart and endless horizons ahead.',
    defaultWishHi: 'नए हौसले और नई उड़ान के साथ 2027 का स्वागत करें — हैप्पी न्यू ईयर!',
    pinterestTitleEn: 'Aurora Twilight 2027 Pin',
    pinterestTitleHi: 'स्वागत नव वर्ष 2027',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    qEn: 'Is the Happy New Year 2027 greeting card maker on happynewyear.pdftara.com free?',
    qHi: 'क्या happynewyear.pdftara.com पर हैप्पी न्यू ईयर 2027 कार्ड मेकर मुफ्त है?',
    aEn: 'Yes. You can edit all 10 high-quality greeting card templates with your name and photo, copy Hindi and English wishes, and download HD PNG cards completely free without signing up.',
    aHi: 'हाँ। आप बिना किसी लॉगिन या शुल्क के सभी 10 हाई-क्वालिटी ग्रीटिंग कार्ड टेम्पलेट्स में अपना नाम व फोटो लगाकर एडिट कर सकते हैं और HD PNG डाउनलोड कर सकते हैं।',
  },
  {
    qEn: 'Are my uploaded photos stored on any server?',
    qHi: 'क्या मेरी अपलोड की गई फोटो किसी सर्वर पर सेव होती है?',
    aEn: 'No. Your photo is processed 100% locally inside your web browser using HTML5 Canvas. It is never transmitted to or stored on any external server.',
    aHi: 'नहीं। आपकी फोटो पूरी तरह आपके ब्राउज़र के भीतर ही HTML5 Canvas द्वारा प्रोसेस होती है और किसी भी बाहरी सर्वर पर अपलोड या सेव नहीं की जाती।',
  },
  {
    qEn: 'How can I share my customized 2027 greeting card with friends?',
    qHi: 'मैं अपना एडिट किया हुआ 2027 कार्ड दोस्तों के साथ कैसे शेयर कर सकता हूँ?',
    aEn: 'You can use the one-tap Share Card Image button on mobile/supported browsers, copy a personalized share link, download Square (1:1) or Status (9:16) PNGs for WhatsApp, or pin 2:3 vertical cards to Pinterest.',
    aHi: 'आप "कार्ड इमेज शेयर करें" बटन से सीधे इमेज शेयर कर सकते हैं, पर्सनलाइज्ड शेयर लिंक कॉपी कर सकते हैं, या WhatsApp/Pinterest के लिए HD PNG डाउनलोड करके भेज सकते हैं।',
  },
  {
    qEn: 'How does the global New Year 2027 countdown work?',
    qHi: 'अलग-अलग देशों का न्यू ईयर 2027 काउंटडाउन कैसे काम करता है?',
    aEn: 'The global celebration tracker calculates real-time local clocks and exact remaining time until midnight January 1, 2027 across each city’s official IANA timezone.',
    aHi: 'यह ट्रैकर हर शहर के आधिकारिक टाइमज़ोन के अनुसार वहां का वास्तविक समय और 1 जनवरी 2027 की आधी रात तक बचा सटीक समय दिखाता है।',
  },
  {
    qEn: 'Does this website support both Hindi and English SEO?',
    qHi: 'क्या यह वेबसाइट हिन्दी और अंग्रेज़ी दोनों भाषाओं को सपोर्ट करती है?',
    aEn: 'Yes. Every section, wish category, 10 card templates, and FAQ on www.happynewyear.pdftara.com is available in both Hindi and English with Schema.org structured data.',
    aHi: 'हाँ। www.happynewyear.pdftara.com का हर सेक्शन, शायरी, 10 कार्ड टेम्पलेट्स और FAQ हिन्दी व अंग्रेज़ी दोनों में उपलब्ध है और Google Schema.org डेटा से लैस है।',
  },
];
