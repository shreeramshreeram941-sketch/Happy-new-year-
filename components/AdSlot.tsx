'use client';

import { useLanguage } from '@/components/LanguageProvider';

interface AdSlotProps {
  slotId?: string;
  className?: string;
}

export function AdSlot({ slotId = 'top-tool-leaderboard', className = '' }: AdSlotProps) {
  const { t } = useLanguage();

  return (
    <aside
      aria-label={t.adSlot.label}
      data-ad-slot={slotId}
      className={`mx-auto max-w-6xl px-4 pt-8 sm:px-6 ${className}`}
    >
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-[#111115] px-4 py-4 text-center min-h-[104px] sm:min-h-[112px]">
        <span className="text-[11px] font-medium tracking-wider uppercase text-zinc-500">
          {t.adSlot.label}
        </span>
        {/* Replace the placeholder block below with your Google AdSense <ins class="adsbygoogle"> unit when live */}
        <div className="mt-1.5 flex w-full max-w-[728px] flex-col items-center justify-center rounded-lg border border-zinc-800/80 bg-zinc-950/60 px-4 py-3">
          <p className="text-xs font-medium text-zinc-300">
            {t.adSlot.placeholderTitle}
          </p>
          <p className="mt-0.5 text-[11px] text-zinc-500">
            {t.adSlot.placeholderDesc}
          </p>
        </div>
      </div>
    </aside>
  );
}
