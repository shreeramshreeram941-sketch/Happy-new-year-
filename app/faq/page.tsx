import type { Metadata } from 'next';
import { FaqClient } from '@/components/FaqClient';

export const metadata: Metadata = {
  title: 'FAQ — Happy New Year 2027 Wishes & 10 Card Templates',
  description:
    'Frequently asked questions in Hindi and English about www.happynewyear.pdftara.com live countdown, local photo greeting card maker, WhatsApp sharing, and 10 templates.',
  alternates: { canonical: '/faq' },
};

export default function FaqPage() {
  return <FaqClient />;
}
