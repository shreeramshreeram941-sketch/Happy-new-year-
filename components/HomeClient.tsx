'use client';

import { useState, useSyncExternalStore } from 'react';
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

function subscribeSearch(callback: () => void) {
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
}

function getClientSearch() {
  return window.location.search;
}

function getServerSearch() {
  return '';
}

export function HomeClient() {
  const searchStr = useSyncExternalStore(
    subscribeSearch,
    getClientSearch,
    getServerSearch
  );

  const parsed = new URLSearchParams(searchStr);
  const urlTemplate = parsed.get('template') || '';
  const urlFrom = parsed.get('from') || '';
  const urlTo = parsed.get('to') || '';

  const validUrlTemplate = CARD_THEMES.some((t) => t.id === urlTemplate)
    ? urlTemplate
    : null;

  const [activeTab, setActiveTab] = useState<StudioTab>('cardMaker');
  const [userThemeId, setUserThemeId] = useState<string | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<CardFormat>('square');

  const selectedThemeId = userThemeId ?? validUrlTemplate ?? 'midnight-gold';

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
          key={`${urlFrom}-${urlTo}`}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          selectedThemeId={selectedThemeId}
          onSelectThemeId={setUserThemeId}
          selectedFormat={selectedFormat}
          onSelectFormat={setSelectedFormat}
          initialSender={urlFrom}
          initialRecipient={urlTo}
        />

        <WorldCelebrations />

        <SeoGuideAndFaq />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}
