'use client';

import { useEffect, useRef } from 'react';
import { Download, Bookmark, Pencil } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { CARD_THEMES, CardTemplatePreset, SITE_CONFIG } from '@/lib/i18n';
import { renderGreetingCardToCanvas } from '@/lib/cardRenderer';

function PinterestCardPreview({
  theme,
  lang,
  onCustomize,
}: {
  theme: CardTemplatePreset;
  lang: 'en' | 'hi';
  onCustomize: (themeId: string) => void;
}) {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderGreetingCardToCanvas(canvas, {
      theme,
      format: 'pinterest',
      photoShape: 'circle',
      headline: lang === 'hi' ? theme.defaultHeadlineHi : theme.defaultHeadlineEn,
      senderName: 'PDFTara 2027',
      recipientName: '',
      message: lang === 'hi' ? theme.defaultWishHi : theme.defaultWishEn,
      lang,
      photoImage: null,
    });
  }, [theme, lang]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `pinterest-new-year-2027-${theme.id}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
  };

  const pinterestHref = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
    `${SITE_CONFIG.domain.replace(/\/$/, '')}/${lang}?template=${theme.id}`
  )}&description=${encodeURIComponent(
    `${lang === 'hi' ? theme.pinterestTitleHi : theme.pinterestTitleEn} — ${
      lang === 'hi' ? theme.defaultWishHi : theme.defaultWishEn
    }`
  )}`;

  return (
    <div className="flex flex-col rounded-xl border border-zinc-800 bg-[#121217] p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-zinc-400">
        <span className="truncate font-medium text-zinc-200">
          {lang === 'hi' ? theme.pinterestTitleHi : theme.pinterestTitleEn}
        </span>
        <span className="font-mono-tabular text-zinc-500 shrink-0">2:3 Pin</span>
      </div>

      <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
        <canvas ref={canvasRef} className="block h-auto w-full" />
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => onCustomize(theme.id)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0"
        >
          <Pencil className="h-3.5 w-3.5" />
          <span>{t.pinterest.customizeBtn}</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-200 hover:border-zinc-500 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            <span>PNG</span>
          </button>

          <a
            href={pinterestHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-rose-700/60 bg-rose-950/30 px-3 py-2 text-xs font-medium text-rose-200 hover:bg-rose-900/50 whitespace-nowrap shrink-0"
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>Pinterest</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function PinterestTemplates({
  onCustomizeTemplate,
}: {
  onCustomizeTemplate: (themeId: string) => void;
}) {
  const { lang, t } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="font-display text-xl font-semibold text-zinc-100 sm:text-2xl">
          {t.pinterest.heading}
        </h3>
        <p className="mt-1.5 text-sm text-zinc-400">{t.pinterest.subheading}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CARD_THEMES.map((theme) => (
          <PinterestCardPreview
            key={theme.id}
            theme={theme}
            lang={lang}
            onCustomize={onCustomizeTemplate}
          />
        ))}
      </div>
    </div>
  );
}
