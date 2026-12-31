'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroCountdown } from '@/components/HeroCountdown';
import { AdSlot } from '@/components/AdSlot';
import { NewYearStudio, StudioTab } from '@/components/NewYearStudio';
import { WorldCelebrations } from '@/components/WorldCelebrations';
import { SeoGuideAndFaq } from '@/components/SeoGuideAndFaq';
import { Footer } from '@/components/Footer';
import { CookieBanner } from '@/components/CookieBanner';
import { CardFormat } from '@/lib/cardRenderer';
import { CARD_THEMES } from '@/lib/i18n';

interface HomeClientProps {
  initialTemplate?: string;
  initialFrom?: string;
  initialTo?: string;
}

export function HomeClient({
  initialTemplate = 'midnight-gold',
  initialFrom = '',
  initialTo = '',
}: HomeClientProps) {
  const validTemplate = CARD_THEMES.some((t) => t.id === initialTemplate)
    ? initialTemplate
    : 'midnight-gold';

  const [activeTab, setActiveTab] = useState<StudioTab>('cardMaker');
  const [selectedThemeId, setSelectedThemeId] = useState<string>(validTemplate);
  const [selectedFormat, setSelectedFormat] = useState<CardFormat>('square');

  const handleOpenCardMaker = () => {
    setActiveTab('cardMaker');
    const studioEl = document.getElementById('studio');
    if (studioEl) {
      studioEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#09090B] text-zinc-50">
      <Navbar />
      <main className="flex-1">
        <HeroCountdown onOpenCardMaker={handleOpenCardMaker} />

        {/* Ad Placement Slot directly above the interactive tool suite */}
        <AdSlot slotId="above-new-year-studio" />

        <NewYearStudio
          activeTab={activeTab}
          onTabChange={setActiveTab}
          selectedThemeId={selectedThemeId}
          onSelectThemeId={setSelectedThemeId}
          selectedFormat={selectedFormat}
          onSelectFormat={setSelectedFormat}
          initialSender={initialFrom}
          initialRecipient={initialTo}
        />

        <WorldCelebrations />

        <SeoGuideAndFaq />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}
