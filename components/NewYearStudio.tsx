'use client';

import { Sparkles, ImagePlus, LayoutGrid } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { WishesGenerator } from '@/components/WishesGenerator';
import { CardMaker } from '@/components/CardMaker';
import { PinterestTemplates } from '@/components/PinterestTemplates';
import { CardFormat } from '@/lib/cardRenderer';

export type StudioTab = 'wishes' | 'cardMaker' | 'pinterest';

interface NewYearStudioProps {
  activeTab: StudioTab;
  onTabChange: (tab: StudioTab) => void;
  selectedThemeId: string;
  onSelectThemeId: (id: string) => void;
  selectedFormat: CardFormat;
  onSelectFormat: (fmt: CardFormat) => void;
  initialSender?: string;
  initialRecipient?: string;
}

export function NewYearStudio({
  activeTab,
  onTabChange,
  selectedThemeId,
  onSelectThemeId,
  selectedFormat,
  onSelectFormat,
  initialSender = '',
  initialRecipient = '',
}: NewYearStudioProps) {
  const { t } = useLanguage();

  const handleCustomizeTemplate = (themeId: string) => {
    onSelectThemeId(themeId);
    onSelectFormat('pinterest');
    onTabChange('cardMaker');
  };

  return (
    <section id="studio" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8 flex flex-col gap-5 border-b border-zinc-800 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            {t.studio.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
            {t.studio.subheading}
          </p>
        </div>

        {/* Interactive Studio Segmented Tabs */}
        <div
          role="tablist"
          aria-label="New Year 2027 Tools"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-800 bg-[#121217] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cardMaker'}
            onClick={() => onTabChange('cardMaker')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'cardMaker'
                ? 'bg-amber-500 text-zinc-950'
                : 'text-zinc-300 hover:text-zinc-50'
            }`}
          >
            <ImagePlus className="h-3.5 w-3.5" />
            <span>{t.studio.tabs.cardMaker}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'wishes'}
            onClick={() => onTabChange('wishes')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'wishes'
                ? 'bg-amber-500 text-zinc-950'
                : 'text-zinc-300 hover:text-zinc-50'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.studio.tabs.wishes}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'pinterest'}
            onClick={() => onTabChange('pinterest')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'pinterest'
                ? 'bg-amber-500 text-zinc-950'
                : 'text-zinc-300 hover:text-zinc-50'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>{t.studio.tabs.pinterest}</span>
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-[#121217]/75 p-5 sm:p-8">
        {activeTab === 'cardMaker' && (
          <CardMaker
            selectedThemeId={selectedThemeId}
            onSelectThemeId={onSelectThemeId}
            selectedFormat={selectedFormat}
            onSelectFormat={onSelectFormat}
            initialSender={initialSender}
            initialRecipient={initialRecipient}
          />
        )}
        {activeTab === 'wishes' && <WishesGenerator />}
        {activeTab === 'pinterest' && (
          <PinterestTemplates onCustomizeTemplate={handleCustomizeTemplate} />
        )}
      </div>
    </section>
  );
}
